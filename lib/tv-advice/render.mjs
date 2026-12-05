const escape = value => String(value ?? '').replace(/[&<>"']/g, ch => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[ch]));

function link(href, label, className = '') {
  return `<a href="${escape(href)}"${className ? ' class="'+escape(className)+'"' : ''}>${escape(label)}</a>`;
}
function cards(items) {
  return '<ul class="cards">'+items.map(([url,title,detail])=>'<li>'+link(url,title)+(detail?'<p>'+escape(detail)+'</p>':'')+'</li>').join('')+'</ul>';
}
function section(title, content) {
  return '<section><h2>'+escape(title)+'</h2>'+content+'</section>';
}
function p(value) { return '<p>'+escape(value)+'</p>'; }
function dataGraph(nodes) {
  return '<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@graph':nodes}).replaceAll('<','\\u003c')+'</script>';
}
const purchaseLabels = {
  "en": {
    "screens": "How many screens will play at once?",
    "jump": "Ask about prices and availability"
  },
  "fr": {
    "screens": "Combien d’écrans fonctionneront en même temps ?",
    "jump": "Demander le prix et la disponibilité"
  },
  "so": {
    "screens": "Immisa shaashadood ayaa isku mar wax laga daawanayaa?",
    "jump": "Weydii qiimaha iyo helitaanka adeegga"
  },
  "sw": {
    "screens": "Utatumia skrini ngapi kwa wakati mmoja?",
    "jump": "Uliza kuhusu bei na upatikanaji"
  }
};

