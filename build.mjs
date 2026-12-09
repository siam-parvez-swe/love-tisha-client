import {readFile,writeFile,cp,rm,mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=path.dirname(fileURLToPath(import.meta.url));
let file={}; try {for(const line of (await readFile(path.join(root,'.env'),'utf8')).split(/\r?\n/)){const m=line.match(/^\s*([A-Z_][A-Z_0-9]*)\s*=\s*(.*)$/);if(m)file[m[1]]=m[2].replace(/^(['"])(.*)\1$/,'$2');}}catch(e){if(e.code!=='ENOENT')throw e;}
const api=(process.env.NEXT_PUBLIC_API_URL??file.NEXT_PUBLIC_API_URL??'').trim().replace(/\/+$/,'');
if(api&&!/^https?:\/\/[^\s]+$/.test(api))throw Error('Invalid NEXT_PUBLIC_API_URL');
const dist=path.join(root,'dist');await rm(dist,{recursive:true,force:true});await mkdir(dist,{recursive:true});await cp(path.join(root,'src'),dist,{recursive:true});await cp(path.join(root,'public'),dist,{recursive:true});await writeFile(path.join(dist,'runtime-config.js'),`window.LOVE_CONFIG = ${JSON.stringify({api})};\n`);console.log('Built client/dist; API:',api||'(not configured)');
