import {useEffect,useState} from 'react';
export default function useSection(ids){const [actif,set]=useState(ids[0]);
 useEffect(()=>{const f=()=>{let c=ids[0];for(const id of ids){const e=document.getElementById(id);if(e&&e.getBoundingClientRect().top<innerHeight*.35)c=id}set(c)};f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[]);return actif}
