import {motion} from 'framer-motion';import {siWhatsapp} from 'simple-icons';import {wa} from '../data/content';
export const Apparait=({children,...p})=><motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} {...p}>{children}</motion.div>;
export const Wa=({children,msg,href,className='btn plein'})=><a className={className} href={href||wa(msg)} target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" className="shrink-0"><path d={siWhatsapp.path}/></svg>{children}</a>;
