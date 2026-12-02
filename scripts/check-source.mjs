import {readdirSync,readFileSync} from 'node:fs';
import {join} from 'node:path';
const seen=new Map();
function walk(dir){for(const entry of readdirSync(dir,{withFileTypes:true})){const p=join(dir,entry.name);if(entry.isDirectory())walk(p);else if(/\.(ts|tsx)$/i.test(p)){const key=p.replace(/\.(ts|tsx)$/i,'').toLowerCase();if(seen.has(key))throw Error(`Ambiguous module names: ${seen.get(key)} and ${p}`);seen.set(key,p)}}}
walk('src');walk('backend');
for(const p of ['src/App.tsx','src/Accounts.tsx','backend/server.ts','speech/server.py'])if(!readFileSync(p,'utf8').includes('0.22'))throw Error(`Version mismatch: ${p}`);
console.log(`Source checks passed (${seen.size} TypeScript modules).`);
