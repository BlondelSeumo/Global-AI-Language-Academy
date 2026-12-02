import express, {type Express} from 'express';
import {auth} from './routes';
const url=()=>process.env.GALA_STT_URL||'http://127.0.0.1:8001';
export function speechRoutes(app:Express){
app.get('/api/speech/status',auth,async(_req,res)=>{try{const r=await fetch(url()+'/health',{signal:AbortSignal.timeout(3000)});if(!r.ok)throw Error();res.json(await r.json())}catch{res.json({ready:false})}});
app.post('/api/speech/transcribe',auth,express.raw({type:'application/octet-stream',limit:'10mb'}),async(req,res)=>{const language=req.query.language;const reference=typeof req.query.reference==='string'?req.query.reference:'';if(typeof language!=='string'||!/^(auto|[a-z]{2})$/.test(language)||!Buffer.isBuffer(req.body)||!req.body.length){res.status(400).json({error:'Audio and valid language required'});return}try{const r=await fetch(url()+'/transcribe?language='+language+'&reference='+encodeURIComponent(reference.slice(0,500)),{method:'POST',headers:{'Content-Type':'application/octet-stream'},body:new Uint8Array(req.body),signal:AbortSignal.timeout(180000)});const data=await r.json();if(!r.ok){res.status(r.status).json({error:typeof data.detail==='string'?data.detail:'Speech request failed'});return}res.json(data)}catch{res.status(503).json({error:'Local speech service unavailable or timed out'})}});
}
