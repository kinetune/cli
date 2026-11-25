import {spawn} from 'node:child_process';
import {createHash,randomBytes} from 'node:crypto';
import {createServer} from 'node:http';
import type {AddressInfo} from 'node:net';
import {SCOPES} from './api-spec.js';
import type {Config,OAuthCredentials} from './config';
import {saveConfig,signInOf,urls,withSignIn} from './config';

// Sign in with the app (OAuth 2.1): the endpoints come from the app's authorization-server metadata
// (RFC 8414), the CLI registers itself as a public client (RFC 7591), and the browser returns the
// code to a loopback port with PKCE (S256), like gh and gcloud. Tokens refresh on their own.

type Metadata={issuer:string;authorization_endpoint:string;token_endpoint:string;registration_endpoint?:string;revocation_endpoint?:string};

const b64url=(bytes:Buffer)=>bytes.toString('base64url');

export async function discover(appUrl:string):Promise<Metadata>{
  for(const path of ['/.well-known/oauth-authorization-server','/.well-known/openid-configuration']){
    const response=await fetch(appUrl+path).catch(()=>null);
    if(response?.ok)return await response.json() as Metadata;
  }
  throw new Error(`Couldn't read the sign-in settings of ${appUrl}`);
}

function openBrowser(url:string){
  const command=process.platform==='darwin'?'open':process.platform==='win32'?'cmd':'xdg-open';
  const args=process.platform==='win32'?['/c','start','""',url]:[url];
  try{spawn(command,args,{stdio:'ignore',detached:true}).unref();}catch{/* the URL is printed too */}
}

export async function login(config:Config,input:{log:(line:string)=>void;scopes?:string[];noBrowser?:boolean;organization?:string}){
  const {app}=urls(config);
  const resource=`${app}/api/v1`;
  const meta=await discover(app);
  const verifier=b64url(randomBytes(32));const challenge=b64url(createHash('sha256').update(verifier).digest());
  const state=b64url(randomBytes(16));
  // The loopback server first: its port is part of the redirect URI.
  let resolveCode!:(value:{code:string}|{error:string})=>void;
  const received=new Promise<{code:string}|{error:string}>(resolve=>{resolveCode=resolve;});
  const server=createServer((req,res)=>{
    const url=new URL(req.url??'/','http://127.0.0.1');
    if(url.pathname!=='/callback'){res.writeHead(404).end();return;}
    const ok=url.searchParams.get('state')===state&&url.searchParams.get('code');
    res.writeHead(200,{'content-type':'text/html; charset=utf-8'}).end(`<!doctype html><meta charset="utf-8"><title>Kinetune CLI</title>
      <body style="font-family:system-ui;background:#16161d;color:#f4f1ea;display:grid;place-items:center;height:100vh;margin:0">
      <p style="font-size:1.2rem">${ok?'Signed in. You can close this tab and go back to the terminal.':'Sign-in was cancelled or failed. Go back to the terminal.'}</p></body>`);
    resolveCode(ok?{code:url.searchParams.get('code')!}:{error:url.searchParams.get('error_description')||url.searchParams.get('error')||'state mismatch'});
  });
  await new Promise<void>(resolve=>server.listen(0,'127.0.0.1',resolve));
  const redirectUri=`http://127.0.0.1:${(server.address() as AddressInfo).port}/callback`;
  try{
    if(!meta.registration_endpoint)throw new Error('The app does not accept client registration');
    const registration=await fetch(meta.registration_endpoint,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({
      client_name:'Kinetune CLI',application_type:'native',redirect_uris:[redirectUri],grant_types:['authorization_code','refresh_token'],response_types:['code'],
      token_endpoint_auth_method:'none',software_id:'kinetune-cli',scope:[...(input.scopes??SCOPES),'offline_access'].join(' '),
    })});
    if(!registration.ok)throw new Error(`Client registration failed (HTTP ${registration.status}): ${(await registration.text()).slice(0,300)}`);
    const client=await registration.json() as {client_id:string};
    const authorize=new URL(meta.authorization_endpoint);
    for(const [k,v] of Object.entries({response_type:'code',client_id:client.client_id,redirect_uri:redirectUri,scope:[...(input.scopes??SCOPES),'offline_access'].join(' '),
      state,code_challenge:challenge,code_challenge_method:'S256',resource,
      // The consent screen preselects this organization (one of `kinetune organizations list`).
      ...(input.organization?{organization_hint:input.organization}:{})}))authorize.searchParams.set(k,v);
    input.log(`Opening your browser to sign in. If it doesn't open, visit:\n${authorize}`);
    if(!input.noBrowser)openBrowser(authorize.toString());
    const answer=await Promise.race([received,new Promise<{error:string}>(r=>setTimeout(()=>r({error:'timed out after 5 minutes'}),300_000))]);
    if('error' in answer)throw new Error(`Sign-in failed: ${answer.error}`);
    const tokens=await tokenRequest(meta.token_endpoint,{grant_type:'authorization_code',code:answer.code,redirect_uri:redirectUri,client_id:client.client_id,code_verifier:verifier,resource});
    const auth:OAuthCredentials={type:'oauth',client_id:client.client_id,...tokens};
    await saveConfig({...config,auth});
    return auth;
  }finally{server.close();}
}

async function tokenRequest(endpoint:string,body:Record<string,string>){
  const response=await fetch(endpoint,{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded',accept:'application/json'},body:new URLSearchParams(body)});
  const data=await response.json().catch(()=>({})) as Record<string,any>;
  if(!response.ok||!data.access_token)throw Object.assign(new Error(`Token request failed: ${data.error_description||data.error||`HTTP ${response.status}`}`),{code:data.error as string|undefined});
  return {access_token:String(data.access_token),refresh_token:data.refresh_token?String(data.refresh_token):undefined,
    expires_at:data.expires_in?Date.now()+Number(data.expires_in)*1000:undefined,scope:data.scope?String(data.scope):undefined};
}

/** The saved sign-in can't be refreshed (expired, or the app was disconnected in the web app). */
export class SignInExpired extends Error{}

/** A valid access token, refreshed when it is about to expire. */
/** The OAuth access token of a workspace's sign-in (null: the default), refreshed and stored when it is about to expire. */
export async function accessToken(config:Config,organization:string|null=null):Promise<string|null>{
  const auth=signInOf(config,organization);
  if(!auth||auth.type!=='oauth')return null;
  if(!auth.expires_at||auth.expires_at>Date.now()+60_000||!auth.refresh_token)return auth.access_token;
  const {app}=urls(config);
  const meta=await discover(app);
  const tokens=await tokenRequest(meta.token_endpoint,{grant_type:'refresh_token',refresh_token:auth.refresh_token,client_id:auth.client_id,resource:`${app}/api/v1`})
    .catch((error:Error&{code?:string})=>{
      if(error.code==='invalid_grant'||error.code==='invalid_client')throw new SignInExpired('Your sign-in expired or this CLI was disconnected. Run `kinetune auth login`.');
      throw error;
    });
  const next:OAuthCredentials={...auth,...tokens,refresh_token:tokens.refresh_token??auth.refresh_token};
  await saveConfig(withSignIn(config,organization,next));
  return next.access_token;
}

export async function revoke(config:Config,auth=config.auth){
  if(!auth||auth.type!=='oauth')return;
  const meta=await discover(urls(config).app).catch(()=>null);
  if(!meta?.revocation_endpoint)return;
  await fetch(meta.revocation_endpoint,{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},
    body:new URLSearchParams({token:auth.refresh_token??auth.access_token,client_id:auth.client_id})}).catch(()=>undefined);
}
