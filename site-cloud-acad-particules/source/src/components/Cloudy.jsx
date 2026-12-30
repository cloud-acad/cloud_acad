import {motion} from 'framer-motion';
const images=import.meta.glob('../assets/cloudy-*.webp',{eager:true,import:'default'});
// pose : neutre, salut, pointe, reflexion, pouce, joie, travail, encourage, guide
// anim : flotte, saute, penche, respire
export default function Cloudy({pose='neutre',anim=pose==='salut'?'salue':'flotte',bulle,className='w-32',depuis=40}){
 return <motion.div className={`cloudy pointer-events-auto shrink-0 ${className}`} initial={{opacity:0,x:depuis,scale:.8}} whileInView={{opacity:1,x:0,scale:1}} viewport={{once:true}} transition={{type:'spring',stiffness:140,damping:14}}>
  {bulle&&typeof bulle!=='string'&&bulle}
  {typeof bulle==='string'&&<span className="bulle mb-2 block rounded-2xl bg-[#fff] px-3 py-2 text-center text-sm font-semibold text-[#061B55] shadow-lg">{bulle}</span>}
  <span className={`block ${anim}`}><img key={pose} src={images[`../assets/cloudy-${pose}.webp`]} alt="" className="pose mx-auto w-full"/></span><span aria-hidden className="ombre"/></motion.div>}
