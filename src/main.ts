import {openAsBlob} from 'node:fs';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {createInterface} from 'node:readline/promises';
import {OPERATIONS,buildRequest,inputJsonSchema,openApiDocument,operation,operationDescription,pathFields,queueLabel,sentInput,type Operation,type VideoQueue} from './api-spec.js';
import {neighbours,toolFor} from '@kinetune/api-spec/mcp-tools';
import {Command,Option} from 'commander';
import {WorkspaceNotSignedIn,chosenWorkspace,clearConfig,configFile,loadConfig,rememberSignIn,saveConfig,signInOf,urls,type Config} from './config';
import {SignInExpired,accessToken,login,revoke} from './oauth';
import packageJson from '../package.json' with {type:'json'};

// `kinetune`: every API operation as a command (generated from the same registry as the MCP server and
// the docs), plus sign-in, waiting for videos and downloading them. JSON goes to stdout (always when
// piped or with --json), so AI agents can read it; messages go to stderr.

export const VERSION=packageJson.version;

class ApiError extends Error{constructor(readonly status:number,readonly data:unknown){super(`HTTP ${status}`);}}
class UsageError extends Error{}

const kebab=(name:string)=>name.replace(/_/g,'-');
const camel=(name:string)=>name.replace(/_([a-z])/g,(_,c:string)=>c.toUpperCase());
const say=(line:string)=>process.stderr.write(line+'\n');
let forceJson=false;

function print(data:unknown){
  if(forceJson||!process.stdout.isTTY){process.stdout.write(JSON.stringify(data,null,2)+'\n');return;}
  const items=(data as {items?:unknown[]})?.items;
  if(Array.isArray(items)&&items.length&&typeof items[0]==='object'){
    const keys=['id','name','title','artist_name','song_title','song_count','type','status','stage','progress','category','visibility','analysis','created_at']
      .filter(k=>items.some(i=>(i as any)[k]!==undefined)).slice(0,6);
    const cell=(v:unknown)=>v===null||v===undefined?'':typeof v==='object'?((v as any).status??JSON.stringify(v)).toString():String(v);
    // A waiting video's progress column says why it waits (its place in line, or busy machines).
    const rows=[keys,...items.map(i=>keys.map(k=>k==='progress'&&(i as any).queue?queueLabel((i as any).queue):cell((i as any)[k])))];
    const widths=keys.map((_,c)=>Math.min(48,Math.max(...rows.map(r=>r[c]!.length))));
    for(const row of rows)process.stdout.write(row.map((v,c)=>v.slice(0,widths[c]).padEnd(widths[c]!)).join('  ')+'\n');
    // A paged list (videos) says how to read the next page.
    const next=(data as {next_cursor?:string|null}).next_cursor;if(next)say(`More: run it again with --cursor ${next}`);
    return;
  }
  process.stdout.write(JSON.stringify(data,null,2)+'\n');
}

// The workspace the command acts for (--organization), else KINETUNE_ORGANIZATION, else the last signed in.
let workspace:string|undefined;
async function credentials():Promise<{token:string;config:Config}>{
  const config=await loadConfig();
  if(process.env.KINETUNE_API_KEY)return {token:process.env.KINETUNE_API_KEY,config};
  let organization:string|null;
  try{organization=chosenWorkspace(config,workspace??process.env.KINETUNE_ORGANIZATION);}catch(error){if(error instanceof WorkspaceNotSignedIn)throw new UsageError(error.message);throw error;}
  const auth=signInOf(config,organization);
  if(auth?.type==='api_key')return {token:auth.api_key,config};
  const token=await accessToken(config,organization);
  if(token)return {token,config};
  throw new UsageError('Not signed in. Run `kinetune auth login` (or set KINETUNE_API_KEY to a workspace API key).');
}

