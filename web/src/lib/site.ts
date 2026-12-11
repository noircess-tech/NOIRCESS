export const sections = [
  { slug: 'products', title: 'Products', description: 'Technology built by NOIRCESS.', entries: ['STOXA — Enterprise technology','ZENTRO — Commerce technology','FINO — Financial technology','HAULO — Mobility technology'] },
  { slug: 'solutions', title: 'Solutions', description: 'Engineering and creative technology capabilities.', entries: ['Software Engineering','Artificial Intelligence','Digital Transformation','Creative Technology','Technology Advisory','IT & Cloud Solutions'] },
  { slug: 'work', title: 'Work', description: 'Explore our engineering and creative practice.', entries: ['Software engineering','Enterprise systems','Digital experiences','Brand and creative design'] },
  { slug: 'company', title: 'Company', description: 'Technology. Innovation. Impact.', entries: ['Emmanuel Walei — Founder & C.E.O.','Brenda Lagat — Co-Founder & Head of Tech','Stacy Maua — Project Manager','Ryan Lagat — Head of Product','Ryan Tinega — Head of Creative'] },
  { slug: 'contact', title: 'Contact', description: 'Tell us what you would like to build.', entries: [] }
] as const;
export const navigation = [{slug:'',title:'Home'}, ...sections.map(({slug,title})=>({slug,title}))];
