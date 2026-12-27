#!/usr/bin/env node
'use strict';
// Regenerate the illustrated scenes from geometry alone. Anatomy, stance and
// braking are independent drawings with their own lettering.
const fs=require('node:fs'), path=require('node:path');
const scenes=require('./scenes');
const {group,at}=require('./gear');
const pages=require('../content/manifest.json');
const root=path.dirname(__dirname);
const allPaint=['gear','bunny','friends','turtle','birds','park','kit','triumph','lesson','ending','vignettes'].map(n=>require('./'+n).defs).join('\n');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const check=process.argv.includes('--check');
const frames=require('./frames.json');
const fit=process.argv.includes('--fit');
const round=n=>Math.round(n*100000)/100000;
function artwork(name,title,description){
  const art=group(name,scenes[name]());
  const used=new Set([...art.matchAll(/url\(#([^)]+)\)/g)].map(m=>m[1]));
  const colors=[...allPaint.matchAll(/<(linear|radial)Gradient id="([^"]+)"[^>]*>[\s\S]*?<\/\1Gradient>/g)]
    .filter(m=>used.has(m[2])).map(m=>m[0]).join('\n');
  const [w,h]=frames[name];
  const svg=content=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="title desc">
<title id="title">${esc(title)}</title>
<desc id="desc">${esc(description)}</desc>
<defs>
${colors}
</defs>
${content}
</svg>
`;
  if(fit&&(!process.env.SCENE||process.env.SCENE===name)){
    const {execFileSync}=require('node:child_process');
    const box=execFileSync('inkscape',['--pipe','--query-x','--query-y','--query-width','--query-height'],
      {encoding:'utf8',input:svg(art),stdio:['pipe','pipe','pipe']}).trim().split(/\s+/).map(Number);
    if(box.length!==4||box.some(n=>!Number.isFinite(n)))throw Error('Bad bounds for '+name);
    frames[name]=[w,h,...box];
  }
  const [,,left,top,width,height]=frames[name];
  const scale=round(.964*Math.min(w/width,h/height));
  const x=round(w/2-(left+width/2)*scale),y=round(h/2-(top+height/2)*scale);
  const source=svg(at(x,y,art,0,scale));
  for(const id of used)if(!colors.includes('id="'+id+'"'))throw Error(name+' is missing '+id);
  if(/NaN|undefined|<image|data:|<filter|<text|<foreignObject/.test(source))throw Error(name+' has invalid artwork');
  return source;
}
const drawn=new Set();
for(const file of pages){
  const md=fs.readFileSync(path.join(root,'content',file),'utf8').split('\n---\n')[0];
  const field=key=>md.match(new RegExp('^'+key+': (.+)$','m'))?.[1];
  const img=field('img');
  if(!img)continue;
  const name=path.basename(img,'.svg');
  if(['chart-board','chart-truck','stance','brake'].includes(name))continue;
  const source=artwork(name,field('label'),field('alt'));
  const target=path.join(root,img);
  if(check){
    if(!fs.existsSync(target)||source!==fs.readFileSync(target,'utf8'))throw Error('Regenerate '+img);
  }else fs.writeFileSync(target,source);
  drawn.add(name);
}
if(drawn.size!==49||drawn.size!==Object.keys(scenes).length)throw Error('Unexpected scene count');
if(fit){
  const lines=Object.entries(frames).map(([name,frame])=>'  "'+name+'": '+JSON.stringify(frame));
  fs.writeFileSync(path.join(__dirname,'frames.json'),'{\n'+lines.join(',\n')+'\n}\n');
}
console.log((check?'Verified ':'Drew ')+drawn.size+' scenes from vector components.');
