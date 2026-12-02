import express from 'express';
import {pool} from './db';
import {resolve} from 'node:path';
import {existsSync} from 'node:fs';
import {productionConfig, security} from './security';
const config=productionConfig(process.env);
const app=express();app.disable('x-powered-by');
if(config.production)app.set('trust proxy','loopback');
app.use(security(config));
app.use(express.json({limit:'2mb'}));
app.get('/api/health',async(_req,res)=>{await pool.query('SELECT 1');res.json({status:'ok',database:'postgresql',version:'0.25'})});
app.get('/api/catalog',async(_req,res)=>{const [l,v,c,a]=await Promise.all([pool.query('SELECT * FROM languages WHERE enabled ORDER BY code'),pool.query('SELECT * FROM levels ORDER BY position'),pool.query("SELECT * FROM lessons WHERE status='published' AND language IN (SELECT code FROM languages WHERE enabled) ORDER BY language,level,position"),pool.query('SELECT * FROM curriculum_assets')]);res.json({languages:l.rows,levels:v.rows,lessons:c.rows,assets:Object.fromEntries(a.rows.map(x=>[x.name,x.content]))})});
app.get('/api/lessons',async(req,res)=>{const {language,level}=req.query;if(typeof language!=='string'||typeof level!=='string'){res.status(400).json({error:'language and level required'});return}res.json((await pool.query("SELECT * FROM lessons WHERE language=$1 AND level=$2 AND status='published' AND language IN (SELECT code FROM languages WHERE enabled) ORDER BY position",[language,level])).rows)});
import {accounts} from './routes';
accounts(app);
import {analyticsRoutes} from "./analytics";
analyticsRoutes(app);
import {contentRoutes} from "./content";
contentRoutes(app);
import {assessmentRoutes} from "./assessment";
assessmentRoutes(app);
import {tutorRoutes} from './tutor';
tutorRoutes(app);
import {speechRoutes} from "./speech";
speechRoutes(app);
app.use('/api',(_req,res)=>{res.sendStatus(404)});
if(config.production){
 const dist=resolve('dist');if(!existsSync(resolve(dist,'index.html')))throw Error('Run npm run build before production startup');
 app.use(express.static(dist,{index:'index.html',dotfiles:'deny'}));
 app.use('/assets',(_req,res)=>{res.sendStatus(404)});
 app.get(/.*/,(_req,res)=>res.sendFile(resolve(dist,'index.html')));
}
app.use((err:unknown,_req:express.Request,res:express.Response,_next:express.NextFunction)=>{console.error("Request failed",err instanceof Error?err.name:"UnknownError");if(res.headersSent){_next(err);return}const status=(err as {status?:number})?.status;if(status===400||status===413){res.status(status).json({error:status===413?'Request too large':'Invalid request'});return}res.status(503).json({error:'API or database unavailable'})});
const port=Number(process.env.PORT||4000);
const server=app.listen(port,'127.0.0.1',()=>console.log(`GALA v0.25 API listening on http://127.0.0.1:${port} (PID ${process.pid})`));
server.on('error',(err:NodeJS.ErrnoException)=>{console.error(`API startup failed: ${err.code||err.message}. Check whether another process owns port ${port}.`);process.exit(1)});

for(const signal of ["SIGINT","SIGTERM"] as const)process.on(signal,()=>{server.close(()=>{void pool.end().finally(()=>process.exit(0))});setTimeout(()=>process.exit(1),15000).unref()});
