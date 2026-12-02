import {applyDatabaseCatalog} from './curriculum';import intro from './content/introductions.json';import type {Profile} from './services';
export type Account={id:string;name:string;email:string;role:'student'|'admin';active:boolean;avatar?:string|null};
export let startupStatus='Database connected — account loaded';let pending:Promise<void>=Promise.resolve();
export async function api<T=any>(path:string,method='GET',body?:unknown):Promise<T>{const r=await fetch('/api'+path,{signal:AbortSignal.timeout(path.startsWith('/tutor')?180000:30000),method,headers:{'Content-Type':'application/json'},body:body===undefined?undefined:JSON.stringify(body)});if(!r.ok){const x=await r.json().catch(()=>null);throw Error(x?.error||`Request failed (${r.status})`)}return r.json()}
export async function initialize(){const data=await api('/catalog');applyDatabaseCatalog(data.lessons,data.languages);if(data.assets?.introductions)Object.assign(intro,data.assets.introductions)}
export function flush(){return pending}
export function syncProfile(p:Profile,report:(s:string)=>void){const snapshot=JSON.stringify(p);pending=pending.catch(()=>{}).then(async()=>{try{await api('/profile','PUT',JSON.parse(snapshot));report('Database connected — progress saved')}catch{report('Database save failed — export your progress before leaving')}})}
