import Cloudy from './Cloudy';
import {useEffect,useRef,useState} from 'react';
import {ArrowLeft,ArrowRight,Check,ExternalLink,List} from 'lucide-react';
import {chapitres,quiz} from '../data/reseau';
import {ressources} from '../data/espaces';

const lire=(cle,vide)=>{try{return JSON.parse(localStorage.getItem(cle))||vide}catch{return vide}};
const garder=(cle,v)=>{try{localStorage.setItem(cle,JSON.stringify(v))}catch{}};

// Les leçons d'un espace : chapitres rédigés pour le CCNA, ressources guidées pour les autres
export const leconsDe=id=>id==='ccna'
 ?[...chapitres.map(([titre,textes,code],k)=>({cle:k,titre,textes,code})),{cle:'quiz',titre:'Teste-toi',estQuiz:true}]
 :(ressources[id]||[]).map(([titre,texte,url,langue])=>({cle:url,titre,textes:[texte],url,langue}));

// Leçon à reprendre : la dernière ouverte si elle n'est pas finie, sinon la première à faire
export const indexReprise=(id,lecons,finie)=>{const k=lecons.findIndex(x=>x.cle===lire('position',{})[id]);
 return k>=0&&!finie(lecons[k])?k:Math.max(0,lecons.findIndex(x=>!finie(x)))};

