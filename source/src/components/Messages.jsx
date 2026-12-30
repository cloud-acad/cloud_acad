import {useSyncExternalStore} from 'react';
import {AnimatePresence,motion,useReducedMotion} from 'framer-motion';

const MESSAGES=[
 'Le numérique évolue ! Et toi, tu évolues avec lui ?',
 'Chaque expert a commencé quelque part. Pourquoi pas toi ?',
 'Un bug n’est pas un échec, c’est un défi de plus à relever !',
 'Chez Cloud_Acad, on ne se contente pas d’apprendre. On pratique, on partage et on progresse ensemble !',
 'APPRENDRE. PRATIQUER. EXCELLER. Alors, prêt à passer au niveau supérieur ?'];
const DUREE=20000;

// Un seul état et un seul minuteur, partagés par tous les Cloudy
let etat={i:0,masquee:false},minuteur=0;const abonnes=new Set(),pauses=new Set();
const maj=v=>{etat={...etat,...v};abonnes.forEach(f=>f())};
const arreter=()=>{clearTimeout(minuteur);minuteur=0};
function lancer(){arreter();if(!abonnes.size||pauses.size||etat.masquee)return;
 minuteur=setTimeout(()=>{maj({i:(etat.i+1)%MESSAGES.length});lancer()},DUREE)}
const abonner=f=>{abonnes.add(f);if(!minuteur)lancer();return()=>{abonnes.delete(f);if(!abonnes.size)arreter()}};
export const pause=(cle,active)=>{if(active===pauses.has(cle))return;active?pauses.add(cle):pauses.delete(cle);lancer()};
export const masquer=v=>{maj({masquee:v});pauses.clear();lancer()};
export const useMessages=()=>useSyncExternalStore(abonner,()=>etat);

// À étaler sur la zone de Cloudy : la rotation s'arrête tant qu'on interagit
export const suspendre=cle=>({
 onPointerEnter:()=>pause(cle,true),onPointerLeave:()=>pause(cle,false),
 onFocus:()=>pause(cle,true),onBlur:()=>pause(cle,false)});

export default function Bulle({visible=true,fleche='left-1/2 -translate-x-1/2',className=''}){
 const {i,masquee}=useMessages(),calme=useReducedMotion(),y=calme?0:8;
 return <AnimatePresence mode="wait">{visible&&!masquee&&
  <motion.button key={i} type="button" title="Masquer la bulle" aria-label={`${MESSAGES[i]} (toucher pour masquer)`} onClick={()=>masquer(true)}
   initial={{opacity:0,y}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-y}} transition={{duration:calme?0:.3}}
   className={`pointer-events-auto relative block rounded-2xl border border-[#cfe4ff] bg-[#f4f9ff] px-3 py-2 text-center text-sm font-semibold leading-snug text-[#061B55] shadow-lg ${className}`}>
   {MESSAGES[i]}
   <span aria-hidden className={`absolute -bottom-[6px] h-3 w-3 rotate-45 border-b border-r border-[#cfe4ff] bg-[#f4f9ff] ${fleche}`}/>
  </motion.button>}</AnimatePresence>}
