export type Profile={native:string;target:string;level:string;ui:string;dark:boolean;completed:string[];scores:Record<string,number>};
const key='gala-v01';
export const defaults:Profile={native:'fr',target:'en',level:'A1',ui:'en',dark:false,completed:[],scores:{}};
export function load():Profile{try{return {...defaults,...JSON.parse(localStorage.getItem(key)||'{}')}}catch{return defaults}}
export function save(p:Profile){try{localStorage.setItem(key,JSON.stringify(p))}catch{/* storage unavailable */}}
export function speak(text:string,lang:string){if(!('speechSynthesis' in window))return false;const u=new SpeechSynthesisUtterance(text);u.lang=lang==='fr'?'fr-FR':'en-GB';u.rate=.85;window.speechSynthesis.cancel();window.speechSynthesis.speak(u);return true}
export type Recognition={lang:string;onresult:((e:{results:ArrayLike<ArrayLike<{transcript:string}>>})=>void)|null;onerror:((e:{error:string})=>void)|null;onend:(()=>void)|null;start:()=>void;stop:()=>void};
export function recognition():Recognition|null{const w=window as unknown as {SpeechRecognition?:new()=>Recognition;webkitSpeechRecognition?:new()=>Recognition};const C=w.SpeechRecognition||w.webkitSpeechRecognition;return C?new C():null}
