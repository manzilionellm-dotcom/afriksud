/** Build plain, independent support pages before Next collects public assets. */
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
const {locale,host,base,brand,accent,copy,guide,home} = JSON.parse(readFileSync(new URL('./desk.json',import.meta.url),'utf8'));
const [title,subtitle,search,none,context,actions,result,more,same,docs,support,safe,back,copyRef,copied,step,question,print,shareText,all] = copy;
const origin='https://'+host;
const root='/'+base;
const hub=root+'/index.html';
const directory=join(process.cwd(),'public',base);
const phone = (process.env.NEXT_PUBLIC_WHATSAPP_ZA || process.env.NEXT_PUBLIC_WHATSAPP_DEFAULT || '447307410512').replace(/\D/g,'');
assert.equal(phone,'447307410512','Unexpected support destination');
const wa='https://wa.me/'+phone;
const esc = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slug = s => s.toLowerCase().replace(/ß/g,'ss').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').slice(0,55).replace(/^-+|-+$/g,'');
const link = (url,label,extra='')=> '<a '+extra+' href="'+esc(url)+'">'+esc(label)+'</a>';
const urls = new Set(), titles = new Set(), sections = [];
const style = readFileSync(new URL('./desk.css',import.meta.url),'utf8');
const client = readFileSync(new URL('./desk.js',import.meta.url),'utf8');
mkdirSync(directory,{recursive:true});
writeFileSync(join(directory,'desk.css'),style.replaceAll('THEME',accent));
writeFileSync(join(directory,'desk.js'),client);
const contact = '<aside class="contact"><div><strong>'+esc(support)+'</strong><p>'+esc(safe)+'</p></div>'+link(wa,'WhatsApp ↗','class="wa" target="_blank" rel="noopener noreferrer"')+'</aside>';
const header='<header><div class="wrap"><a class="brand" href="'+home+'"><span class="mark" aria-hidden="true">▶</span>'+esc(brand)+'</a>'+link(hub,title)+'</div></header>';
function page(path,name,description,body,crumbs){
  const canonical=origin+path;
  assert(!urls.has(canonical) && !titles.has(name),'Duplicate URL or title: '+name);
  urls.add(canonical); titles.add(name);
  const schema=JSON.stringify({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:crumbs.map(([name,url],i)=>({'@type':'ListItem',position:i+1,name,item:origin+url}))}).replace(/</g,'\\u003c');
  const html='<!doctype html><html lang="'+locale+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+esc(name)+' · '+esc(brand)+'</title><meta name="description" content="'+esc(description)+'"><link rel="canonical" href="'+canonical+'"><link rel="stylesheet" href="'+root+'/desk.css"><script defer src="'+root+'/desk.js"></script><script type="application/ld+json">'+schema+'</script></head><body>'+header+'<main class="wrap">'+body+contact+'</main><footer class="wrap">'+link(home,brand)+link(hub,back)+'</footer></body></html>';
  assert(html.includes('href="'+wa+'"') && !/undefined|\[object Object\]|TO_FILL_BY_OWNER/.test(html));
  writeFileSync(join(directory,path.slice(root.length+1)),html);
}
assert.equal(guide.length,10);
for (const [k,topic] of guide.entries()){
  const {name,tasks,cases,sources}=topic;
  assert.equal(tasks.length,10);
  assert.equal(cases.length,10);
  assert(sources.length && sources.every(x=>new URL(x[1]).protocol==='https:'));
  assert(tasks.every(x=>x.length===4 && x.every(y=>typeof y==='string' && y.trim())));
  assert(cases.every(x=>x.length===3 && x.every(y=>typeof y==='string' && y.trim())));
  const part=k+1;
  const path=(t,c)=>root+'/'+part+'-'+slug(tasks[t][0])+'-'+slug(cases[c][0])+'.html';
  const groupLinks=[];
  for(const [t,[q,answer,action,check]] of tasks.entries()){
    const picks=cases.map(([label],c)=>link(path(t,c),label,'data-case')).join('');
    groupLinks.push('<details data-task><summary>'+esc(q)+'</summary><p>'+esc(answer)+'</p><div class="tiles">'+picks+'</div></details>');
    for(const [c,[situation,setup,advice]] of cases.entries()){
      const code=String(part).padStart(2,'0')+'-'+(t+1)+'-'+(c+1);
      const full=q+' · '+situation;
      const checklist=[setup,action,advice].map((item,i)=>'<label><input type="checkbox" aria-label="'+esc(step)+' '+(i+1)+'"><span>'+esc(item)+'</span></label>').join('');
      const alt=cases.map(([label],i)=>i===c?'':link(path(t,i),label)).join('');
      const others=[1,2,-1].map(offset=>{const n=(t+offset+10)%10;return link(path(n,c),tasks[n][0])}).join('');
      const links=sources.map(([label,url])=>link(url,label+' ↗','rel="noreferrer"')).join('');
      const body='<nav>'+link(hub+'#t'+part,'‹ '+name)+'<span>'+code+'</span></nav>'+
        '<article><div class="eyebrow">'+esc(context)+'</div><h1><span>'+esc(situation)+'</span>'+esc(q)+'</h1><p class="lead">'+esc(answer)+'</p>'+
        '<section class="card"><div class="row"><h2>'+esc(actions)+'</h2><output aria-live="polite">0 / 3</output></div><progress value="0" max="3" aria-label="'+esc(actions)+'"></progress>'+checklist+
        '<div class="test"><h2>'+esc(result)+'</h2><p>'+esc(check)+'</p></div></section>'+
        '<div class="tools" hidden><button type="button" id="copy" data-done="'+esc(copied)+'" data-message="'+esc(shareText+' '+brand+' · '+full+' ('+code+')')+'">'+esc(copyRef)+'</button><button type="button" id="print">'+esc(print)+'</button></div></article>'+
        '<section><h2>'+esc(more)+'</h2><div class="links">'+others+'</div></section>'+
        '<details class="other"><summary>'+esc(same)+'</summary><div class="tiles">'+alt+'</div></details>'+
        '<section class="refs"><h2>'+esc(docs)+'</h2>'+links+'</section>';
      page(path(t,c),full,situation+' — '+answer+' '+setup,body,[[brand,home],[title,hub],[full,path(t,c)]]);
    }
  }
  sections.push('<section class="group" id="t'+part+'"><h2><span>'+String(part).padStart(2,'0')+'</span>'+esc(name)+'</h2>'+groupLinks.join('')+'</section>');
}
assert.equal(urls.size,1000);
const nav=guide.map(({name},i)=>link('#t'+(i+1),name)).join('');
page(hub,title,subtitle,'<div class="intro"><h1>'+esc(title)+'</h1><p class="lead">'+esc(subtitle)+'</p></div>'+
  '<div class="finder" hidden><label for="find">'+esc(search)+'</label><input id="find" type="search" autocomplete="off" placeholder="'+esc(question)+'"><p role="status" data-none="'+esc(none)+'" data-all="'+esc(all)+'"></p></div>'+
  '<div class="tags">'+nav+'</div>'+sections.join(''),[[brand,home],[title,hub]]);
const baseUrl=origin+root+'/';
writeFileSync(join(directory,'map.xml'),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+Array.from(urls,url=>'<url><loc>'+esc(url)+'</loc></url>').join('')+'</urlset>');
console.log(baseUrl,urls.size-1,'guides, 1 directory, direct contact verified');
