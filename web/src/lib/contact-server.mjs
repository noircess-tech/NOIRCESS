import {createHmac} from 'node:crypto';
import {validateEnquiry} from './contact.mjs';
const MAX=16384;
const response=(status,message)=>Response.json({message},{status,headers:{'Cache-Control':'no-store',...(status===429?{'Retry-After':'600'}:{})}});
const script="for i,k in ipairs(KEYS) do if tonumber(redis.call('GET',k) or '0')>=tonumber(ARGV[i]) then return 0 end end; for _,k in ipairs(KEYS) do if redis.call('INCR',k)==1 then redis.call('EXPIRE',k,600) end end; return 1";
function hash(secret,value){return createHmac('sha256',secret).update(value).digest('hex');}
async function body(req){
 if(Number(req.headers.get('content-length'))>MAX)throw new Error('size');
 const reader=req.body?.getReader();if(!reader)throw new Error('body');
 const decoder=new TextDecoder();let n=0,text='';
 try{while(true){const {done,value}=await reader.read();if(done)break;n+=value.byteLength;if(n>MAX){await reader.cancel();throw new Error('size');}text+=decoder.decode(value,{stream:true});}return JSON.parse(text+decoder.decode());}finally{reader.releaseLock();}
}
export async function handleContact(req,env=process.env,send=fetch){
 const origin=req.headers.get('origin');
 const allowed=(env.CONTACT_ALLOWED_ORIGINS||new URL(req.url).origin).split(',').map(s=>s.trim());
 if(!origin||!allowed.includes(origin))return response(403,'Enquiry origin not allowed.');
 if(!/^application\/json(?:;|$)/i.test(req.headers.get('content-type')||''))return response(415,'Invalid submission format.');
 let input;try{input=await body(req);}catch(e){return response(e.message==='size'?413:400,'Invalid or oversized enquiry.');}
 const checked=validateEnquiry(input);if(!checked.ok)return response(400,checked.error);
 const {CONTACT_FORMSPREE_ENDPOINT:endpoint,UPSTASH_REDIS_REST_URL:redis,UPSTASH_REDIS_REST_TOKEN:token,CONTACT_RATE_LIMIT_SECRET:secret}=env;
 if(!endpoint||!/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint)||!redis||!/^https:\/\//.test(redis)||!token||!secret||secret.length<32)return response(503,'Online enquiries are temporarily unavailable. Please contact us by email or WhatsApp.');
 const data=checked.data;
 // Do not trust a client-supplied forwarded chain outside the hosting platform.
 const ip=env.VERCEL==='1'?(req.headers.get('x-vercel-forwarded-for')||'unknown').split(',')[0].trim():'unknown';
 const prefix='noircess:contact:v1:';
 const keys=[prefix+'ip:'+hash(secret,ip),prefix+'email:'+hash(secret,data.email.toLowerCase()),prefix+'global'];
 try{
  const limit=await send(redis.replace(/\/$/,''),{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(['EVAL',script,3,...keys,ip==='unknown'?30:5,3,60]),signal:AbortSignal.timeout(5000),redirect:'error',cache:'no-store'});
  if(!limit.ok)return response(503,'Online enquiries are temporarily unavailable. Please contact us directly.');
  const decision=await limit.json();
  if(decision.result===0)return response(429,'Too many enquiries. Please try again in 10 minutes.');
  if(decision.result!==1)return response(503,'Online enquiries are temporarily unavailable. Please contact us directly.');
  const delivery=await send(endpoint,{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(12000),redirect:'error',cache:'no-store'});
  if(delivery.status===429)return response(429,'Enquiry limit reached. Please try again later.');
  if(!delivery.ok)return response(502,'We could not confirm delivery. Your details are retained; please contact us directly if needed.');
  const result=await delivery.json();
  if(result.ok!==true)return response(502,'We could not confirm delivery. Please contact us directly if needed.');
  return response(200,'Your enquiry has been accepted. Thank you for contacting NOIRCESS.');
 }catch{return response(503,'Delivery could not be confirmed. Your details are retained. Please contact us directly if needed.');}
}
