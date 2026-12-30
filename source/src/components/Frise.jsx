import {useRef,useState} from 'react';
import {motion,useScroll,useSpring,useTransform,useMotionValueEvent,useReducedMotion} from 'framer-motion';

function Etape({quand,titre,texte,calme}){const [vu,setVu]=useState(false);const on=vu||calme;
 return <motion.li className="relative mb-7 pl-6" onViewportEnter={()=>setVu(true)} viewport={{once:true,margin:'0px 0px -35% 0px'}}>
  <motion.span aria-hidden className="absolute -left-[5px] top-1.5 h-3 w-3 rounded-full border-2 border-elec" initial={false}
   animate={on?{scale:[1,1.2,1],backgroundColor:'#087BFF'}:{scale:1,backgroundColor:'#ffffff'}} transition={{duration:.6}}/>
  <motion.div initial={false} animate={on?{x:0,opacity:1}:{x:4,opacity:.7}} transition={{duration:.6,ease:[.2,0,0,1]}}>
   <p className="text-sm font-semibold text-bleu">{quand}</p><h3 className="font-bold text-marine">{titre}</h3><p className="text-marine/80">{texte}</p></motion.div></motion.li>}

export default function Frise({etapes}){const ref=useRef(null),calme=useReducedMotion();
 const {scrollYProgress}=useScroll({target:ref,offset:['start 65%','end 65%']});
 const p=useSpring(scrollYProgress,{stiffness:120,damping:28});
 const haut=useTransform(p,v=>`${Math.min(1,Math.max(0,v))*100}%`);
 return <div ref={ref} className="relative mb-6">
  <span aria-hidden className="absolute inset-y-0 left-0 w-0.5 bg-elec/20"/>
  <motion.span aria-hidden style={{scaleY:calme?1:p}} className="absolute inset-y-0 left-0 w-0.5 origin-top bg-gradient-to-b from-elec to-cyan"/>
  {!calme&&<motion.span aria-hidden style={{top:haut}} className="absolute -left-[3px] z-10 -mt-1 h-2 w-2 rounded-full bg-cyan shadow-[0_0_5px_1px_rgb(53_191_255/.35)]"/>}
  <ol>{etapes.map(([q,t,d])=><Etape key={t} quand={q} titre={t} texte={d} calme={calme}/>)}</ol></div>}
