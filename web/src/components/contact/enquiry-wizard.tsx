'use client';
import {useRef,useState,type FormEvent} from 'react';
import Link from 'next/link';
import {useSearchParams} from 'next/navigation';
import {capabilities,getCapability} from '@/lib/solutions';
import {budgets,validateEnquiry,type Enquiry} from '@/lib/contact.mjs';
import {Button,TextField,TextArea} from '@/components/ui';
const pathways=[['project','Start a project','Build a new digital solution.'],['consultation','Consultation','Explore technology decisions.'],['partnership','Partnership','Discuss collaboration.'],['support','Technical support','Get help with technology.'],['general','General enquiry','Connect with our team.']] as const;
const stages=['Purpose','Project details','Contact details','Review'];
function empty(service=''):Enquiry{const capability=getCapability(service);return {type:'project',service:capability?.slug||'',budget:'',subject:capability?'Enquiry about '+capability.title:'',message:capability?'I would like to discuss '+capability.title+'.\n\n':'',name:'',email:'',phone:'',company:'',website:'',consent:false};}
export function EnquiryWizard({initialService=''}:{initialService?:string}){
 const [data,setData]=useState(()=>empty(initialService));const [step,setStep]=useState(0);const [status,setStatus]=useState<'idle'|'sending'|'success'|'error'>('idle');const [notice,setNotice]=useState('');const busy=useRef(false);const heading=useRef<HTMLHeadingElement>(null);
 const capability=getCapability(data.service);
 function update<K extends keyof Enquiry>(key:K,value:Enquiry[K]){setData(d=>({...d,[key]:value}));}
 function go(n:number){setStep(n);setStatus('idle');setNotice('');requestAnimationFrame(()=>heading.current?.focus());}
 async function next(e:FormEvent<HTMLFormElement>){
  e.preventDefault();if(busy.current)return;
  if(step<3){go(step+1);return;}
  const checked=validateEnquiry(data);if(!checked.ok){setNotice(checked.error);setStatus('error');return;}
  busy.current=true;setStatus('sending');setNotice('');
  try{const res=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(22000)});const result=await res.json();if(!res.ok){setNotice(typeof result.message==='string'?result.message:'Unable to confirm delivery.');setStatus('error');return;}setStatus('success');setNotice('Your enquiry has been accepted. Thank you for contacting NOIRCESS.');setData(empty());}
  catch{setStatus('error');setNotice('Delivery could not be confirmed. Your details are retained. Please contact us directly if needed.');}
  finally{busy.current=false;requestAnimationFrame(()=>heading.current?.focus());}
 }
 if(status==='success')return <div className="contact-wizard"><h2 tabIndex={-1} ref={heading}>Thank you for your enquiry.</h2><p role="status">{notice}</p><Button onClick={()=>go(0)}>Start another enquiry</Button></div>;
 return <form className="contact-wizard" onSubmit={next} id="enquiry">
  <ol className="contact-progress" aria-label="Enquiry progress">{stages.map((s,i)=><li key={s} aria-current={i===step?'step':undefined} data-complete={i<step}><span>{i+1}</span>{s}</li>)}</ol>
  <h2 ref={heading} tabIndex={-1}>{stages[step]}</h2>
  {capability&&<p>Enquiry about <strong>{capability.title}</strong></p>}
  {step===0&&<fieldset className="contact-pathways"><legend>How can we help?</legend>{pathways.map(([value,title,copy])=><label className="contact-pathway" key={value}><input type="radio" name="type" value={value} checked={data.type===value} onChange={()=>update('type',value)}/><span><strong>{title}</strong><small>{copy}</small></span></label>)}</fieldset>}
  {step===1&&<><label className="ui-field">Solution of interest<select className="ui-input" value={data.service} onChange={e=>update('service',e.target.value)}><option value="">Not yet decided</option>{capabilities.map(c=><option key={c.slug} value={c.slug}>{c.title}</option>)}<option value="other">Other</option></select></label>{(data.type==='project'||data.type==='consultation')&&<label className="ui-field">Estimated budget (optional)<select className="ui-input" value={data.budget} onChange={e=>update('budget',e.target.value)}>{budgets.map(b=><option key={b} value={b}>{b||'Select a range'}</option>)}</select></label>}<TextField label="Subject" value={data.subject} onChange={e=>update('subject',e.target.value)} required minLength={3} maxLength={160}/><TextArea label="Message" value={data.message} onChange={e=>update('message',e.target.value)} required minLength={10} maxLength={4000} rows={6}/></>}
  {step===2&&<><TextField label="Full name" autoComplete="name" value={data.name} onChange={e=>update('name',e.target.value)} required minLength={2} maxLength={100}/><TextField label="Email address" type="email" autoComplete="email" value={data.email} onChange={e=>update('email',e.target.value)} required maxLength={254}/><TextField label="Phone number (optional)" type="tel" autoComplete="tel" value={data.phone} onChange={e=>update('phone',e.target.value)} maxLength={40}/><TextField label="Organisation (optional)" autoComplete="organization" value={data.company} onChange={e=>update('company',e.target.value)} maxLength={120}/></>}
  {step===3&&<><dl className="contact-review">{[['Purpose',pathways.find(p=>p[0]===data.type)?.[1]],['Solution',capability?.title||data.service||'Not specified'],['Budget',data.budget],['Subject',data.subject],['Message',data.message],['Name',data.name],['Email',data.email],['Phone',data.phone],['Organisation',data.company]].filter(([,v])=>v).map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl><label className="contact-consent"><input type="checkbox" required checked={data.consent} onChange={e=>update('consent',e.target.checked)}/>I agree to the processing of my details by NOIRCESS and its form delivery provider, Formspree, for responding to this enquiry.</label><p className="contact-note">Do not include passwords, payment details or sensitive personal information. Read our <Link href="/privacy">Privacy policy</Link> and <Link href="/terms">Website terms</Link>.</p></>}
  <div className="contact-trap" aria-hidden="true"><label>Leave blank<input name="website" value={data.website} onChange={e=>update('website',e.target.value)} tabIndex={-1} autoComplete="off"/></label></div>
  {notice&&<p role="alert" className="contact-status">{notice}</p>}
  <div className="ui-actions contact-wizard-actions">{step>0&&<Button variant="outline" disabled={status==='sending'} onClick={()=>go(step-1)}>Back</Button>}<Button type="submit" disabled={status==='sending'}>{status==='sending'?'Sending enquiry…':step===3?'Send enquiry':'Continue'}</Button></div>
  {status==='sending'&&<p role="status">Submitting your enquiry…</p>}
 </form>;
}
export function ContextualWizard(){const params=useSearchParams();const service=params.get('solution')||'';return <EnquiryWizard key={service} initialService={service}/>;}
