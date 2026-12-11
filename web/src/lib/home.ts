export { products } from './products';
export const capabilities = [
  {title:'Software Engineering',copy:'Web, mobile and enterprise software built around practical business requirements.',icon:'software'},
  {title:'Artificial Intelligence',copy:'Intelligent systems, automation and AI integration where they add meaningful value.',icon:'ai'},
  {title:'Digital Transformation',copy:'Modernise processes and connect the systems that keep organisations moving.',icon:'digital'},
  {title:'Creative Technology',copy:'Brand identity, interface design and thoughtful digital experiences.',icon:'creative'},
  {title:'Technology Advisory',copy:'Technology strategy, architecture and clear technical direction.',icon:'advisory'},
  {title:'IT & Cloud Solutions',copy:'Infrastructure, cloud and technical support for reliable operations.',icon:'support'}
] as const;
export const practiceAreas = [
  {title:'Software engineering',category:'Engineering',copy:'Applications, platforms and connected systems.'},
  {title:'Enterprise systems',category:'Business technology',copy:'Digital tools that support operational workflows.'},
  {title:'Digital experiences',category:'Experience design',copy:'Interfaces designed around people and their needs.'}
] as const;
