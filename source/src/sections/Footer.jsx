import logo from '../assets/logo.webp';
import {formations,reseaux,wa,CHAINE} from '../data/content';
const liens=[['accueil','Accueil'],['apropos','Notre histoire'],['formations','Formations'],['programmes','Programmes'],['realisations','Réalisations'],['faq','FAQ']];
export default function Footer(){const l='block py-1 text-white/75 hover:text-cyan';
return <footer className="bg-nuit pb-24 pt-12 text-sm text-white"><div className="wrap grid gap-8 md:grid-cols-2 xl:grid-cols-4">
<div><img src={logo} alt="cloud_acad" className="h-20"/><p className="mt-2 font-semibold">APPRENDRE. PRATIQUER. EXCELLER.</p><p className="mt-2 text-white/75">Académie étudiante spécialisée dans le Cloud Computing, les réseaux et le DevOps, basée à Libreville, au Gabon.</p></div>
<div><h3 className="mb-2 font-bold">Navigation</h3>{liens.map(([i,t])=><a className={l} key={i} href={'#'+i}>{t}</a>)}</div>
<div><h3 className="mb-2 font-bold">Nos formations</h3>{formations.map(([t])=><a className={l} key={t} href="#formations">{t}</a>)}</div>
<div><h3 className="mb-2 font-bold">Nous contacter</h3><a className={l} href={wa()}>WhatsApp : +241 74 22 52 34</a><p className="py-1 text-white/75">Localisation : IAI, Libreville, Gabon.</p><h3 className="mb-1 mt-4 font-bold">Suivez-nous</h3><a className={l} href={CHAINE} target="_blank" rel="noreferrer">Chaîne WhatsApp</a>{Object.entries(reseaux).filter(([,u])=>u).map(([n,u])=><a className={l} key={n} href={u}>{n}</a>)}</div></div>
<div className="wrap mt-8 border-t border-white/15 pt-5"><p className="font-semibold">Ensemble, construisons une Afrique numérique.</p>
<details className="mt-2 text-white/70"><summary>À propos de ce site</summary>Cloud_Acad est une initiative étudiante née à l’IAI de Libreville. Contact : WhatsApp.</details>
<details className="mt-2 text-white/70"><summary>Politique de confidentialité</summary>Le prénom saisi à l’inscription n’est pas enregistré : il est seulement placé dans ton message WhatsApp. Ton choix de thème et ta progression restent dans ton navigateur. Les polices sont chargées depuis Google Fonts. Les échanges sur WhatsApp sont soumis aux règles de WhatsApp.</details>
</div></footer>}
