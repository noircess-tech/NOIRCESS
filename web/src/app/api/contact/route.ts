import {handleContact} from '@/lib/contact-server.mjs';
export const runtime='nodejs';
export async function POST(request:Request){return handleContact(request);}
