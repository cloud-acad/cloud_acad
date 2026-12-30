import {useEffect,useRef} from 'react';
// Anime une icône à son apparition, puis au survol, au clavier ou au toucher de son bouton
export default function Anim({Icone,size=20,className=''}){
 const ref=useRef(null),boite=useRef(null);
 useEffect(()=>{
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const cible=boite.current.closest('a,button')||boite.current;let fin;
  const jouer=()=>{clearTimeout(fin);ref.current?.startAnimation();fin=setTimeout(()=>ref.current?.stopAnimation(),900)};
  const debut=setTimeout(jouer,500);
  const ev=['pointerenter','pointerdown','focus'];ev.forEach(e=>cible.addEventListener(e,jouer));
  return()=>{clearTimeout(debut);clearTimeout(fin);ev.forEach(e=>cible.removeEventListener(e,jouer))};
 },[Icone]);
 return <span ref={boite} aria-hidden className={`inline-flex shrink-0 ${className}`}><Icone ref={ref} size={size}/></span>}
