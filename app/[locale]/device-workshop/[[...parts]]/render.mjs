import { worksheet } from './worksheet.mjs';

const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const anchor = (url,text,cls='') => `<a href="${escape(url)}"${cls?' class="'+escape(cls)+'"':''}>${escape(text)}</a>`;
const links = rows => '<ul class="cards">'+rows.map(([url,text])=>'<li>'+anchor(url,text)+'</li>').join('')+'</ul>';
const jsonLd=data=>'<script type="application/ld+json">'+JSON.stringify(data).replace(/</g,'\\u003c')+'</script>';
const section=(title,html)=>'<section><h2>'+escape(title)+'</h2>'+html+'</section>';
const p=value=>'<p>'+escape(value)+'</p>';
function formHTML(mode,scenario,params,article,site,url) {
  const L=site.labels;
  const data=worksheet(mode,scenario.values,params,article,site.lang);
  const translate = text => site.terms?.[text] ?? text;
  const translateValue = value => site.lang === "fr" && value.endsWith(" percentage points") ? value.replace(" percentage points"," points de pourcentage") : value;
  const inputs=data.controls.map(c=>{
    const bounds=['type','value','min','max','step'].filter(key=>c[key]!=null).map(key=>` ${key}="${escape(c[key])}"`).join('');
    return `<label>${escape(translate(c.label))}<input name="${escape(c.key)}"${bounds} required></label>`;
  }).join('');
  const results=data.invalid?'<p class="error" role="alert">'+escape(L.invalid)+'</p>':'<dl class="result">'+data.results.map(([a,b])=>'<div><dt>'+escape(translate(a))+'</dt><dd>'+escape(translateValue(b))+'</dd></div>').join('')+'</dl>';
  return `<section class="box"><h2>${escape(L.form)}</h2>${params.size ? "" : "<p>"+escape(L.preset)+"</p>"}<form method="get" action="${escape(url)}#result"><div class="fields">${inputs}</div><button type="submit">${escape(L.calculate)}</button></form><div id="result"><h3>${escape(L.result)}</h3>${results}</div><p class="small">${escape(site.method || data.method)}</p></section>`;
}
function deviceHTML(d,article,site) {
  const L=site.labels;
  return `<section class="box"><h2>${escape(d.name)}</h2>${p(d.intro)}<ol>${[d.menu,d.network,d.playback].map(s=>'<li>'+escape(s)+'</li>').join('')}</ol>${p(d.caveat)}<h3>${escape(L.notes)}</h3>${p(d.support)}${anchor(d.source,'Manufacturer or platform support')}</section>`;
}
export function renderGuide(site,requestUrl) {
  const request=new URL(requestUrl), base='/'+site.root, origin='https://'+site.domain, L=site.labels;
  const path=request.pathname.replace(/\/$/,'');
  if(path!==base&&!path.startsWith(base+'/')) return null;
  const parts=path.slice(base.length).split('/').filter(Boolean);
  const article=parts.length?site.articles.find(a=>a[0]===parts[0]):null;
  const scenario=parts.length===2?site.cases.slice(1).find(s=>s.slug===parts[1]):null;
  if(parts.length>2||(parts.length&&!article)||(parts.length===2&&!scenario))return null;
  const canonical=origin+path, indexable=!scenario&&!request.search;
  let heading,description,body,graph=[],ogType='website';
  const rootLink=anchor(base,L.guides),homeLink=anchor(site.home,site.brand);
  const crumbs=[{name:site.brand,url:origin+site.home},{name:site.title,url:origin+base}];
  function contactSection(subject, source, context='') {
    const detail=[site.brand+' ·',L.prompt,subject,context,'—',L.ask].filter(Boolean).join(' ');
    const phone=site.phone||'447307410512';
    const message=detail+' …\n'+source;
    return section(L.next,anchor('https://wa.me/'+phone+'?text='+encodeURIComponent(message),L.contact,'cta'));
  }
  if(!article){
    heading=site.title;description=site.intro;
    body=section(L.choose,links(site.articles.map(a=>[base+'/'+a[0],a[1]])));
    body+=contactSection(site.title,origin+base);
    graph.push({'@type':'CollectionPage',name:heading,url:canonical,inLanguage:site.lang,description});
  }else{
    const articlePath=base+'/'+article[0],active=scenario??site.cases[0];
    const edited = Boolean(scenario && request.search && site.mode !== 'device');
    heading=article[1]+(edited?' · '+L.result:scenario?' · '+scenario.name:'');
    description=scenario?scenario.name+' · '+article[2]:article[2];ogType='article';
    crumbs.push({name:article[1],url:origin+articlePath});
    if(scenario)crumbs.push({name:scenario.name,url:canonical});
    const stepContent=Array.isArray(article[3])?'<ol>'+article[3].map(s=>'<li>'+escape(s)+'</li>').join('')+'</ol>':p(article[3]);
    body=section(L.how,stepContent)+section(L.decision,p(article[4]));
    if(site.mode==='device'){
      body+=deviceHTML(active.device,article,site);
    } else if(active.profile && site.caseNotes?.[article[0]]){
      const profile=active.profile,note=site.caseNotes[article[0]];
      const instruction=note.template.replaceAll('{device}',profile.device).replaceAll('{place}',profile.place);
      body+=section('Mise en pratique · '+profile.name,p(profile.details)+p(instruction));
      if(note.showLine)body+=formHTML(site.mode,active,request.searchParams,article,site,path);
    } else {
      body+=formHTML(site.mode,active,request.searchParams,article,site,path);
    }
    const source=origin+articlePath+(scenario?'/'+scenario.slug:'');
    body+=contactSection(article[1],source,scenario && !edited?'('+scenario.name+')':'');
    if(scenario)body+='<p>'+anchor(articlePath,L.back)+'</p>';
    else body+=section(L.examples,links(site.cases.slice(1).map(s=>[articlePath+'/'+s.slug,s.name])));
    const i=site.articles.indexOf(article);
    body+=section(L.related,links([1,2,3].map(d=>{const a=site.articles[(i+d)%site.articles.length];return [base+'/'+a[0],a[1]];})));
    graph.push({'@type':scenario?'WebPage':'BlogPosting',headline:heading,description:article[2],inLanguage:site.lang,url:canonical,mainEntityOfPage:canonical,author:{'@type':'Organization',name:site.brand,url:origin+site.home}});
  }
  graph.push({'@type':'BreadcrumbList',itemListElement:crumbs.map((c,i)=>({'@type':'ListItem',position:i+1,name:c.name,item:c.url}))});
  const adviceDest=({"en":["en-za/tv-advice","South African household TV buying guides"]})[site.lang.split('-')[0]] || ["en-za/tv-advice","South African household TV buying guides"];
  const adviceNav='<p>'+anchor('/'+adviceDest[0],adviceDest[1])+'</p>';
  const seriesNav=site.otherSeries?'<p>'+anchor('/'+site.otherSeries.root,site.otherSeries.label)+'</p>':'';
  let languageTags='';
  if(site.parallel) {
    const suffix=article?'/'+article[0]+(scenario?'/'+site.parallel.cases[scenario.slug]:''):'';
    const other=origin+'/'+site.otherSeries.root+suffix;
    const urls = [[site.lang,canonical],[site.parallel.lang,other],['x-default',site.lang==='en'?canonical:other]];
    languageTags=urls.map(([lang,url])=>'<link rel="alternate" hreflang="'+escape(lang)+'" href="'+escape(url)+'">').join('');
  }
  const shortDescription=!article && site.summary ? site.summary : description.length<=240?description:description.slice(0,237).replace(/\s+\S*$/,'')+'…';
  const pageTitle=heading+' | '+site.brand;
  const breadcrumb=crumbs.slice(0,-1).map(c=>anchor(c.url,c.name)).join(' / ');
  const refs='<ul>'+site.sources.map(([name,url])=>'<li>'+anchor(url,name)+'</li>').join('')+'</ul>';
  const html=`<!doctype html><html lang="${escape(site.lang)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(pageTitle)}</title><meta name="description" content="${escape(shortDescription)}"><meta name="robots" content="${indexable?'index,follow':'noindex,follow'}"><link rel="canonical" href="${escape(canonical)}">${languageTags}<meta property="og:title" content="${escape(pageTitle)}"><meta property="og:description" content="${escape(shortDescription)}"><meta property="og:type" content="${ogType}"><meta property="og:url" content="${escape(canonical)}"><link rel="stylesheet" href="/viewing-guides-v1.css">${jsonLd({'@context':'https://schema.org','@graph':graph})}</head><body><header>${homeLink}${rootLink}</header><main><article><nav class="crumb" aria-label="${escape(L.home)}">${breadcrumb}</nav><h1>${escape(heading)}</h1><p class="lede">${escape(article?article[2]:description)}</p>${seriesNav}${adviceNav}${body}${section(L.sources,refs)}</article></main><footer>${homeLink} · ${rootLink}</footer></body></html>`;
  return {html,indexable};
}
