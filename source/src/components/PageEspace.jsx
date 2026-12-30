import Particules from './Particules';
import {ArrowLeft} from 'lucide-react';
import {formations} from '../data/content';import {slugs} from '../data/espaces';import {cours} from '../data/cours';
import Lecteur,{leconsDe} from './Lecteur';import {Wa} from './ui';
export default function PageEspace({id,sombre}){
 const f=formations.find(x=>slugs[x[0]]===id);
 if(!f)return <div className="wrap py-24"><p className="mb-4">Cet espace n’existe pas.</p><a className="btn plein" href="#formations">Voir les formations</a></div>;
 const [titre,accroche,desc,tags,prix,mode]=f,c=cours.find(x=>x.id===id);
 return <>
  <div className="hero relative overflow-hidden px-0 pb-10 pt-24"><Particules sombre={sombre}/><div className="wrap relative z-10">
   <a href="#apprentissage" className="mb-5 inline-flex min-h-11 items-center gap-2 font-semibold text-[#fff]"><ArrowLeft size={20}/>Mon apprentissage</a>
   <h1 className="text-[#fff]">Espace <span className="text-elec">{titre}</span></h1><p className="mt-3 font-semibold">{accroche}</p><p className="mt-2 max-w-2xl">{desc}</p><p className="mt-3 text-sm">{prix} · {mode} · {tags}</p></div></div>
  {leconsDe(id).length>0&&<Lecteur id={id}/>}
  {c&&<section><div className="wrap">
   <h2 className="titre mb-2 text-marine">La formation</h2><p className="mb-3 font-bold text-bleu">{c.prix}</p>
   <ul className="mb-5 list-disc pl-5 text-marine">{c.infos.map(t=><li key={t}>{t}</li>)}</ul>
   <h3 className="mb-2 text-lg text-marine">Au programme</h3><ol className="list-decimal pl-5 text-marine">{c.programme.map(t=><li key={t}>{t}</li>)}</ol>{c.plus&&<p className="mt-2 font-semibold text-marine">{c.plus}</p>}</div></section>}
  <section><div className="wrap text-center"><p className="mb-4 font-semibold text-marine">Besoin d’un accompagnement pour aller plus loin ?</p><Wa msg={`Bonjour, je souhaite rejoindre la formation ${titre}.`}>Rejoindre la formation</Wa></div></section></>}