function enquiry(site, a, c, canonical) {
  const L=site.labels;
  const sales=purchaseLabels[site.lang.split('-')[0]];
  const subject=[site.brand, a.title, c?.[1]].filter(Boolean).join(' · ');
  const text=subject+'\n'+canonical;
  const wa='https://wa.me/'+site.phone;
  const field=(id,label)=>'<label for="'+id+'">'+escape(label)+'</label><input id="'+id+'" data-detail="'+escape(label)+'" type="text" maxlength="90" autocomplete="off">';
  const contact=wa+'?text='+encodeURIComponent(text+'\n'+L.intend);
  return '<section class="enquiry" id="ask"><h2>'+escape(L.ask)+'</h2>'+p(L.enquiryIntro)
    +'<div data-tv-enquiry data-phone="'+escape(site.phone)+'" data-heading="'+escape(text)+'" data-intent="'+escape(L.intend)+'">'
    +'<div class="fields"><div>'+field('view-country',L.country)+'</div><div>'+field('view-device',L.device)+'</div></div>'
    +'<div class="fields"><div>'+field('view-programme',L.programme)+'</div><div>'
    +'<label for="view-screens">'+escape(sales.screens)+'</label><select id="view-screens" data-detail="'+escape(sales.screens)+'"><option value="">'+escape(L.optional)+'</option>'
    +['1','2','3','4+'].map(n=>'<option value="'+n+'">'+n+'</option>').join('')+'</select></div></div>'
    +'<label for="view-status">'+escape(L.checkStatus)+'</label><select id="view-status" data-detail="'+escape(L.checkStatus)+'">'
    +['',...L.statusOptions].map((v,i)=>'<option value="'+escape(v)+'">'+escape(i?v:L.optional)+'</option>').join('')+'</select>'
    +'<p class="actions"><a data-wa class="button" href="'+escape(contact)+'">'+escape(L.whatsapp)+'</a> '+link(site.plans,L.plans)+'</p>'
    +'<p class="small">'+escape(L.private)+'</p></div></section>';
}
export function renderAdvice(site,urlString) {
  const request=new URL(urlString), origin='https://'+site.domain, root='/'+site.root,L=site.labels;
  const path=request.pathname.replace(/\/$/,'');
  if(path!==root && !path.startsWith(root+'/')) return null;
  const rest=path.slice(root.length);
  const parts=rest?rest.slice(1).split('/'):[];
  if(parts.length>3 || parts.some(part=>!part || !/^[a-z0-9-]+$/.test(part)))return null;
  const [sk,ak,ck]=parts, group=sk?site.groups.find(s=>s.slug===sk):null;
  if(sk&&!group)return null;
  const a=ak?group.entries.find(item=>item.slug===ak):null;
  if(ak&&!a)return null;
  const c=ck?site.profiles.find(item=>item[0]===ck):null;
  if(ck&&!c)return null;
  const indexable=!c&&!request.search;
  const canonical=origin+path,sectionUrl=group?root+'/'+group.slug:root,articleUrl=a?sectionUrl+'/'+a.slug:sectionUrl;
  const breadcrumbs=[[site.home,site.brand],[root,site.title]];
  if(group)breadcrumbs.push([sectionUrl,group.label]);
  if(a)breadcrumbs.push([articleUrl,a.title]);
  if(c)breadcrumbs.push([path,c[1]]);
  let heading,description,content,kind;
  const graph=[];
  if(!group){
    kind='CollectionPage';heading=site.title;description=site.intro;
    content=cards(site.groups.map(g=>[root+'/'+g.slug,g.label,g.preview]));
  }else if(!a){
    kind='CollectionPage';heading=group.label;description=group.preview;
    content=cards(group.entries.map(i=>[sectionUrl+'/'+i.slug,i.title]));
  }else{
    kind=c?'WebPage':'Article';
    heading=c?a.title+' · '+c[1]:a.title;
    description=c?c[2]+' '+a.answer:a.answer;
    content=c?'<div class="case"><h2>'+escape(c[1])+'</h2>'+p(c[2])+'</div>':'';
    content+=section(L.check,p(a.action))+section(L.decide,p(a.decision));
    if(c){
      content+=section(L.apply,p(c[3])+p(c[4]))+'<p>'+link(articleUrl,L.back)+'</p>';
    }
    content+=enquiry(site,a,c,canonical);
    const near=a.related.map(s=>group.entries.find(i=>i.slug===s)).filter(Boolean);
    if(near.length)content+=section(L.related,cards(near.map(i=>[sectionUrl+'/'+i.slug,i.title])));
    if(!c){
      content+='<details><summary>'+escape(L.scenarios)+'</summary>'+cards(site.profiles.map(i=>[articleUrl+'/'+i[0],i[1]]))+'</details>';
    }
  }
  if(!a)content+=enquiry(site,{title:heading},null,canonical);
  if(group?.sources?.length){
    content+=section(L.refs,'<ul>'+group.sources.map(([label,url])=>'<li>'+link(url,label)+'</li>').join('')+'</ul>');
  }
  const compact=description.length>220?description.slice(0,218).replace(/\s+\S*$/,'')+'…':description;
  const nav=breadcrumbs.slice(0,-1).map(([u,t])=>link(u,t)).join('<span aria-hidden="true"> / </span>');
  const entity={'@type':kind,'@id':canonical+'#content',url:canonical,name:heading,description:compact,inLanguage:site.lang};
  if(kind==='Article')Object.assign(entity,{headline:heading,author:{'@type':'Organization',name:site.brand,url:origin+site.home},mainEntityOfPage:canonical});
  if(group?.sources?.length)entity.citation=group.sources.map(s=>s[1]);
  graph.push(entity,{'@type':'BreadcrumbList',itemListElement:breadcrumbs.map(([u,t],i)=>({'@type':'ListItem',position:i+1,name:t,item:origin+u}))});
  const tag=indexable?'index,follow':'noindex,follow';
  const extra=site.analytics?'<script defer src="/viewing-guide-analytics-v1.js"></script>':'';
  const head='<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escape(heading+' | '+site.brand)+'</title><meta name="description" content="'+escape(compact)+'"><meta name="robots" content="'+tag+'"><link rel="canonical" href="'+escape(canonical)+'"><meta property="og:title" content="'+escape(heading)+'"><meta property="og:description" content="'+escape(compact)+'"><meta property="og:url" content="'+escape(canonical)+'"><meta property="og:type" content="'+(kind==='Article'?'article':'website')+'"><link rel="stylesheet" href="/tv-advice-v1.css"><script defer src="/tv-advice-v1.js"></script>'+extra+dataGraph(graph);
  const text=a?a.answer:description;
  const askLink=link('#ask',purchaseLabels[site.lang.split('-')[0]].jump);
  const html='<!doctype html><html lang="'+escape(site.lang)+'"><head>'+head+'</head><body><header><div>'+link(site.home,site.brand,'brand')+link(site.plans,L.plans)+'</div></header><main><nav aria-label="'+escape(L.navigation)+'">'+nav+'</nav><h1>'+escape(heading)+'</h1><p class="lede">'+escape(text)+'</p><p>'+askLink+'</p>'+content+'</main><footer>'+link(root,site.title)+' · '+link(site.home,site.brand)+(site.analytics?' · '+link('/legal/privacy',L.privacy):'')+'</footer></body></html>';
  return {html,indexable};
}
