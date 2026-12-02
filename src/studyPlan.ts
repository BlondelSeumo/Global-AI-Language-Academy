export type PlanLesson={id:string;title:string;frTitle:string};
export function studyPlan<T extends PlanLesson>(course:T[],completed:string[],mistakes:string[],goal:number,today:number){
 const done=new Set(completed), missed=new Set(mistakes);
 const review=course.filter(l=>missed.has(l.id));
 const next=course.filter(l=>!done.has(l.id)&&!missed.has(l.id));
 const remaining=Math.max(0,Math.floor(goal)-Math.max(0,today));
 return {review,next,remaining,scheduled:[...review,...next].slice(0,remaining),completed:course.filter(l=>done.has(l.id)).length};
}
