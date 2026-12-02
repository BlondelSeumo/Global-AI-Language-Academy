export type TimedWord={word:string;start:number;end:number;confidence:number};
export function fluency(words:TimedWord[],duration:number){
 const valid=words.filter(w=>Number.isFinite(w.start)&&Number.isFinite(w.end)&&w.start>=0&&w.end>=w.start).sort((a,b)=>a.start-b.start);
 if(!valid.length||!Number.isFinite(duration)||duration<=0)return null;
 const gaps=valid.slice(1).map((w,i)=>Math.max(0,w.start-valid[i].end));
 return {count:valid.length,rate:Math.round(valid.length*60/duration),pauses:gaps.filter(g=>g>=0.5).length,pauseSeconds:gaps.filter(g=>g>=0.5).reduce((a,b)=>a+b,0),confidence:Math.round(100*valid.reduce((a,w)=>a+w.confidence,0)/valid.length)};
}
