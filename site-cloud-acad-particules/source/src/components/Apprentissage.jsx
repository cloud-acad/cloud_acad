import Particules from './Particules';
import Anim from './icones/Anim';import {ArrowRightIcon} from './icones/arrow-right';
import Cloudy from './Cloudy';
import {useState} from 'react';
import {Award,BookOpen,Search} from 'lucide-react';
import {formations} from '../data/content';
import {slugs} from '../data/espaces';
import {leconsDe,indexReprise} from './Lecteur';

const lire=(cle,vide)=>{try{return JSON.parse(localStorage.getItem(cle))||vide}catch{return vide}};
// Ordre conseillé : à valider par l'équipe
const parcours=[['Infrastructure et réseaux',['support','ccna']],['Cloud et DevOps',['linux','python','cloud','devops']]];

export default function Apprentissage({sombre}){
 const [q,setQ]=useState(''),[filtre,setFiltre]=useState('Tous');
 const cisco=lire('cours-reseau',{lu:{},r:{}}),etapes=lire('etapes',{});
 const liste=formations.map(([titre,accroche,,tags,prix])=>{
  const id=slugs[titre],lecons=leconsDe(id);
  const finie=l=>l.estQuiz?Object.keys(cisco.r).length===5:!!(id==='ccna'?cisco.lu[l.cle]:etapes[l.cle]);
  const n=lecons.filter(finie).length;
  const suite=lecons[indexReprise(id,lecons,finie)];
  return {id,titre,accroche,tags,prix,suite,n,total:lecons.length,pct:lecons.length?Math.round(n/lecons.length*100):0}});
 const par=id=>liste.find(c=>c.id===id);
 const vu=par(lire('dernier',''));
 const reprise=vu?.total&&vu.pct<100?vu:liste.find(c=>c.n>0&&c.pct<100);
 const badges=liste.filter(c=>c.pct===100);
 const visibles=liste.filter(c=>(filtre==='Tous'||(filtre==='En cours'?c.n>0&&c.pct<100:filtre==='Terminés'?c.pct===100:c.prix===filtre))&&(c.titre+' '+c.tags).toLowerCase().includes(q.trim().toLowerCase()));
 const Barre=({c})=><div className="h-2 overflow-hidden rounded-full bg-bleu/20" role="progressbar" aria-label={`Progression ${c.titre}`} aria-valuenow={c.pct} aria-valuemin={0} aria-valuemax={100}><div className="h-full bg-elec" style={{width:c.pct+'%'}}/></div>;

 return <div id="apprentissage">
  <div className="hero relative overflow-hidden pb-10 pt-24"><Particules sombre={sombre}/><div className="wrap relative z-10 flex flex-col items-center gap-6 md:flex-row md:justify-between"><div><h1>Mon apprentissage</h1><p className="mt-3 max-w-2xl">Choisis un parcours, avance leçon par leçon et reprends là où tu t’es arrêté.</p>{reprise&&<p className="mt-4 text-sm">Cours en cours : {reprise.titre}</p>}
   <a className="btn plein mt-5 py-2 text-left" href={'#espace-'+(reprise?.id||'ccna')}>{reprise?`Reprendre : ${reprise.suite.titre}`:'Commencer avec le cours réseau'}<Anim Icone={ArrowRightIcon} size={18}/></a></div><Cloudy pose="travail" anim="respire" className="w-40 md:w-52"/></div></div>
  <section className="bg-gris"><div className="wrap"><h2 className="titre mb-5 text-marine">Parcours</h2>
   <div className="grid gap-4 md:grid-cols-2">{parcours.map(([nom,ids])=><div key={nom} className="carte rounded-2xl bg-white p-5 text-marine shadow"><h3 className="mb-3 text-lg">{nom}</h3>
    <ol>{ids.map((id,k)=>{const c=par(id);return <li key={id}><a href={'#espace-'+id} className="flex min-h-11 items-center gap-3 rounded-xl px-2 hover:bg-elec/10"><span className="grid h-7 w-7 place-items-center rounded-full border-2 border-bleu/50 text-xs font-bold">{k+1}</span><span className="flex-1">{c.titre}</span><span className="text-sm">{c.total?c.pct+' %':'Bientôt'}</span></a></li>})}</ol></div>)}</div></div></section>
  <section><div className="wrap"><h2 className="titre mb-5 text-marine">Catalogue</h2>
   <label className="relative mb-3 block max-w-md"><span className="sr-only">Rechercher un cours</span><Search className="absolute left-3 top-3.5 text-bleu" size={20} aria-hidden/><input type="search" value={q} onChange={e=>setQ(e.target.value)} placeholder="Rechercher un cours" className="min-h-12 w-full rounded-full border-2 border-bleu/40 bg-white pl-11 pr-4 text-marine"/></label>
   <div role="group" aria-label="Filtrer" className="mb-5 grid grid-cols-3 gap-2 sm:flex sm:flex-wrap">{['Tous','Gratuit','Payant','En cours','Terminés'].map(f=><button key={f} type="button" aria-pressed={filtre===f} onClick={()=>setFiltre(f)} className="verre min-h-11 rounded-full px-2 text-sm font-semibold sm:px-4">{f}</button>)}</div>
   {!visibles.length&&<div className="flex items-center gap-4"><Cloudy pose="encourage" className="w-24"/><p className="text-marine">Aucun cours pour ce filtre. Essaie « Tous ».</p></div>}
   <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{visibles.map(c=><a key={c.id} href={'#espace-'+c.id} className="carte flex flex-col gap-3 rounded-2xl bg-white p-5 text-marine shadow">
    <p className="flex items-center justify-between text-sm font-semibold text-bleu"><BookOpen size={22} aria-hidden/>{c.prix}</p><h3 className="text-lg">{c.titre}</h3><p className="flex-1 text-sm">{c.accroche}</p>
    <p className="text-sm">{c.total?`${c.n} sur ${c.total} leçon${c.total>1?'s':''} terminée${c.n>1?'s':''}`:'Leçons à venir'}</p><Barre c={c}/></a>)}</div></div></section>
  <section className="bg-gris"><div className="wrap"><h2 className="titre mb-3 text-marine">Mes badges</h2>
   {badges.length?<ul className="flex flex-wrap gap-3">{badges.map(c=><li key={c.id} className="carte flex items-center gap-2 rounded-full bg-white px-4 py-3 font-semibold text-marine shadow"><Award className="text-elec"/>{c.titre}</li>)}</ul>:<div className="flex items-center gap-4"><Cloudy pose="pouce" className="w-24"/><p className="text-marine">Termine toutes les leçons d’un cours pour obtenir ton premier badge.</p></div>}
   <p className="mt-3 text-sm text-marine">Les badges indiquent ta progression sur cet appareil. Ce ne sont pas des certifications.</p></div></section>
 </div>}
