import {motion} from 'framer-motion';
export default function Souligne({children,delai=0}){const plein={backgroundSize:'100% .06em'};
 return <motion.span initial={{backgroundSize:'0% .06em'}} whileInView={plein} viewport={{once:true,amount:1}} transition={{duration:.7,delay:delai}}
  whileHover={{color:'#35BFFF'}} whileTap={{color:'#35BFFF'}} className="bg-gradient-to-r from-elec to-cyan bg-left-bottom bg-no-repeat pb-[.06em] box-decoration-clone">{children}</motion.span>}
