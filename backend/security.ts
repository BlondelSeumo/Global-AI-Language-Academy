import type {RequestHandler} from 'express';
export function productionConfig(env:NodeJS.ProcessEnv){
 const production=env.NODE_ENV==='production';
 const local=env.GALA_LOCAL_PRODUCTION==='true';
 if(local&&!production)throw Error('Local production requires NODE_ENV=production');
 const origin=env.GALA_PUBLIC_ORIGIN||'';
 const allowedLocalOrigins = [
    'https://localhost:8443',
    'https://academy.blondelseumo.com:8443'
	];

	if (local && !allowedLocalOrigins.includes(origin)) {
		throw Error(
			'Local production requires an approved HTTPS origin'
		);
	}
 if(production){const u=new URL(origin);if(u.protocol!=='https:'||u.origin!==origin||env.COOKIE_SECURE!=='true')throw Error('Production requires exact HTTPS GALA_PUBLIC_ORIGIN and COOKIE_SECURE=true');}
 return {production,local,origins:production?[origin]:['http://localhost:5173','http://127.0.0.1:5173']};
}
export function security(config:ReturnType<typeof productionConfig>):RequestHandler{
 const limits=new Map<string,{count:number;until:number}>();
 return (req,res,next)=>{
  res.set({'X-Content-Type-Options':'nosniff','Cache-Control':'no-store','X-Frame-Options':'DENY','Referrer-Policy':'no-referrer','Permissions-Policy':'microphone=(self), camera=(), geolocation=()'});
  if(config.production){res.set('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' blob: data:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'");if(req.secure)res.set('Strict-Transport-Security','max-age=31536000');}
  const origin=req.headers.origin;
  if(origin&&!config.origins.includes(origin)){res.status(403).json({error:'Origin rejected'});return;}
  if(config.production&&req.path.startsWith('/api/')&&!['GET','HEAD','OPTIONS'].includes(req.method)&&(!req.secure||!origin)){res.status(403).json({error:'HTTPS and trusted origin required'});return;}
  if(req.path.startsWith('/api/')){const now=Date.now();for(const [k,v] of limits)if(v.until<=now)limits.delete(k);const k=req.ip||'local';const v=limits.get(k)||{count:0,until:now+60000};if(v.count>=300||(!limits.has(k)&&limits.size>=10000)){res.set('Retry-After','60').status(429).json({error:'Too many requests'});return;}v.count++;limits.set(k,v);}
  next();
 };
}
