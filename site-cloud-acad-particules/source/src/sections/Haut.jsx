import Cloudy from '../components/Cloudy';
import {useEffect,useState} from 'react';import useSection from '../hooks/useSection';import {Menu,X,Info,Trophy,Star,BookOpen} from 'lucide-react';
import logo from '../assets/logo.webp';import logoClair from '../assets/logo-clair.webp';import {nav,CHAINE} from '../data/content';import {Wa} from '../components/ui';import Particules from '../components/Particules';
import Anim from '../components/icones/Anim';
import {HomeIcon} from '../components/icones/home';import {GraduationCapIcon} from '../components/icones/graduation-cap';import {CircleHelpIcon} from '../components/icones/circle-help';import {SunIcon} from '../components/icones/sun';import {MoonIcon} from '../components/icones/moon';
const animees={accueil:HomeIcon,formations:GraduationCapIcon,faq:CircleHelpIcon};
const courts={programmes:'Programmes',realisations:'Réalisations'};
export function Navigation({sombre,basculer}){const [o,setO]=useState(false),I=[null,Info,null,BookOpen,Trophy,Star,null],vu=useSection(nav.map(n=>n[0])),actif=/^#(apprentissage|espace-)/.test(location.hash)?'apprentissage':vu;
 useEffect(()=>{if(!o)return;const k=e=>e.key==='Escape'&&setO(false);document.body.style.overflow='hidden';addEventListener('keydown',k);return()=>{document.body.style.overflow='';removeEventListener('keydown',k)}},[o]);
 useEffect(()=>{const m=matchMedia('(min-width:64rem)'),f=()=>m.matches&&setO(false);m.addEventListener('change',f);return()=>m.removeEventListener('change',f)},[]);
 const theme=<button onClick={basculer} className="verre flex min-h-11 items-center justify-center gap-3 rounded-full px-3 text-sm font-semibold" aria-pressed={sombre}><Anim Icone={sombre?SunIcon:MoonIcon}/>{sombre?'Mode clair':'Mode sombre'}</button>;
 return <>
  <header className="barre fixed inset-x-0 top-0 z-40 bg-white pb-2 shadow">
   <div className="mx-auto flex max-w-[80rem] items-center gap-2 px-2 lg:px-4">
    <button className="p-3 text-elec lg:hidden" onClick={()=>setO(true)} aria-label="Ouvrir le menu" aria-expanded={o} aria-controls="menu-mobile"><Menu/></button>
    <a href="#accueil" className="shrink-0"><img src={sombre?logo:logoClair} alt="Cloud_Acad" className="h-12 lg:h-14"/></a>
    <nav aria-label="Navigation principale" className="ml-auto hidden items-center gap-1 lg:flex">
     {nav.map(([id,t])=><a key={id} href={'#'+id} title={t} aria-current={actif===id?'location':undefined} className={`flex min-h-11 items-center whitespace-nowrap rounded-full px-2.5 text-sm font-semibold text-marine transition-colors hover:bg-elec/10 xl:px-3 ${actif===id?'bg-elec/15 ring-1 ring-elec/40':''}`}>{animees[id]&&<Anim Icone={animees[id]} size={18} className="mr-1.5 hidden! text-elec xl:inline-flex!"/>}{courts[id]||t}</a>)}
    </nav>
    <div className="hidden items-center gap-2 lg:ml-2 lg:flex">
     <button onClick={basculer} className="verre grid h-11 w-11 place-items-center rounded-full" aria-label="Mode sombre" aria-pressed={sombre}><Anim Icone={sombre?SunIcon:MoonIcon}/></button>
     <Wa href={CHAINE} className="btn plein whitespace-nowrap px-4! text-sm">Rejoindre</Wa>
    </div>
   </div>
  </header>
  {o&&<button className="fixed inset-0 z-40 bg-nuit/60 lg:hidden" onClick={()=>setO(false)} aria-label="Fermer le menu"/>}
  <aside id="menu-mobile" className={`barre fixed inset-y-0 left-0 z-50 flex w-64 flex-col gap-1 overflow-y-auto bg-white p-4 shadow-xl transition-[translate,visibility] lg:hidden ${o?'visible translate-x-0':'invisible -translate-x-full'}`}>
   <div className="mb-4 flex items-center justify-between">
    <button className="p-3 text-elec" onClick={()=>setO(false)} aria-label="Fermer le menu"><X/></button>
    <a href="#accueil" onClick={()=>setO(false)} className="p-2"><img src={sombre?logo:logoClair} alt="Cloud_Acad" className="h-16"/></a></div>
   {nav.map(([id,t],k)=>{const C=I[k];return <a key={id} href={'#'+id} onClick={()=>setO(false)} aria-current={actif===id?'location':undefined} className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold text-marine transition-colors hover:bg-elec/10 ${actif===id?'bg-elec/15 ring-1 ring-elec/40':''}`}>{animees[id]?<Anim Icone={animees[id]} className="text-elec"/>:<C size={20} className="text-elec"/>}{t}</a>})}
   <div className="mt-auto flex flex-col gap-2 pt-4">{theme}<Wa href={CHAINE} className="btn plein whitespace-nowrap px-3! text-sm">Rejoindre la communauté</Wa></div></aside></>}
export function Hero({sombre}){
 return <section id="accueil" className="hero relative bg-gradient-to-br from-white via-gris to-[#cfe4ff] pt-24"><Particules sombre={sombre}/>
  <div className="relative z-10 mx-auto mb-2 flex w-64 flex-col items-center xl:absolute xl:right-4 xl:top-28 xl:w-56">
   <p className="relative mb-3 rounded-2xl border border-[#cfe4ff] bg-[#f4f9ff] px-4 py-2 text-center text-sm font-semibold text-[#061B55] shadow-lg">Salut ! Moi c’est Cloudy !<span aria-hidden className="absolute -bottom-[6px] left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-[#cfe4ff] bg-[#f4f9ff]"/></p>
   <Cloudy pose="salut" className="w-32 xl:w-40"/></div>
  <div className="wrap relative max-w-3xl! pb-16 text-center"><div>
   
   <h1 className="text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-tight text-marine">Le numérique évolue. <span className="text-elec">À toi de prendre de l’avance.</span></h1>
   <p className="my-4 text-lg font-semibold text-marine">Ne te contente pas d’apprendre la technologie. Maîtrise-la. Expérimente. Innove.</p>
   <p className="mb-6 text-marine/80">Cloud_Acad est une académie étudiante basée à l’IAI Libreville, dédiée au Cloud Computing, aux réseaux informatiques et au DevOps.</p>
   <div className="flex flex-col gap-3 sm:flex-row sm:justify-center"><a href="#apprentissage" className="btn plein">Apprendre</a></div><p className="mt-6 font-titre text-lg font-bold italic text-elec">APPRENDRE. PRATIQUER. EXCELLER.</p></div>
   </div>
  </section>}