export default function Lecteur({id}){
 const lecons=leconsDe(id),ccna=id==='ccna';
 useEffect(()=>garder('dernier',id),[id]);
 const [cours,setCours]=useState(()=>lire('cours-reseau',{lu:{},r:{}}));
 const [etapes,setEtapes]=useState(()=>lire('etapes',{}));
 useEffect(()=>{if(ccna)garder('cours-reseau',cours)},[cours]);
 useEffect(()=>{if(!ccna)garder('etapes',etapes)},[etapes]);
 const repondu=Object.keys(cours.r).length===quiz.length;
 const finie=l=>l.estQuiz?repondu:!!(ccna?cours.lu[l.cle]:etapes[l.cle]);
 const marquer=(l,v)=>ccna?setCours({...cours,lu:{...cours.lu,[l.cle]:v}}):setEtapes({...etapes,[l.cle]:v});
 const [i,setI]=useState(()=>indexReprise(id,lecons,finie));
 useEffect(()=>garder('position',{...lire('position',{}),[id]:lecons[i].cle}),[i]);
 const zone=useRef(null),texte=useRef(null),[enVue,setEnVue]=useState(true);
 // La barre du bas ne reste affichée que tant que le cours est à l'écran
 useEffect(()=>{const o=new IntersectionObserver(([e])=>setEnVue(e.isIntersecting),{rootMargin:'0px 0px -35% 0px'});o.observe(zone.current);return()=>o.disconnect()},[]);
 const [ouvert,setOuvert]=useState(false),haut=useRef(null);
 const [bravo,setBravo]=useState(-1);// leçon où afficher la félicitation
 const l=lecons[i],n=lecons.filter(finie).length,pct=Math.round(n/lecons.length*100);
 const aller=k=>{setI(k);setOuvert(false);requestAnimationFrame(()=>(matchMedia('(min-width:64rem)').matches?haut:texte).current?.scrollIntoView({block:'start'}))};
 useEffect(()=>{if(!ouvert)return;const k=e=>e.key==='Escape'&&setOuvert(false);addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[ouvert]);
 const score=quiz.filter((q,k)=>cours.r[k]===q[2]).length;
 const dernier=i===lecons.length-1;
 const terminer=()=>{setBravo(dernier?i:i+1);marquer(l,true);if(!dernier)aller(i+1)};
 const erreur=quiz.findIndex((q,k)=>k in cours.r&&cours.r[k]!==q[2]);

 return <section ref={zone} className="bg-gris"><div ref={haut} className="wrap scroll-mt-20">
  <h2 className="titre mb-3 text-marine">Ton parcours</h2>
  <div className="mb-2 h-2 overflow-hidden rounded-full bg-bleu/20" role="progressbar" aria-label="Progression" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}><div className="h-full rounded-full bg-elec transition-[width] duration-500" style={{width:pct+'%'}}/></div>
  <p className="mb-6 text-sm text-marine" aria-live="polite">{n===lecons.length?'Parcours terminé, bravo !':`${n} sur ${lecons.length} terminée${n>1?'s':''}`}</p>

  <div className="grid items-start gap-5 lg:grid-cols-[15rem_minmax(0,1fr)]">
   {ouvert&&<button type="button" className="fixed inset-0 z-40 bg-nuit/60 lg:hidden" aria-label="Fermer le sommaire" onClick={()=>setOuvert(false)}/>}
   <nav id="sommaire" aria-label="Sommaire" className={`${ouvert?'fixed inset-x-0 bottom-0 z-50 max-h-[70dvh] overflow-y-auto rounded-t-2xl pb-6':'hidden'} bg-white p-3 text-marine shadow lg:sticky lg:inset-auto lg:top-24 lg:z-auto lg:block lg:max-h-none lg:rounded-2xl lg:pb-3`}>
    <div className="mb-1 flex items-center justify-between lg:hidden"><p className="px-2 font-bold">Sommaire</p><button type="button" className="min-h-11 px-3 text-sm font-semibold underline" onClick={()=>setOuvert(false)}>Fermer</button></div>
    <ol>{lecons.map((x,k)=><li key={x.cle} className="relative">
     {k<lecons.length-1&&<span aria-hidden className={`absolute left-[1.3rem] top-9 -bottom-2 w-0.5 ${finie(x)?'bg-emerald-500':'bg-bleu/20'}`}/>}
     <button type="button" onClick={()=>aller(k)} aria-current={k===i?'step':undefined} className={`flex min-h-12 w-full items-center gap-3 rounded-xl px-2 py-2 text-left text-sm ${k===i?'bg-elec/15 font-bold':'hover:bg-elec/10'}`}>
      <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 text-xs font-bold ${finie(x)?'border-emerald-500 bg-emerald-500 text-[#fff]':'border-bleu/50'}`}>{finie(x)?<><Check size={14} strokeWidth={3}/><span className="sr-only">Terminée</span></>:k+1}</span>{x.titre}</button></li>)}</ol>
   </nav>

   <article ref={texte} className="min-w-0 scroll-mt-20 rounded-2xl bg-white p-5 text-marine shadow sm:p-7">
    {bravo===i&&<div role="status" className="mb-4 flex items-center gap-3 rounded-xl bg-elec/10 p-2"><Cloudy key={bravo} pose={n===lecons.length?'joie':'pouce'} anim="saute" depuis={0} className="w-14"/><p className="font-bold">{n===lecons.length?'Parcours terminé, bravo !':'Leçon terminée !'}</p></div>}
    <p className="text-sm font-semibold text-bleu">{ccna?'Configurer un commutateur':`Ressource en ${l.langue?.toLowerCase()}`}</p>
    <h3 className="mb-4 text-2xl">{l.titre}</h3>
    {l.textes?.map(p=><p key={p} className="mb-3">{p}</p>)}
    {l.code&&<pre className="mt-4 overflow-x-auto rounded-xl bg-nuit p-4 text-sm text-[#fff]"><code>{l.code}</code></pre>}
    {l.url&&<a href={l.url} target="_blank" rel="noreferrer" className="btn contour mt-2">Ouvrir la ressource<ExternalLink size={18} aria-hidden/></a>}
    {l.estQuiz&&<>{quiz.map(([q,o,bon],k)=><fieldset key={q} className="mb-5"><legend className="mb-2 font-semibold">{q}</legend><div className="flex flex-col gap-2">{o.map((t,j)=><button key={t} type="button" disabled={k in cours.r} aria-pressed={cours.r[k]===j} onClick={()=>setCours({...cours,r:{...cours.r,[k]:j}})} className={`min-h-11 rounded-xl border-2 px-3 py-2 text-left ${k in cours.r&&j===bon?'border-emerald-500 bg-emerald-500/20':cours.r[k]===j?'border-red-500 bg-red-500/20':'border-bleu/30'}`}>{t}{k in cours.r&&j===bon?' ✓':cours.r[k]===j?' ✗':''}</button>)}</div>{k===erreur&&!repondu&&<div role="status" className="mt-2 flex items-center gap-3"><Cloudy pose="encourage" anim="respire" depuis={0} className="w-12"/><p className="text-sm">Presque ! La bonne réponse est en vert.</p></div>}</fieldset>)}
     <div aria-live="polite">{repondu&&<><Cloudy pose={score===quiz.length?'joie':score>=3?'pouce':'encourage'} anim="saute" bulle={score===quiz.length?'Sans faute, bravo !':score>=3?'Bien joué !':'Tu vas y arriver !'} className="mx-auto mb-3 w-36"/><p className="mb-3 font-bold">Score : {score} / {quiz.length}</p><button type="button" className="btn contour" onClick={()=>setCours({...cours,r:{}})}>Recommencer</button></>}</div></>}

    <div className="mt-8 hidden flex-wrap items-center justify-between gap-3 border-t border-bleu/20 pt-5 lg:flex">
     {i>0?<button type="button" className="btn contour" onClick={()=>aller(i-1)}><ArrowLeft size={18}/>Précédente</button>:<span/>}
     {!l.estQuiz&&!finie(l)?<button type="button" className="btn plein" onClick={terminer}><Check size={18}/>{dernier?'Terminer':'Terminer et continuer'}</button>
      :!dernier&&<button type="button" className="btn plein" onClick={()=>aller(i+1)}>Suivante<ArrowRight size={18}/></button>}
    </div>
    {!l.estQuiz&&finie(l)&&<button type="button" className="mt-2 min-h-11 text-sm font-semibold underline" onClick={()=>marquer(l,false)}>Marquer comme non terminée</button>}
   </article>
  </div>
 </div>
 {enVue&&!ouvert&&<div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-[auto_auto_minmax(0,1fr)] items-center gap-2 border-t border-bleu/20 bg-white px-3 pt-2 text-marine shadow-[0_-4px_16px_rgb(3_20_59/.15)] lg:hidden" style={{paddingBottom:'max(.5rem,env(safe-area-inset-bottom,0px))'}}>
  <button type="button" className="btn contour px-3! text-sm disabled:opacity-40" disabled={i===0} onClick={()=>aller(i-1)}><ArrowLeft size={18} aria-hidden/><span className="max-[22rem]:sr-only">Précédent</span></button>
  <button type="button" className="flex min-h-12 flex-col items-center justify-center px-1 text-xs font-bold" aria-expanded={ouvert} aria-controls="sommaire" aria-label={`Sommaire, leçon ${i+1} sur ${lecons.length}`} onClick={()=>setOuvert(true)}><List size={20} aria-hidden/>{i+1}/{lecons.length}</button>
  {!l.estQuiz&&!finie(l)?<button type="button" className="btn plein px-3! text-sm leading-tight" onClick={terminer}>{dernier?'Terminer':'Terminer et continuer'}</button>
   :!dernier?<button type="button" className="btn plein px-3! text-sm" onClick={()=>aller(i+1)}>Suivant<ArrowRight size={18} aria-hidden/></button>
   :finie(l)?<a href="#apprentissage" className="btn plein px-3! text-sm">Mes cours</a>
   :<button type="button" className="btn plein px-3! text-sm opacity-50" disabled>Réponds au quiz</button>}
 </div>}
 </section>}
