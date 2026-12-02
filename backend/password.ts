import {randomBytes,scryptSync,timingSafeEqual,createHash} from 'node:crypto';
export const digest=(s:string)=>createHash('sha256').update(s).digest('hex');
export function validPassword(p:unknown):p is string{return typeof p==='string'&&p.length>=12&&p.length<=128}
export function hashPassword(p:string){const salt=randomBytes(16).toString('hex');return salt+':'+scryptSync(p,salt,64).toString('hex')}
export function verifyPassword(p:string,h:string){try{const [salt,key]=h.split(':');return timingSafeEqual(Buffer.from(key,'hex'),scryptSync(p,salt,64))}catch{return false}}
