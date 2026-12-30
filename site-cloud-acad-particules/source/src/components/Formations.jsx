import {useState} from 'react';import {AnimatePresence,motion} from 'framer-motion';import {Search} from 'lucide-react';import {slugs} from '../data/espaces';import Inscription from './Inscription';import {formations} from '../data/content';
const imgs=Object.values(import.meta.glob('../assets/f?.webp',{eager:true,import:'default'}));
const filtres={Tarif:['Tous','Gratuit','Payant'],Mode:['Tous','En ligne','En présentiel']};
const va=(f,nom,o)=>o==='Tous'||(nom==='Tarif'?f[4]===o:f[5].toLowerCase().includes(o.replace('En ','').toLowerCase()));
const simple=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'');
export default function Formations(){
 const [q,setQ]=useState(''),[inscrit,setInscrit]=useState(null),[touche,setTouche]=useState(null);
 const [choix,set]=useState({Tarif:'Tous',Mode:'Tous'});
 const passe=(f,c)=>Object.entries(c).every(([n,o])=>va(f,n,o))&&simple(f.slice(0,4).join(' ')).includes(simple(q.trim()));
 const liste=formations.map((f,k)=>[...f,imgs[[0,1,2,3,3,4][k]]]).filter(f=>passe(f,choix));
 const reset=()=>{set({Tarif:'Tous',Mode:'Tous'});setQ('')};
 return <>
  <label className="relative mb-3 block max-w-md"><span className="sr-only">Rechercher une formation</span><Search className="absolute left-3 top-3.5 text-bleu" size={20} aria-hidden/><input type="search" value={q} onChange={e=>setQ(e.target.value)} placeholder="Python, réseau, Docker…" className="min-h-12 w-full rounded-full border-2 border-bleu/40 bg-white pl-11 pr-4 text-marine"/></label>
  <div className="mb-4 flex flex-col gap-3">{Object.entries(filtres).map(([nom,options])=><div key={nom} role="group" aria-label={nom} className="grid grid-cols-3 items-stretch gap-2 sm:flex sm:flex-wrap sm:items-center"><span className="col-span-3 sm:w-14 text-sm font-semibold text-marine">{nom}</span>{options.map(o=><button key={o} type="button" aria-pressed={choix[nom]===o} onClick={()=>set({...choix,[nom]:o})} className="verre min-h-11 rounded-full px-1 text-xs font-semibold leading-tight sm:px-4 sm:text-sm">{o} ({formations.filter(f=>passe(f,{...choix,[nom]:o})).length})</button>)}</div>)}</div>
  <p className="mb-4 text-sm text-marine" aria-live="polite">{liste.length} formation{liste.length>1?'s':''}</p>
  {liste.length===0&&<div className="rounded-2xl bg-gris p-6"><p className="mb-3 text-marine">Aucune formation ne correspond à ta recherche.</p><button type="button" className="btn plein" onClick={reset}>Voir toutes les formations</button></div>}
  <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"><AnimatePresence mode="popLayout">{liste.map(f=>{const [t,a,d,tags,prix,mode,img]=f;return <motion.article layout initial={{opacity:0,scale:.95}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:.95}} transition={{duration:.25}} key={t} onClick={()=>setTouche(t)} className={`${touche===t?'touchee ':''}flex flex-col overflow-hidden rounded-2xl bg-nuit text-white shadow-lg`}><img loading="lazy" src={img} alt="" className="h-40 w-full object-cover"/>
   <div className="flex flex-1 flex-col p-5"><p className="mb-3 flex flex-wrap gap-2 text-xs font-semibold"><span className={`rounded-full px-3 py-1 text-nuit ${prix==='Gratuit'?'bg-emerald-300':'bg-amber-300'}`}>{prix}</span><span className="rounded-full border border-cyan px-3 py-1">{mode}</span></p>
   <h3 className="text-lg font-bold">{t}</h3><p className="mt-2 font-semibold text-cyan">{a}</p><p className="my-3 flex-1 text-sm text-white/80">{d}</p><p className="mb-4 text-xs text-white/70">{tags}</p><button type="button" className="btn plein" onClick={()=>setInscrit(f)}>Rejoindre la formation</button><a className="btn contour mt-3" href={`#espace-${slugs[t]}`}>Espace d’apprentissage</a></div></motion.article>})}</AnimatePresence></div>
  {inscrit&&<Inscription formation={inscrit} fermer={()=>setInscrit(null)}/>}</>}
