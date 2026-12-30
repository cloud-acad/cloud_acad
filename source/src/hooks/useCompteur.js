import {useEffect,useRef,useState} from 'react';import {animate,useInView} from 'framer-motion';
export default function useCompteur(fin){const ref=useRef(null),vu=useInView(ref,{once:true}),[n,set]=useState(0);
 useEffect(()=>{if(vu&&fin!=null){const a=animate(0,fin,{duration:1.5,onUpdate:v=>set(Math.round(v))});return a.stop}},[vu,fin]);return [ref,n];}
