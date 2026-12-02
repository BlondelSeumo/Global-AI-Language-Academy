export type Profile={mastery:Record<string,Record<string,number>>;mastered:string[];favorites:string[];reviews:Record<string,{due:number;box:number}>;mistakes:string[];xp:number;name:string;goal:number;activity:Record<string,number>;native:string;target:string;level:string;ui:string;dark:boolean;completed:string[];scores:Record<string,number>};
export const defaults:Profile={mastery:{},mastered:[],favorites:[],reviews:{},mistakes:[],xp:0,name:'',goal:2,activity:{},native:'fr',target:'en',level:'A1',ui:'en',dark:false,completed:[],scores:{}};
let current:Profile=defaults;
export function load():Profile{return current}
export function save(p:Profile){current=p}
export function speak(text:string,lang:string,report:(message:string)=>void=()=>{}){if(!('speechSynthesis' in window)){report('Speech synthesis is unavailable.');return false}const synth=window.speechSynthesis;const voices=synth.getVoices();const tag=locale(lang);const voice=voices.find(v=>v.lang.toLowerCase()===tag.toLowerCase())||voices.find(v=>v.lang.toLowerCase().split(/[-_]/)[0]===lang);if(lang==='ar'&&!voice){report('No Arabic speech voice detected. Install an Arabic text-to-speech voice in Windows Settings, restart the browser, or try Microsoft Edge.');return false}const u=new SpeechSynthesisUtterance(text);u.lang=voice?.lang||tag;if(voice)u.voice=voice;u.rate=.85;u.onerror=e=>report('Audio playback failed: '+e.error+'. Check installed speech voices.');synth.cancel();synth.speak(u);return true}
if(typeof window!=='undefined'&&'speechSynthesis' in window)window.speechSynthesis.getVoices();
export type Recognition={lang:string;onresult:((e:{results:ArrayLike<ArrayLike<{transcript:string}>>})=>void)|null;onerror:((e:{error:string})=>void)|null;onend:(()=>void)|null;start:()=>void;stop:()=>void};
export function recognition():Recognition|null{const w=window as unknown as {SpeechRecognition?:new()=>Recognition;webkitSpeechRecognition?:new()=>Recognition};const C=w.SpeechRecognition||w.webkitSpeechRecognition;return C?new C():null}

export function locale(lang:string){return ({en:"en-GB",fr:"fr-FR",de:"de-DE",es:"es-ES",pt:"pt-PT",ar:"ar-SA",zh:"zh-CN",ru:"ru-RU",it:"it-IT",ja:"ja-JP",ko:"ko-KR",tr:"tr-TR"} as Record<string,string>)[lang]||lang}
export function dayKey(d=new Date()){return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`}
export function streak(a:Record<string,number>){const d=new Date();if(!a[dayKey(d)])d.setDate(d.getDate()-1);let n=0;while(a[dayKey(d)]>0){n++;d.setDate(d.getDate()-1)}return n}
