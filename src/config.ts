import {chmod,mkdir,readFile,rm,writeFile} from 'node:fs/promises';
import {homedir} from 'node:os';
import path from 'node:path';

// Where the CLI keeps its credentials: ~/.config/kinetune/config.json (mode 600), or the folder KINETUNE_CONFIG_DIR names (a
// separate sign-in, a CI job). Env vars win: KINETUNE_API_KEY (a workspace API key), KINETUNE_API_URL, KINETUNE_URL. One sign-in
// acts for one workspace: each workspace signed in to is kept (workspaces), commands use the last one unless --organization (or
// KINETUNE_ORGANIZATION) names another.

// One host serves the API (/api/v1), sign-in (OAuth) and the MCP server (/mcp).
export const DEFAULT_APP_URL='https://kinetune.com';
export const DEFAULT_API_URL=DEFAULT_APP_URL;

export type OAuthCredentials={type:'oauth';access_token:string;refresh_token?:string;expires_at?:number;client_id:string;scope?:string};
export type ApiKeyCredentials={type:'api_key';api_key:string};
export type Credentials=OAuthCredentials|ApiKeyCredentials;
/** A workspace signed in to: its name (as it was then) and its own sign-in. */
export type WorkspaceSignIn={name:string;auth:Credentials};
export type Config={api_url?:string;app_url?:string;
  /** The sign-in commands use when no workspace is named: the last one signed in. */auth?:Credentials;
  /** Every workspace signed in to, by organization id. */workspaces?:Record<string,WorkspaceSignIn>};

/** The workspace a command names (--organization, else KINETUNE_ORGANIZATION), by id or name, as stored; null: the last signed in. */
export function chosenWorkspace(config:Config,named=process.env.KINETUNE_ORGANIZATION):string|null{
  const wanted=named?.trim();if(!wanted)return null;
  const stored=Object.entries(config.workspaces??{});
  const found=stored.find(([id])=>id===wanted)??stored.find(([,w])=>w.name.toLowerCase()===wanted.toLowerCase());
  if(found)return found[0];
  throw new WorkspaceNotSignedIn(`Not signed in to ${wanted}${stored.length?` (signed in to: ${stored.map(([id,w])=>`${w.name} ${id}`).join(', ')})`:''}. Run \`kinetune auth login --organization ${wanted}\`.`);
}
export class WorkspaceNotSignedIn extends Error{}
/** The sign-in for a workspace (null: the default). */
export const signInOf=(config:Config,organization:string|null)=>organization?config.workspaces?.[organization]?.auth:config.auth;
/** The config with a workspace's sign-in replaced (a refreshed token): the default's too when it is the same sign-in. */
export function withSignIn(config:Config,organization:string|null,auth:Credentials):Config{
  const previous=signInOf(config,organization),same=(other?:Credentials)=>Boolean(previous&&other&&secretOf(other)===secretOf(previous));
  const workspaces=config.workspaces&&Object.fromEntries(Object.entries(config.workspaces).map(([id,w])=>[id,id===organization||same(w.auth)?{...w,auth}:w]));
  return {...config,...(workspaces?{workspaces}:{}),...(organization===null||same(config.auth)?{auth}:{})};
}
const secretOf=(auth:Credentials)=>auth.type==='oauth'?auth.access_token:auth.api_key;
/** The config with a new sign-in kept for its workspace and made the default. */
export const rememberSignIn=(config:Config,organization:{id:string;name:string},auth:Credentials):Config=>
  ({...config,auth,workspaces:{...config.workspaces,[organization.id]:{name:organization.name,auth}}});

const dir=()=>process.env.KINETUNE_CONFIG_DIR||path.join(process.env.XDG_CONFIG_HOME||path.join(homedir(),'.config'),'kinetune');
export const configFile=()=>path.join(dir(),'config.json');

export async function loadConfig():Promise<Config>{
  try{return JSON.parse(await readFile(configFile(),'utf8')) as Config;}catch{return {};}
}
export async function saveConfig(config:Config){
  await mkdir(dir(),{recursive:true,mode:0o700});
  await writeFile(configFile(),JSON.stringify(config,null,2)+'\n',{mode:0o600});
  await chmod(configFile(),0o600).catch(()=>undefined);
}
export async function clearConfig(){await rm(configFile(),{force:true});}

export function urls(config:Config){
  return {
    app:(process.env.KINETUNE_URL||config.app_url||DEFAULT_APP_URL).replace(/\/$/,''),
    api:(process.env.KINETUNE_API_URL||config.api_url||process.env.KINETUNE_URL||config.app_url||DEFAULT_API_URL).replace(/\/$/,''),
  };
}
