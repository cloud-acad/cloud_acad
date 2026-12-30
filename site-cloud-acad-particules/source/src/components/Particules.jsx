import {useEffect,useState} from 'react';import Particles,{initParticlesEngine} from '@tsparticles/react';import {loadSlim} from '@tsparticles/slim';
export default function Particules({sombre}){const [pret,set]=useState(false);
 useEffect(()=>{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)initParticlesEngine(e=>loadSlim(e)).then(()=>set(true))},[]);
 if(!pret)return null;const c=sombre?'#35BFFF':'#FFFFFF';
 return <Particles key={c} id="particules" className="pointer-events-none absolute inset-0" options={{fullScreen:{enable:false},background:{color:'transparent'},fpsLimit:60,detectRetina:true,
  particles:{number:{value:70,density:{enable:true}},color:{value:c},links:{enable:true,color:c,distance:140,opacity:.35},move:{enable:true,speed:.8},size:{value:{min:1,max:3}},opacity:{value:.6}}}}/>}