async function call(op:Operation,input:Record<string,unknown>,files:{field:string;paths:string[]}[]=[]){
  const {token,config}=await credentials();
  const request=buildRequest(op,input,urls(config).api);
  let body:BodyInit|undefined;const headers:Record<string,string>={authorization:`Bearer ${token}`,accept:'application/json','user-agent':`kinetune-cli/${VERSION}`};
  if(files.length){
    const form=new FormData();
    for(const [k,v] of Object.entries(request.body??{}))if(v!==undefined)form.set(k,typeof v==='object'?JSON.stringify(v):String(v));
    for(const file of files)for(const p of file.paths)form.append(file.field,await openAsBlob(p),path.basename(p));
    body=form;
  }else if(request.body){body=JSON.stringify(request.body);headers['content-type']='application/json';}
  const response=await fetch(request.url,{method:request.method,headers,...(body?{body}:{})});
  // A deprecated operation keeps working until its sunset: say so on stderr, leaving stdout's JSON alone.
  if(response.headers.get('deprecation'))process.stderr.write(`Warning: \`kinetune ${op.cli.join(' ')}\` is deprecated and stops working on ${response.headers.get('sunset')??'a date to come'}. See ${response.headers.get('link')?.match(/<([^>]+)>/)?.[1]??'the changelog'}.\n`);
  const text=await response.text();
  let data:unknown=null;try{data=text?JSON.parse(text):null;}catch{data={error:text.slice(0,500)};}
  if(!response.ok)throw new ApiError(response.status,data);
  return response.status===204?{done:true}:data;
}

const readText=(source:string)=>source==='-'?new Promise<string>(resolve=>{let s='';process.stdin.on('data',d=>s+=d).on('end',()=>resolve(s));}):readFile(source,'utf8');
async function readInput(source:string|undefined):Promise<Record<string,unknown>>{
  if(!source)return {};
  const text=await readText(source);
  try{return JSON.parse(text);}catch{throw new UsageError(`--input must be a JSON object (${source})`);}
}

async function confirm(question:string){
  if(!process.stdin.isTTY)return false;
  const rl=createInterface({input:process.stdin,output:process.stderr});
  try{return /^y(es)?$/i.test((await rl.question(`${question} [y/N] `)).trim());}finally{rl.close();}
}

/** A schema that is one simple type or null (a field that clears with null) as that type: anything else as it is. */
export function unwrapNullable(schema:{anyOf?:any[];oneOf?:any[];[key:string]:unknown}):{schema:any;nullable:boolean}{
  const members=schema.anyOf??schema.oneOf;
  if(!members||members.length!==2||!members.some(m=>m?.type==='null'))return {schema,nullable:false};
  const value=members.find(m=>m?.type!=='null');
  return value?.type?{schema:{...value,description:value.description??schema.description},nullable:true}:{schema,nullable:false};
}
/** What a nullable flag set to null holds until the input is built (commander turns a null value into ""). */
const CLEARED=Symbol('null');
/** A nullable flag's value: null clears it; text as typed (its earlier JSON form, a quoted "text", still reads as the text). */
export function nullableFlag(value:string,numeric:boolean):string|number|typeof CLEARED{
  if(value==='null')return CLEARED;
  if(numeric)return Number(value);
  if(/^".*"$/s.test(value))try{const parsed=JSON.parse(value);if(typeof parsed==='string')return parsed;}catch{/* plain text */}
  return value;
}

/** --organization on every command that calls the API: act for another workspace signed in to (kinetune auth list). */
const WORKSPACE_OPTION=()=>new Option('--organization <id>','Act for this workspace (its id or name), one you signed in to with `kinetune auth login --organization`; default: the last signed in (or KINETUNE_ORGANIZATION)');

/** --extends VIDEO_ID with --side, as the API takes it; JSON is sent as it is. */
function extendsFlag(video:string|undefined,side:string|undefined,given:unknown){
  if(video===undefined){
    if(side===undefined)return undefined;
    if(given&&typeof given==='object')return {...given,side};
    throw new UsageError('--side goes with --extends VIDEO_ID');
  }
  if(!video.trim().startsWith('{'))return {video_id:video,...(side?{side}:{})};
  try{return {...JSON.parse(video),...(side?{side}:{})};}catch{throw new UsageError('--extends must be a video id, or JSON');}
}

