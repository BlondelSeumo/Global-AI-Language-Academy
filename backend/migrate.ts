import {pool} from './db';
import {readFileSync} from 'node:fs';
async function main(){const c=await pool.connect();try{await c.query('BEGIN');await c.query(readFileSync(new URL('./schema.sql',import.meta.url),'utf8'));await c.query(readFileSync(new URL('./accounts.sql',import.meta.url),'utf8'));await c.query(readFileSync(new URL('./content.sql',import.meta.url),'utf8'));await c.query(readFileSync(new URL('./assessment.sql',import.meta.url),'utf8'));await c.query(readFileSync(new URL('./tutor.sql',import.meta.url),'utf8'));await c.query('COMMIT');console.log('Migration v0.10 complete');}catch(e){await c.query('ROLLBACK');throw e}finally{c.release();await pool.end()}}
main().catch(e=>{console.error(e);process.exitCode=1});
