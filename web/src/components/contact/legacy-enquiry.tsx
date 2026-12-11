'use client';
import {useSearchParams} from 'next/navigation';
import {getCapability} from '@/lib/solutions';
import {Button,TextField,TextArea} from '@/components/ui';
export function EnquiryForm({solutionTitle}:{solutionTitle?:string}){
 return <form action="https://formspree.io/f/mpppebba" method="POST">{solutionTitle&&<p>Enquiry about <strong>{solutionTitle}</strong></p>}<TextField label="Name" name="name" autoComplete="name" required minLength={2}/><TextField label="Email" name="email" type="email" autoComplete="email" required/><TextArea key={solutionTitle||'general'} label="Message" name="message" required minLength={10} rows={5} defaultValue={solutionTitle?'I would like to discuss '+solutionTitle+'.\n\n':''}/><Button type="submit">Send enquiry</Button></form>;
}
export function ContextualEnquiry(){
 const params=useSearchParams();
 const item=getCapability(params.get('solution')||'');
 return <EnquiryForm solutionTitle={item?.title}/>;
}
