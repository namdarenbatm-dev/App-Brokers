import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const source = new URL('../public/',import.meta.url);
const output = new URL('../dist/',import.meta.url);
rmSync(output,{ recursive:true, force:true });
cpSync(source,output,{ recursive:true });
const index = new URL('index.html',output);
const html = readFileSync(index,'utf8').replace('<head>','<head>\n  <meta name="tosan-runtime" content="browser">');
writeFileSync(index,html);
writeFileSync(new URL('.nojekyll',output),'');
console.log('GitHub Pages demo ready in dist/');
