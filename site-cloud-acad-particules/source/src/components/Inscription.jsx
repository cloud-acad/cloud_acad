import {useEffect,useRef,useState} from 'react';import {X} from 'lucide-react';import {Wa} from './ui';
export default function Inscription({formation,fermer}){const ref=useRef(null),[nom,setNom]=useState(''),[t,,,,prix,mode]=formation;
 const choix=mode.includes('et/ou')?['En ligne','En présentiel','En ligne et en présentiel']:[mode],[m,setM]=useState(choix[0]);
 useEffect(()=>{ref.current.showModal()},[]);
 return <dialog ref={ref} onClose={fermer} onClick={e=>e.target===ref.current&&ref.current.close()} aria-labelledby="titre-insc" className="m-auto w-[min(92vw,28rem)] rounded-3xl bg-white p-0 text-marine backdrop:bg-nuit/70">
  <div className="p-6"><div className="flex items-start justify-between gap-3"><h3 id="titre-insc" className="text-xl font-bold">{t}</h3><button type="button" aria-label="Fermer" className="min-h-11 min-w-11" onClick={()=>ref.current.close()}><X className="mx-auto"/></button></div>
  <p className="mb-4 text-sm font-semibold text-bleu">{prix}</p>
  <label className="block text-sm font-semibold">Ton prénom (facultatif)<input value={nom} onChange={e=>setNom(e.target.value)} autoComplete="given-name" className="mt-1 min-h-12 w-full rounded-xl border-2 border-bleu/40 bg-transparent px-3 text-base"/></label>
  <fieldset className="my-4"><legend className="mb-2 text-sm font-semibold">Mode</legend>{choix.map(c=><label key={c} className="flex min-h-11 items-center gap-3"><input type="radio" name="mode" checked={m===c} onChange={()=>setM(c)} className="h-5 w-5"/>{c}</label>)}</fieldset>
  <Wa className="btn plein w-full" msg={`Bonjour${nom.trim()?`, je m’appelle ${nom.trim()}`:''}. Je souhaite rejoindre la formation ${t} (${m.toLowerCase()}).`}>Continuer sur WhatsApp</Wa></div></dialog>}
