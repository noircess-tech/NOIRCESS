import type { ButtonHTMLAttributes, ComponentProps, HTMLAttributes, InputHTMLAttributes, TextareaHTMLAttributes } from 'react';
import Link from 'next/link';
type SurfaceKind = 'flat' | 'glass' | 'raised' | 'recessed' | 'illuminated';
type ButtonKind = 'primary' | 'outline' | 'glass' | 'raised';
const classes = (...items: (string | undefined)[]) => items.filter(Boolean).join(' ');
export function Surface({ kind = 'flat', className, ...props }: HTMLAttributes<HTMLDivElement> & {kind?:SurfaceKind}) {
  return <div {...props} className={classes('ui-surface',className)} data-surface={kind}/>;
}
export function Button({ variant = 'primary', className, type = 'button', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & {variant?:ButtonKind}) {
  return <button {...props} type={type} className={classes('ui-button',className)} data-variant={variant}/>;
}
export function ActionLink({ variant = 'primary', className, ...props }: ComponentProps<typeof Link> & {variant?:ButtonKind}) {
  return <Link {...props} className={classes('ui-button',className)} data-variant={variant}/>;
}
export function TextField({ label, className, ...props }: InputHTMLAttributes<HTMLInputElement> & {label:string}) {
  return <label className="ui-field">{label}<input {...props} className={classes('ui-input',className)}/></label>;
}
export function TextArea({ label, className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement> & {label:string}) {
  return <label className="ui-field">{label}<textarea {...props} className={classes('ui-input',className)}/></label>;
}
export function Icon({ name }: {name:'layers'|'code'|'work'|'company'|'contact'}) {
  const paths = { layers:'M12 3 3 8l9 5 9-5-9-5ZM3 12l9 5 9-5M3 16l9 5 9-5', code:'m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18', work:'M3 7h18v14H3zM8 7V3h8v4M3 12h18', company:'M4 21V3h16v18M8 7h2m4 0h2M8 11h2m4 0h2M10 21v-6h4v6',contact:'M3 5h18v14H3zM3 6l9 7 9-7' };
  return <span className="ui-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg></span>;
}
