export const enquiryTypes=['project','consultation','partnership','support','general'];
export const services=['','software-engineering','artificial-intelligence','digital-transformation','creative-technology','technology-advisory','it-cloud-solutions','other'];
export const budgets=['','Below KES 50,000','KES 50,000–100,000','KES 100,000–300,000','KES 300,000–500,000','KES 500,000–1,000,000','Above KES 1,000,000','Not yet decided'];
export function validateEnquiry(input){
 if(!input||typeof input!=='object'||Array.isArray(input))return {ok:false,error:'Invalid enquiry.'};
 const read=(key,max)=>typeof input[key]==='string'&&input[key].length<=max?input[key].trim():null;
 const name=read('name',100),email=read('email',254),phone=read('phone',40),company=read('company',120),subject=read('subject',160),message=read('message',4000),type=read('type',30),service=read('service',60),budget=read('budget',60),website=read('website',200);
 if([name,email,phone,company,subject,message,type,service,budget,website].some(v=>v===null))return {ok:false,error:'Check the length and format of your details.'};
 if(website)return {ok:false,error:'Unable to accept this enquiry.'};
 if(name.length<2||!/^([^\s@]+)@([^\s@]+\.[^\s@]+)$/.test(email)||/[\r\n]/.test(email)||subject.length<3||message.length<10||!enquiryTypes.includes(type)||!services.includes(service)||!budgets.includes(budget)||input.consent!==true)return {ok:false,error:'Complete all required fields and consent.'};
 return {ok:true,data:{name,email,phone,company,subject,message,type,service,budget,consent:true}};
}
