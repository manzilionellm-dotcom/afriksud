(() => {
  const $ = sel => document.querySelector(sel);
  const find = $('#find');
  if (find) {
    $('.finder').hidden = false;
    const normal = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\d]+/gu,' ').trim();
    const groups = Array.from(document.querySelectorAll('.group'),group=>({
      group, rows:Array.from(group.querySelectorAll('details'),item=>({
        item, terms:normal(group.querySelector('h2').textContent+' '+item.querySelector('summary').textContent+' '+item.querySelector('p').textContent),
        cases:Array.from(item.querySelectorAll('[data-case]'),a=>[a,normal(a.textContent)])
      }))
    }));
    const msg = $('[role=status]');
    const filter = () => {
      const phrase=normal(find.value), words=phrase.split(' ');
      let count=0;
      for(const {group,rows} of groups){
        let matches=0;
        for(const {item,terms,cases} of rows){
          let any=false;
          for(const [a,tag] of cases){
            const yes=words.every(word=>terms.includes(word)||tag.includes(word));
            a.hidden=!yes;
            if(yes){ any=true; count++; }
          }
          item.hidden=!any;
          if(any) matches++;
          item.open=Boolean(phrase && any && count<=10);
        }
        group.hidden=matches===0;
      }
      msg.textContent=count ? count+' '+msg.dataset.all : msg.dataset.none;
      $('.tags').hidden=!!phrase;
    };
    find.addEventListener('input',filter);
    filter();
  }
  const checks=Array.from(document.querySelectorAll('input[type=checkbox]'));
  if(!checks.length) return;
  const update=()=>{
    const n=checks.filter(i=>i.checked).length;
    $('progress').value=n;
    $('output').textContent=n+' / '+checks.length;
  };
  checks.forEach(el=>el.addEventListener('change',update));
  window.addEventListener('pageshow',update);
  $('.tools').hidden=false;
  $('#print').onclick=()=>window.print();
  const copy=$('#copy');
  copy.hidden=!navigator.clipboard;
  copy.onclick=async()=>{
    try {
      await navigator.clipboard.writeText(copy.dataset.message+' '+location.origin+location.pathname);
      copy.textContent=copy.dataset.done;
    } catch {copy.hidden=true;}
  };
})();
