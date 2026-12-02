import {randomInt} from 'node:crypto';
export type Question={id:string;topic:string;prompt:string;options:string[];answer:number;explanation:string};
export function shuffle<T>(items:T[]):T[]{const a=[...items];for(let i=a.length-1;i>0;i--){const j=randomInt(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
export function randomize(q:Question):Question{const order=shuffle(q.options.map((_,i)=>i));return {...q,options:order.map(i=>q.options[i]),answer:order.indexOf(q.answer)}}
export function grade(q:Question[],answers:Record<string,number>,pass:number){const correct=q.filter(x=>answers[x.id]===x.answer).length;return {score:Math.round(100*correct/q.length),passed:100*correct>=pass*q.length,correct,total:q.length}}
export function validAnswers(q:Question[],a:unknown):a is Record<string,number>{return !!a&&typeof a==='object'&&!Array.isArray(a)&&Object.entries(a).every(([id,v])=>q.some(x=>x.id===id&&Number.isInteger(v)&&Number(v)>=0&&Number(v)<x.options.length))}
