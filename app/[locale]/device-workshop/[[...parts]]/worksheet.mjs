/* All amounts and readings in the editable examples are illustrative. */
const fields = {
  compare: [
    ['termA','Offer A · months per payment',1,120], ['priceA','Offer A · price per term',0,100000000],
    ['equipmentA','Offer A · one-time fees',0,100000000], ['termB','Offer B · months per payment',1,120],
    ['priceB','Offer B · price per term',0,100000000], ['equipmentB','Offer B · one-time fees',0,100000000],
    ['period','Viewing period in whole months',1,120]
  ],
  cost: [
    ['mb','Data measured during test (MB)',0.1,100000], ['test','Length of test (min)',1,1440],
    ['week','Planned viewing per week (min)',1,10080], ['price','Effective price of 1 GB (₦)',0,1000000]
  ],
  quota: [
    ['gb','Data uliyotenga kwa TV (GB)',0.01,10000],['mb','Data iliyotumika katika dakika 10 (MB)',0.1,100000],
    ['days','Siku zilizobaki za kifurushi',1,730]
  ],
  line: [
    ['speed','Débit descendant mesuré près du téléviseur (Mbit/s)',0.1,10000],
    ['rate','Débit moyen mesuré par flux TV (Mbit/s)',0.1,1000],['screens','Écrans actifs en même temps',1,100],
    ['other','Autres usages simultanés (Mbit/s)',0,10000]
  ],
  stalls: [
    ['timeA','Session A · elapsed minutes',1,1440],['pauseA','Session A · seconds stalled',0,86400],
    ['timeB','Session B · elapsed minutes',1,1440],['pauseB','Session B · seconds stalled',0,86400]
  ],
  clock: [['day','Taariikhda Muqdisho','date'],['time','Saacadda Muqdisho (24 saac)','time']]
};
const whole = new Set(['days','screens','termA','termB','period']);
const format=(v,lang)=>new Intl.NumberFormat(lang,{maximumFractionDigits:2}).format(v);
export function worksheet(mode,preset,params,article,lang) {
  const definitions=fields[mode];
  const values=[], controls=[];
  let invalid=false;
  for (const [index,[key,label,min,max]] of definitions.entries()) {
    const submitted=params.get(key);
    const value=submitted===null?preset[index]:submitted;
    if(mode==='clock'){
      const isDate=min==='date';
      const ok=isDate?/^20\d\d-\d\d-\d\d$/.test(value):/^([01]\d|2[0-3]):[0-5]\d$/.test(value);
      if(!ok) invalid=true;
      controls.push({key,label,type:min,value:ok?value:preset[index],min:isDate?'2000-01-01':null,max:isDate?'2099-12-31':null});
      values.push(ok?value:preset[index]);
    } else {
      const n=Number(value);
      const ok=String(value).trim()!=='' && Number.isFinite(n) && n>=min && n<=max && (!whole.has(key)||Number.isInteger(n));
      if(!ok) invalid=true;
      controls.push({key,label,type:'number',value:ok?n:preset[index],min,max,step:whole.has(key)?1:'any'});
      values.push(ok?n:preset[index]);
    }
  }
  const num=v=>format(v,lang), [a,b,c,d,e,f,g]=values;
  const results=[];
  let method='';
  switch(mode){
    case 'compare': {
      const termsA=Math.ceil(g/a), termsB=Math.ceil(g/d);
      const totalA=b*termsA+c,totalB=e*termsB+f;
      results.push(['Offer A · full payments due',String(termsA)],['Offer A · total paid',num(totalA)],
        ['Offer B · full payments due',String(termsB)],['Offer B · total paid',num(totalB)],
        ['Difference over the viewing period',num(Math.abs(totalA-totalB))]);
      method='Use one currency throughout. Totals include one-time fees and enough whole prepaid terms to cover the selected months. The example assumes the renewal price stays the same and unused months are not refunded. Check both terms against each written quote.';
      break;
    }
    case 'cost': {
      const gb=a/b*c/1000;
      results.push(['Estimated data per viewing hour',num(a/b*60)+' MB'],['Estimated data per week',num(gb)+' GB'],['Weekly share of data cost','₦'+num(gb*d)],['Four weeks at the same pattern','₦'+num(4*gb*d)]);
      method='Divide the test megabytes by the minutes watched, then multiply by planned viewing minutes. Use 1,000 MB per GB and your own price per usable GB. The result allocates bundle cost to viewing. Bundle expiry, rounding and top-ups can change the cash you actually pay.';
      break;
    }
    case 'quota': {
      const minutes=a*1000/(b/10);
      results.push(['Data kwa saa moja',num(b*6)+' MB'],['Dakika zote zinazokadiriwa',num(minutes)],['Dakika kwa siku',num(minutes/c)]);
      method='Tunatumia GB 1 = MB 1,000. Gawa data uliyotenga kwa matumizi kwa dakika, kisha gawa dakika zote kwa idadi ya siku. Tumia kifaa na ubora uleule uliojaribu. Tenga kwanza data unayohitaji kwa shughuli nyingine.';
      break;
    }
    case 'line': {
      const need=b*c+d, margin=a-need;
      results.push(['Débit vidéo cumulé',num(b*c)+' Mbit/s'],['Débit total demandé',num(need)+' Mbit/s'],[margin<0?'Déficit estimé':'Marge estimée',num(Math.abs(margin))+' Mbit/s']);
      method='Multipliez le débit vidéo moyen par le nombre de flux et ajoutez les autres usages. Comparez le résultat à une mesure faite dans la pièce au même horaire. Une marge positive peut disparaître lors des pics de débit. Refaites un essai pendant le programme.';
      break;
    }
    case 'stalls': {
      if(b>60*a||d>60*c)invalid=true;
      const x=100*b/(60*a),y=100*d/(60*c);
      results.push(['Session A · time stalled',num(x)+'%'],['Session B · time stalled',num(y)+'%'],['B minus A',num(y-x)+' percentage points']);
      method='Time from the start to the end of each test, including stalls. Exclude deliberate pauses and time spent in menus. Divide stalled seconds by total elapsed seconds. A lower percentage means less time stalled in that sample. Repeat the comparison before attributing a cause.';
      break;
    }
    case 'clock': {
      const date=new Date(a+'T'+b+':00+03:00');
      if(!Number.isFinite(date.getTime()) || new Date(date.getTime()+3*3600000).toISOString().slice(0,10)!==a){invalid=true; break;}
      const stamp=zone=>new Intl.DateTimeFormat('en-GB',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(date);
      results.push(['Muqdisho',stamp('Africa/Mogadishu')],[article[6],stamp(article[5])],['UTC',stamp('UTC')]);
      method='Geli taariikhda iyo saacadda uu baahiyuhu ku sheegay waqtiga Muqdisho (UTC+3). Waxaan waqtigaas u beddelaynaa waqtiga magaalada kale iyadoo la adeegsanayo xeerarka aagga waqtiga ee taariikhda aad dooratay. Weydii baahiyaha haddii jadwalku uusan sheegin aagga waqtiga.';
      break;
    }
  }
  return {controls,results,method,invalid};
}
