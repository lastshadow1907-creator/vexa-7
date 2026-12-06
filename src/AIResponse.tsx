import {useState} from 'react';
import {Copy,Check} from 'lucide-react';
export async function copyText(text:string){
 try{if(navigator.clipboard){await navigator.clipboard.writeText(text);return}}catch{}
 const el=document.createElement('textarea');el.value=text;el.readOnly=true;el.style.cssText='position:fixed;left:0;top:0;opacity:0';document.body.appendChild(el);
 const previous=document.activeElement as HTMLElement|null;
 try{el.focus();el.select();el.setSelectionRange(0,text.length);if(!document.execCommand('copy'))throw Error('Kopyalanamadı. Metni seçerek kopyala.')}finally{el.remove();previous?.focus()}
}
export function CopyAI({text,label='Kopyala'}:{text:string;label?:string}){
 const [state,setState]=useState('');return <button type="button" title={label} aria-label={label} onClick={()=>{void copyText(text).then(()=>setState('Kopyalandı')).catch(()=>setState('Kopyalanamadı'))}} style={{display:'inline-flex',alignItems:'center',gap:5,width:'auto',padding:'6px 9px'}}>{state==='Kopyalandı'?<Check size={15}/>:<Copy size={15}/>}<small aria-live="polite">{state||label}</small></button>
}
function inline(text:string){return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((p,i)=>p.startsWith('**')&&p.endsWith('**')?<strong key={i}>{p.slice(2,-2)}</strong>:p.startsWith('`')&&p.endsWith('`')?<code key={i}>{p.slice(1,-1)}</code>:p)}
export default function AIResponse({text}:{text:string}){
 return <div style={{minWidth:0,maxWidth:'100%',overflowWrap:'anywhere',lineHeight:1.65,userSelect:'text'}}>{text.split(/(```[\s\S]*?(?:```|$))/g).map((part,i)=>{
 if(part.startsWith('```')){const raw=part.slice(3).replace(/```$/,'');const nl=raw.indexOf('\n');const lang=nl>=0?raw.slice(0,nl).trim():'';const code=nl>=0?raw.slice(nl+1):raw;return <div key={i} style={{background:'#111a16',color:'#e9f5ed',borderRadius:10,padding:10,margin:'8px 0'}}><div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}><small>{lang||'Kod'}</small><CopyAI text={code} label="Kodu kopyala"/></div><pre style={{overflowX:'auto',whiteSpace:'pre',margin:0}}><code>{code}</code></pre></div>}
 return <div key={i}>{part.split('\n').map((line,j)=>{const h=line.match(/^#{1,6}\s+(.+)/);return h?<div key={j} style={{fontWeight:750,fontSize:'1.1em',marginTop:8}}>{inline(h[1])}</div>:<div key={j} style={{whiteSpace:'pre-wrap',minHeight:line?'auto':8}}>{inline(line.replace(/^[-*]\s+/,'• '))}</div>})}</div>
 })}</div>
}
