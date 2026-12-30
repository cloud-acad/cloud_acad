import {useEffect,useRef,useState} from 'react';
import {motion,useMotionValue} from 'framer-motion';
const depart=()=>{try{return JSON.parse(localStorage.getItem('cloudy-place'))||{}}catch{return {}}};
import Bulle,{masquer,pause,suspendre,useMessages} from './Messages';
import image from '../assets/cloudy-neutre.webp';

export default function Compagnon(){
 const [visible,setVisible]=useState(false),[defile,setDefile]=useState(false),[parle,setParle]=useState(false);
 const [initiale]=useState(depart),x=useMotionValue(initiale.x||0),y=useMotionValue(initiale.y||0);
 const ecran=useRef(null),glisse=useRef(false),[cote,setCote]=useState({droite:false,haut:false});
 // Ramène Cloudy dans l'écran et oriente sa bulle du côté où il y a de la place
 const placer=()=>{const e=zone.current;if(!e)return;const r=e.getBoundingClientRect();
  x.set(x.get()+Math.max(0,8-r.left)-Math.max(0,r.right-innerWidth+8));y.set(y.get()+Math.max(0,8-r.top)-Math.max(0,r.bottom-innerHeight+8));
  const n=e.getBoundingClientRect();setCote({droite:n.left+n.width/2>innerWidth/2,haut:n.top<260});
  try{localStorage.setItem('cloudy-place',JSON.stringify({x:x.get(),y:y.get()}))}catch{}};
 useEffect(()=>{if(!visible)return;placer();addEventListener('resize',placer);return()=>removeEventListener('resize',placer)},[visible]);
 const {i}=useMessages(),minuteur=useRef(0),arret=useRef(0),zone=useRef(null);
 // Sur le petit Cloudy, la bulle reste 7 s puis s'efface pour libérer l'écran
 const montrer=()=>{clearTimeout(minuteur.current);setParle(true);const finir=()=>{if(zone.current?.matches(':hover')){minuteur.current=setTimeout(finir,3000);return}setParle(false);pause('compagnon',false)};minuteur.current=setTimeout(finir,7000)};

 useEffect(()=>{if(visible)montrer();return()=>clearTimeout(minuteur.current)},[i,visible]);
 // La rotation commence au premier message, quand ce Cloudy apparaît
 useEffect(()=>{pause('cache',!visible);if(!visible)pause('compagnon',false)},[visible]);
 useEffect(()=>{
  // Pas de Cloudy flottant pendant les leçons
  const voir=()=>setVisible(!location.hash.startsWith('#espace-')&&(scrollY>innerHeight*.6||location.hash==='#apprentissage'));
  const bouger=()=>{voir();setDefile(true);clearTimeout(arret.current);arret.current=setTimeout(()=>setDefile(false),600)};
  voir();addEventListener('scroll',bouger,{passive:true});addEventListener('hashchange',voir);
  return()=>{clearTimeout(arret.current);removeEventListener('scroll',bouger);removeEventListener('hashchange',voir);pause('compagnon',false)};
 },[]);

 if(!visible)return null;
 // Pendant le défilement, Cloudy devient transparent pour ne pas gêner la lecture
 return <>
 <div ref={ecran} aria-hidden className="pointer-events-none fixed inset-2"/>
 <motion.div ref={zone} {...suspendre('compagnon')} style={{x,y}} drag dragConstraints={ecran} dragElastic={0} dragMomentum={false}
  onDragStart={()=>{glisse.current=true;setParle(false)}} onDragEnd={()=>{placer();pause('compagnon',false);setTimeout(()=>{glisse.current=false},50)}}
  className={`pointer-events-none fixed bottom-3 left-2 z-30 w-14 transition-opacity motion-reduce:transition-none md:w-20 lg:w-24 ${defile?'opacity-30':''}`}>
  <div className={`absolute w-52 sm:w-60 ${cote.haut?'top-full mt-2':'bottom-full mb-2'} ${cote.droite?'right-0':'left-0'}`}><Bulle visible={parle&&!defile} fleche={cote.droite?'right-5 lg:right-9':'left-5 lg:left-9'}/></div>
  <button type="button" aria-label="Cloudy : toucher pour son message, faire glisser pour le déplacer" onClick={()=>{if(glisse.current)return;masquer(false);montrer()}} className="pointer-events-auto block w-full cursor-grab touch-none select-none active:cursor-grabbing">
   <span className="flotte block"><img src={image} alt="" draggable={false} className="w-full"/></span></button>
 </motion.div></>}
