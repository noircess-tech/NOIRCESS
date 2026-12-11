export type Enquiry={name:string;email:string;phone:string;company:string;subject:string;message:string;type:string;service:string;budget:string;website:string;consent:boolean};
export const enquiryTypes:string[];
export const services:string[];
export const budgets:string[];
export function validateEnquiry(input:unknown):{ok:false;error:string}|{ok:true;data:Omit<Enquiry,'website'>};
