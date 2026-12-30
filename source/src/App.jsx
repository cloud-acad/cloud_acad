import {useEffect,useState} from 'react';import {MotionConfig} from 'framer-motion';import {Navigation,Hero} from './sections/Haut';import Corps from './sections/Corps';import PageEspace from './components/PageEspace';import Apprentissage from './components/Apprentissage';import Compagnon from './components/Compagnon';import Footer from './sections/Footer';import {Wa} from './components/ui';
const initial=()=>{let t;try{t=localStorage.getItem('theme')}catch{}t=t||document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches};
export default function App(){const [sombre,set]=useState(initial);
 const [bas,setBas]=useState(false);
 useEffect(()=>{const f=()=>setBas(scrollY>innerHeight*.6);addEventListener('scroll',f);return()=>removeEventListener('scroll',f)},[]);
 useEffect(()=>{document.documentElement.classList.toggle('dark',sombre)},[sombre]);
 const [route,setRoute]=useState(location.hash);
 useEffect(()=>{const f=()=>setRoute(location.hash);addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);
 const id=route.startsWith('#espace-')?route.slice(8):null;
 useEffect(()=>{requestAnimationFrame(()=>{const e=!id&&document.getElementById(route.slice(1));e?e.scrollIntoView({behavior:'instant'}):scrollTo({top:0,behavior:'instant'})})},[route]);
 const basculer=()=>{try{localStorage.setItem('theme',sombre?'light':'dark')}catch{}set(!sombre)};
 return <MotionConfig reducedMotion="user"><Navigation sombre={sombre} basculer={basculer}/><div><main>{route==='#apprentissage'?<Apprentissage sombre={sombre}/>:id?<PageEspace key={id} id={id} sombre={sombre}/>:<><Hero sombre={sombre}/><Corps/></>}</main><Footer/></div><Compagnon/>
 {bas&&!id&&<div className="fixed bottom-4 right-4 z-30"><Wa className="btn bg-[#128C4B]/90 text-white"><span className="sr-only sm:not-sr-only">WhatsApp</span></Wa></div>}</MotionConfig>}