// Options from the input schema: path fields are positional arguments, scalars are --flags, lists
// repeat, and objects take JSON. Files (songs, photos for a character, images) take local paths or URLs.
const cliFor=(tool:string)=>{const op=OPERATIONS.find(o=>o.mcp===tool);return op?`kinetune ${op.cli.join(' ')}`:tool==='wait_for_video'?'kinetune videos wait':'';};
function addOperation(parent:Command,op:Operation){
  const schema=inputJsonSchema(op);const props=schema.properties??{};
  const positional=pathFields(op);const fileFields=new Map((op.files??[]).map(f=>[f.urlField,f]));
  const cmd=parent.command(op.cli.at(-1)!).summary(op.deprecated?`(deprecated) ${op.summary}`:op.summary).description([operationDescription(op),neighbours(op,cliFor)].filter(Boolean).join('\n\n')+`\n\nMCP tool: ${toolFor(op)}   REST: ${op.method} ${op.path}`);
  for(const name of positional)cmd.argument(`<${name}>`,(props[name] as any)?.description??name);
  for(const [name,prop] of Object.entries(props)){
    if(positional.includes(name))continue;
    const file=fileFields.get(name);
    if(file){cmd.addOption(new Option(`--${kebab(file.field)} <${file.multiple?'files...':'file'}>`,`${file.description}: local path${file.multiple?'s':''} or https URL${file.multiple?'s':''}`));continue;}
    const {schema:wrapped,nullable}=unwrapNullable(prop as any);
    // Several plain strings (an enum beside a deprecated value, like category's oner) are one string flag: it lists the current values.
    const strings=(wrapped.anyOf??wrapped.oneOf) as any[]|undefined;
    const p=strings?.every(s=>s.type==='string'&&(s.enum||s.const!==undefined))
      ?{...wrapped,anyOf:undefined,oneOf:undefined,type:'string',enum:strings.filter(s=>!s.deprecated).flatMap(s=>s.enum??[s.const])}:wrapped;
    const type=p.type??(p.anyOf||p.oneOf?'json':p.const!==undefined?'const':'string');
    const desc=[p.description??(prop as any).description,p.enum?`one of: ${p.enum.join(', ')}`:'',nullable?'null clears it':'',p.default!==undefined?`default ${JSON.stringify(p.default)}`:''].filter(Boolean).join('; ');
    // A field that may be null takes its plain value like any other (--description "text", the same flag on add and update), null to clear it.
    if(nullable&&type!=='object'&&type!=='array'&&type!=='json'&&type!=='boolean'){
      cmd.addOption(new Option(`--${kebab(name)} <value>`,desc).argParser(v=>nullableFlag(v,type==='number'||type==='integer')));continue;}
    // The video a music video goes on from: its id alone, and the side beside it (--extends VIDEO_ID --side before); the whole object as JSON too.
    if(name==='extends'){cmd.addOption(new Option('--extends <video_id>',desc));cmd.addOption(new Option('--side <side>','With --extends: the part after that video, or before it; default after').choices(['after','before']));continue;}
    if(type==='boolean'||(p.const===true)){cmd.addOption(new Option(`--${kebab(name)}`,desc||name));
      // A boolean the API defaults by itself (left out: its choice) can also be sent false (--kit-only / --no-kit-only).
      if(type==='boolean'&&p.default===undefined)cmd.addOption(new Option(`--no-${kebab(name)}`,`Send ${name} false`));}
    // A list of plain values repeats or takes commas; a list of objects (or of several shapes, like page sections) takes JSON.
    else if(type==='array'&&p.items?.type!=='object'&&!p.items?.anyOf&&!p.items?.oneOf)cmd.addOption(new Option(`--${kebab(name)} <values...>`,desc).argParser((v:string,prev?:string[])=>[...(prev??[]),...v.split(',')]));
    else if(type==='number'||type==='integer')cmd.addOption(new Option(`--${kebab(name)} <number>`,desc).argParser(Number));
    else if(type==='object'||type==='json'||type==='array')cmd.addOption(new Option(`--${kebab(name)} <json>`,`${desc} (JSON)`).argParser(v=>{try{return JSON.parse(v);}catch{throw new UsageError(`--${kebab(name)} must be JSON`);}}));
    else cmd.addOption(new Option(`--${kebab(name)} <value>`,desc));
  }
  // A deprecated field still works until its sunset, but help shows only what to use now.
  const deprecated=new Set(Object.entries(props).filter(([,prop])=>(prop as any).deprecated||unwrapNullable(prop as any).schema.deprecated).map(([name])=>`--${kebab(name)}`));
  for(const option of cmd.options as Option[])if(deprecated.has(option.long??''))option.hideHelp();
  // Text a file can fill: --lyrics-file song.srt (or - for stdin).
  for(const name of op.textFiles??[])cmd.option(`--${kebab(name)}-file <file>`,`${(props[name] as any)?.description??name}: read from a file (or - for stdin)`);
  cmd.option('--input <file>','The whole input as JSON (a file, or - for stdin); flags override it');
  cmd.addOption(WORKSPACE_OPTION());
  const creates=op.id.startsWith('videos.create_');
  if(creates){
    cmd.option('-y, --yes','Create without asking after showing the quote');
    cmd.option('--max-credits <number>','Create only if the quote is at most this many credits',Number);
  }
  cmd.action(async(...args:unknown[])=>{
    const options=args[positional.length] as Record<string,unknown>;
    const input:Record<string,unknown>={...await readInput(options.input as string|undefined)};
    // A numbered path field (a shot, a place) is sent as its number.
    positional.forEach((name,i)=>{const type=unwrapNullable(props[name] as any).schema.type;
      input[name]=(type==='integer'||type==='number')&&typeof args[i]==='string'&&/^\d+(\.\d+)?$/.test(args[i] as string)?Number(args[i]):args[i];});
    const files:{field:string;paths:string[]}[]=[];
    for(const name of Object.keys(props)){
      if(positional.includes(name))continue;
      const file=fileFields.get(name);
      if(file){
        const values=([] as string[]).concat((options[camel(file.field)] as string|string[]|undefined)??[]);
        const remote=values.filter(v=>/^https?:\/\//.test(v)),local=values.filter(v=>!/^https?:\/\//.test(v));
        if(remote.length)input[name]=file.multiple?remote:remote[0];
        if(local.length)files.push({field:file.field,paths:local});
        continue;
      }
      const value=name==='extends'?extendsFlag(options.extends as string|undefined,options.side as string|undefined,input.extends):options[camel(name)];
      if(value!==undefined)input[name]=value===CLEARED?null:value;
    }
    if(files.length)for(const f of op.files??[])delete input[f.urlField];
    for(const name of op.textFiles??[]){
      const source=options[camel(name)+'File'] as string|undefined;
      if(source!==undefined&&input[name]===undefined)input[name]=await readText(source);
    }
    if(creates&&!input.quote_id){
      const quoteOp=operation(op.id.replace('videos.create_','quotes.'));
      const {callback_url:_c,...quoteInput}=input;
      const quote=await call(quoteOp,quoteInput) as {quote_id:string;credits:number;breakdown?:{label:string;credits:number}[]};
      say(`Quote: ${quote.credits} credits${quote.breakdown?.length?` (${quote.breakdown.map(b=>`${b.label} ${b.credits}`).join(', ')})`:''}`);
      const max=options.maxCredits as number|undefined;
      const go=options.yes===true||(max!==undefined&&quote.credits<=max)||await confirm(`Create it for ${quote.credits} credits?`);
      if(!go){
        if(max!==undefined)throw new UsageError(`The quote (${quote.credits} credits) is above --max-credits ${max}; nothing was created.`);
        throw new UsageError('Nothing was created. Pass --yes (or --max-credits) to create without asking.');
      }
      input.quote_id=quote.quote_id;
    }
    const parsed=op.input.safeParse(input);
    if(!parsed.success&&!files.length)throw new UsageError(parsed.error.issues.slice(0,6).map(i=>`${i.path.join('.')||'input'}: ${i.message}`).join('\n'));
    print(await call(op,parsed.success?sentInput(parsed.data as Record<string,unknown>,input):input,files));
  });
}

const TERMINAL=new Set(['completed','drafted','failed','cancelled']);
/** A Free plan video carries the Kinetune mark: say so, and how a plan removes it (stdout's JSON stays as the API sent it). */
function markNote(videoId:string,video:{marked?:boolean;can_unmark?:boolean;unmarking?:boolean}){
  if(!video.marked)return;
  say(video.unmarking?'With the Kinetune mark: removing it now (wait for it again).':video.can_unmark?`With the Kinetune mark. Remove it free: kinetune videos unmark ${videoId}`:'With the Kinetune mark (a Free plan video). Any plan removes it.');
}
async function waitFor(videoId:string,timeoutSeconds:number){
  const op=operation('videos.get');const deadline=Date.now()+timeoutSeconds*1000;let last='';
  for(;;){
    const video=await call(op,{video_id:videoId}) as {status:string;stage?:string;progress?:number;queue?:VideoQueue|null;marked?:boolean;can_unmark?:boolean;unmarking?:boolean};
    const detail=video.queue?` · ${queueLabel(video.queue)}`:video.progress!==undefined?` · ${video.progress}%`:'';
    const line=`${video.status}${video.stage&&video.stage!==video.status?` · ${video.stage}`:''}${detail}`;
    if(line!==last){say(line);last=line;}
    if(TERMINAL.has(video.status)){if(video.status==='completed')markNote(videoId,video);return video;}
    if(Date.now()>deadline)throw new UsageError(`Still ${video.status} after ${timeoutSeconds} s; run \`kinetune videos wait ${videoId}\` again.`);
    await new Promise(r=>setTimeout(r,5000));
  }
}

export function program(){
  const root=new Command('kinetune').version(VERSION).description('Lyric videos, Spotify Canvas loops and AI music videos from your songs. Every command prints JSON for scripts and AI agents.')
    .option('--json','Always print JSON').hook('preAction',(cmd,action)=>{forceJson=Boolean(cmd.opts().json);
      // auth login's --organization picks the workspace to sign in to, not a stored one.
      workspace=action.parent?.name()==='auth'&&action.name()==='login'?undefined:action.opts().organization as string|undefined;});
  const GROUP_DESCRIPTIONS:Record<string,string>={' uploads':'A signed upload URL for a file (for tools that pass URLs; the CLI sends files itself)',' artists':'Artists, their image, their page and their profiles',' artists profiles':'The artist\'s links on other services: list, add, order, change, remove, find again',' artists page':'The artist page at kinetune.com/@handle: address, draft, preview, publish, stats',' songs':'Songs: upload, list, analysis',
    ' concepts':'Music video concepts: a delivered music video\'s direction, kept to reuse on any song',' quote':'Exact credits for a lyric video, Canvas or music video, before anything is charged',' create':'Create a lyric video, Canvas or music video (quotes first and asks unless --yes)',' videos':'Videos: status, wait, download, remove the Free plan mark',
    ' plan':'Plan a music video: the director\'s concept and shots, for the credits plans list shows',' plans':'Music video plans made earlier, and ideas to write one from (each paid step for the credits it shows)',' motion':'Motion videos: ideas one at a time (up to three), the Storyboard of the one picked (its shots, a picture swapped free), drawn, then its preview and free edits by hand; each paid step for the credits it shows',
    ' kit':'The artist kit: outfits, places and props a music video brief mentions by @handle',' casting':'Who else is in a music video: the director proposes people, each drawn as a character sheet after your yes',
    ' covers':'Cover art: Kinetune makes covers for a song (quote first), every cover kept; use, redraw or delete one',
    ' referrals':'Invite friends: your invite link, what you and a friend get, and a friend\'s code to use'};
  const groups=new Map<string,Command>();
  const group=(names:readonly string[])=>{
    let parent=root;let key='';
    for(const name of names){key+=` ${name}`;let next=groups.get(key);if(!next){next=parent.command(name).description(GROUP_DESCRIPTIONS[key]??'');groups.set(key,next);}parent=next;}
    return parent;
  };
  for(const op of OPERATIONS)addOperation(group(op.cli.slice(0,-1)),op);

  const auth=root.command('auth').description('Sign in with the app (OAuth) or a workspace API key');
  auth.command('login').description('Sign in: opens the browser to sign in with the app, or stores an API key')
    .option('--api-key <key>','Use a workspace API key instead (created in the app under API keys)')
    .option('--no-browser','Print the sign-in URL instead of opening the browser')
    .option('--organization <id>','Preselect this workspace on the consent screen (an id from `kinetune organizations list`)')
    .option('--api-url <url>','API base URL').option('--app-url <url>','App base URL')
    .action(async options=>{
      let config:Config={...await loadConfig(),...(options.apiUrl?{api_url:options.apiUrl}:{}),...(options.appUrl?{app_url:options.appUrl}:{})};
      // A sign-in from before workspaces were kept is kept under its own workspace first, so signing in to another keeps it.
      if(config.auth&&!Object.keys(config.workspaces??{}).length&&!process.env.KINETUNE_API_KEY){
        const before=await call(operation('account.get'),{}).catch(()=>null) as {organization:{id:string;name:string}}|null;
        if(before)config=rememberSignIn(config,before.organization,config.auth);
      }
      if(options.apiKey){await saveConfig({...config,auth:{type:'api_key',api_key:options.apiKey}});}
      else{await saveConfig(config);await login(config,{log:say,noBrowser:options.browser===false,organization:options.organization});}
      const account=await call(operation('account.get'),{}) as {organization:{id:string;name:string};credits:{available:number};plan:{name:string;active:boolean}|null};
      const signedIn=await loadConfig();if(signedIn.auth)await saveConfig(rememberSignIn(signedIn,account.organization,signedIn.auth));
      const plan=account.plan?.active?`${account.plan.name} plan, ${account.credits.available} credits`:'no plan yet: choose one in the app to upload and make videos';
      say(`Signed in to ${account.organization.name} (${plan}). Credentials: ${configFile()}`);
    });
  auth.command('list').description('The workspaces you are signed in to; --organization picks one for a command')
    .action(async()=>{const config=await loadConfig();const active=Object.entries(config.workspaces??{}).find(([,w])=>config.auth&&JSON.stringify(w.auth)===JSON.stringify(config.auth))?.[0];
      print({items:Object.entries(config.workspaces??{}).map(([id,w])=>({id,name:w.name,type:w.auth.type==='oauth'?'sign-in':'api key',status:id===active?'default':''}))});});
  auth.command('status').description('The workspace, its plan, how you are signed in and the credit balance').addOption(WORKSPACE_OPTION()).action(async()=>print(await call(operation('account.get'),{})));
  auth.command('token').description('Print the current bearer token (for curl or other tools)').addOption(WORKSPACE_OPTION()).action(async()=>{process.stdout.write((await credentials()).token+'\n');});
  auth.command('logout').description('Forget the stored credentials (and revoke the OAuth tokens); --organization: only that workspace\'s')
    .addOption(WORKSPACE_OPTION()).action(async()=>{
      const config=await loadConfig();
      if(workspace){
        let id:string|null;try{id=chosenWorkspace(config,workspace);}catch(error){if(error instanceof WorkspaceNotSignedIn)throw new UsageError(error.message);throw error;}
        const gone=config.workspaces![id!]!;await revoke(config,gone.auth);
        const {[id!]:_,...rest}=config.workspaces!;const isDefault=JSON.stringify(config.auth)===JSON.stringify(gone.auth);
        const next=Object.values(rest)[0];
        await saveConfig({...config,workspaces:rest,...(isDefault?{auth:next?.auth}:{})});
        say(`Signed out of ${gone.name}.${isDefault&&next?` Commands now act for ${next.name}.`:''}`);return;
      }
      for(const auth of new Set([config.auth,...Object.values(config.workspaces??{}).map(w=>w.auth)]))await revoke(config,auth);
      await clearConfig();say('Signed out.');});

  const videos=group(['videos']);
  videos.command('wait').argument('<video_id>').description('Wait until a video is completed, failed or cancelled, showing its progress').addOption(WORKSPACE_OPTION())
    .option('--timeout <seconds>','Give up after this many seconds',Number,1800)
    .action(async(videoId:string,options)=>print(await waitFor(videoId,options.timeout)));
  videos.command('download').argument('<video_id>').description('Download a completed video’s files (one per format)').addOption(WORKSPACE_OPTION())
    .option('--out <dir>','Directory to save into','.').option('--format <ratio>','Only this format, e.g. 9:16').option('--web','The 720p web copies instead of the masters')
    .action(async(videoId:string,options)=>{
      const video=await call(operation('videos.get'),{video_id:videoId}) as {status:string;marked?:boolean;can_unmark?:boolean;unmarking?:boolean;outputs?:{aspect_ratio?:string;download_url?:string;web_url?:string;url?:string;marked?:boolean}[]};
      if(video.status!=='completed')throw new UsageError(`The video is ${video.status}; wait for it first (kinetune videos wait ${videoId}).`);
      await mkdir(options.out,{recursive:true});const saved:string[]=[];
      for(const output of video.outputs??[]){
        if(options.format&&output.aspect_ratio!==options.format)continue;
        const url=options.web?output.web_url:output.download_url??output.url;if(!url)continue;
        const file=path.join(options.out,`${videoId}-${(output.aspect_ratio??'video').replace(':','x')}${options.web?'-web':''}.mp4`);
        const response=await fetch(url);if(!response.ok)throw new Error(`Download failed (HTTP ${response.status})`);
        await writeFile(file,Buffer.from(await response.arrayBuffer()));saved.push(file);say(`Saved ${file}${output.marked?' (with the Kinetune mark)':''}`);
      }
      markNote(videoId,video);
      print({files:saved});
    });

  // A song's files saved again: its cover at full size and its audio as uploaded, named "Artist - Title".
  group(['songs']).command('download').argument('<song_id>').description('Download a song’s cover art (full size) and its audio file').addOption(WORKSPACE_OPTION())
    .option('--out <dir>','Directory to save into','.').option('--cover','Only the cover').option('--audio','Only the audio')
    .action(async(songId:string,options)=>{
      const song=await call(operation('songs.get'),{song_id:songId}) as {artist_name?:string;title:string;cover_art?:{download_url?:string|null}|null;audio?:{download_url?:string|null;content_type?:string}};
      const both=!options.cover&&!options.audio;
      const base=`${song.artist_name?`${song.artist_name} - `:''}${song.title}`.replace(/[\\/:*?"<>|\u0000-\u001f]+/g,' ').trim().slice(0,120)||songId;
      const wanted:[string,string|null|undefined][]=[];
      if(both||options.cover){if(!song.cover_art?.download_url&&options.cover)throw new UsageError('This song has no cover.');wanted.push([`${base}.jpg`,song.cover_art?.download_url]);}
      if(both||options.audio)wanted.push([`${base}.${song.audio?.content_type==='audio/wav'?'wav':song.audio?.content_type==='audio/mp4'?'m4a':'mp3'}`,song.audio?.download_url]);
      await mkdir(options.out,{recursive:true});const saved:string[]=[];
      for(const [name,url] of wanted){
        if(!url)continue;
        const response=await fetch(url);if(!response.ok)throw new Error(`Download failed (HTTP ${response.status})`);
        const file=path.join(options.out,name);await writeFile(file,Buffer.from(await response.arrayBuffer()));saved.push(file);say(`Saved ${file}`);
      }
      print({files:saved});
    });

  root.command('schema').argument('[command...]','A command, e.g. "quote canvas"; all when omitted').description('The JSON input schema of commands (for AI agents)')
    .action((words:string[])=>{
      const ops=words.length?OPERATIONS.filter(o=>o.cli.join(' ')===words.join(' ')):OPERATIONS;
      if(!ops.length)throw new UsageError(`No command "${words.join(' ')}"`);
      const out=ops.map(o=>({command:`kinetune ${o.cli.join(' ')}`,mcp_tool:toolFor(o),summary:o.summary,input:inputJsonSchema(o)}));
      forceJson=true;print(words.length?out[0]:out);
    });
  root.command('openapi').description('Print the OpenAPI 3.1 description of the API').action(async()=>{const config=await loadConfig();forceJson=true;print(openApiDocument({serverUrl:urls(config).api,authorizationServer:urls(config).app}));});
  return root;
}

export async function main(argv=process.argv){
  try{await program().parseAsync(argv);}
  catch(error){
    if(error instanceof ApiError){
      const data=error.data as {error?:string;details?:unknown};
      if(forceJson||!process.stdout.isTTY)process.stdout.write(JSON.stringify({status:error.status,...(typeof data==='object'&&data?data:{error:String(data)})},null,2)+'\n');
      say(`Error (HTTP ${error.status}): ${data?.error??'request failed'}${data?.details?`\n${JSON.stringify(data.details)}`:''}`);
      if(error.status===401)say('Sign in again with `kinetune auth login` (or check KINETUNE_API_KEY).');
      if(error.status===402&&(data as {code?:string})?.code==='plan_required')say('This needs a plan, or a bigger one (one more artist than the plan holds): choose it in the app (Settings → Billing, or kinetune.com/pricing), then run it again.');
      process.exitCode=error.status===401||error.status===403?3:1;
    }else if(error instanceof SignInExpired){say(error.message);process.exitCode=3;
    }else if(error instanceof UsageError){say(error.message);process.exitCode=2;}
    else{say(error instanceof Error?error.message:String(error));process.exitCode=1;}
  }
}

if(process.argv[1]&&/kinetune(\.mjs)?$|main\.ts$/.test(process.argv[1]))void main();
