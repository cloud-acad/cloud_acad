// Transforme le résultat de Vite en un seul index.html, placé à la racine du dépôt
import {readFileSync,writeFileSync,readdirSync,copyFileSync} from 'node:fs';
const lire=n=>readFileSync(n,'utf8');
const fichiers=readdirSync('dist/assets');
const js=lire('dist/assets/'+fichiers.find(f=>f.endsWith('.js'))).replaceAll('</script','<\\/script');
const css=lire('dist/assets/'+fichiers.find(f=>f.endsWith('.css')));
const icone=(f,t)=>`data:${t};base64,`+readFileSync('public/'+f).toString('base64');
const html=lire('dist/index.html')
 .replace(/<script type="module"[^>]*><\/script>/,'')
 .replace(/<link rel="stylesheet" crossorigin[^>]*>/,()=>'<style>'+css+'</style>')
 .replace(/<meta property="og:(url|image)" content="(\.\/)[^>]*>/g,'')
 .replace(/href="(\.\/)?favicon\.png"/,()=>`href="${icone('favicon.png','image/png')}"`)
 .replace(/href="(\.\/)?favicon\.svg"/,()=>`href="${icone('favicon.svg','image/svg+xml')}"`)
 .replace('</body>',()=>'<script type="module">'+js+'</script></body>');
writeFileSync('../index.html',html);
copyFileSync('public/og.jpg','../og.jpg');
console.log('index.html créé à la racine du dépôt');
