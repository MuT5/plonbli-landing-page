'use strict';
const $=id=>document.getElementById(id);
const modes={sign:'Tabliczka',flyer:'Ulotka',list:'Cennik',tags:'Cenowki'};
const initial=()=>({version:1,mode:'sign',mono:false,blank:false,art:'field',name:'',products:'',place:'',qr:'home',rows:[['',''],['',''],['','']]});
let state=initial(),xml='',timer,qr='',issues=[],dirty=false;
let showingExample=false;
const orchardExample={
 ...initial(),art:'03',name:'Sad pod Lipą',
 products:'Szare renety na szarlotkę, gruszki konferencje i świeżo tłoczony sok jabłkowy.',
 place:'W soboty od 8 do 12 na targu pod ratuszem, przy stoisku nr 3.',
 rows:[
  ['Szara reneta','6 zł/kg'],['Jabłka ligol','5 zł/kg'],
  ['Gruszki konferencje','8 zł/kg'],['Śliwki węgierki','7 zł/kg'],
  ['Sok jabłkowy','12 zł/l'],['Suszone jabłka','9 zł/100 g']
 ]
};
const home='https://odswoich.pl';
const msg=s=>{clearTimeout(timer);$('feedback').textContent=s;timer=setTimeout(()=>$('feedback').textContent='',3500)};
const keys=['name','products','place','qr','art'];
function proof(v){document.body.classList.toggle('proof',v);$('edit').setAttribute('aria-pressed',!v);$('proof').setAttribute('aria-pressed',v);window.scrollTo(0,0)}
function buildRows(){
 $('items').replaceChildren();
 state.rows.forEach((row,i)=>{
  let group=document.createElement('div');group.className='price';
  row.forEach((v,j)=>{
   const el=document.createElement('input');el.id=(j?'amt':'prod')+i;el.maxLength=j?20:52;el.placeholder=j?'8 zł/kg':'Nazwa produktu';el.value=v;
   el.setAttribute('aria-label',(j?'Cena z jednostką':'Produkt')+' '+(i+1));el.autocomplete='off';
   el.oninput=()=>{state.rows[i][j]=el.value;changed()};group.append(el)
  });
  const rm=document.createElement('button');rm.setAttribute('aria-label','Usuń pozycję '+(i+1));rm.title='Usuń pozycję';rm.textContent='×';
  rm.onclick=()=>{state.rows.splice(i,1);if(!state.rows.length)state.rows=[['','']];buildRows();changed()};group.append(rm);$('items').append(group)
 });
 $('add').disabled=state.rows.length===6;
 $('rCount').textContent=state.rows.length+' / 6'
}
function apply(st){
 state=st;
 for(const id of keys)$(id).value=st[id];
 $('blank').checked=st.blank;buildRows();update()
}
function changed(){dirty=true;update()}
function dest(){
 qr=state.qr==='home'?brandQR(home):'';
 $('destination').textContent=qr?'Kod prowadzi do strony głównej odswoich.pl.':'Na wydruku pozostanie adres odswoich.pl.';
}
const neat=s=>s.trim().replace(/\s+/gu,' ').normalize('NFC');
function linesFor(text,f,w,sz,sp=0){
 const F=resources.fonts[f],scale=sz/F.units;
 const result=[];let row=[],len=0;
 const add=()=>{result.push({row,w:Math.max(0,len-sp)});row=[];len=0};
 for(let word of neat(text).replace(/(^|\s)([aiouwz])\s/giu,'$1$2\u00a0').split(' ')){
  const gl=Array.from(word,c=>{let k=F.map[c.codePointAt(0)];if(k==null){issues.push('Zastąp nietypowy znak „'+c+'”. Użyj zwykłych liter, cyfr lub znaków interpunkcyjnych.');k=F.fallback}return F.glyphs[k]});
  const gap=F.glyphs[F.map[32]],gapW=gap[0]*scale+sp;
  const dx=gl.reduce((width,g)=>width+g[0]*scale+sp,0);
  if(row.length&&len+dx+gapW-sp>w)add();
  if(row.length){row.push(gap);len+=gapW}
  row.push(...gl);len+=dx
 }
 if(row.length)add();return result
}
function draw(project=state){
 const mono=project.mono,ink=mono?'#000':'#223A28',olive=mono?'#000':'#4D6732',rule=mono?'#999':'#A6B799',gold=mono?'#222':'#DEA522',blank=project.blank,code=!!qr;
 let a=['<svg xmlns="http://www.w3.org/2000/svg" width="210mm" height="297mm" viewBox="0 0 2100 2970" role="img" aria-label="Wydruk A4, Od Swoich.pl"><title>Od Swoich.pl</title>'];
 function rect(x,y,w,h,c){a.push('<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>')}
 function logo(x,y,w){const z=w/(1629.99694-96);a.push('<g transform="translate('+x+' '+y+') scale('+z+') translate(-48 -48)">'+resources[mono?'black':'color']+'</g>')}
 function block(text,x,y,w,h,max,face='B',col=ink,align='start',num=3,space=0){
  if(!text.trim())return;
  let rows,sz=max;
  for(;sz>=17;sz--){
   rows=linesFor(text,face,w,sz,space);
   if(rows.length<=num&&rows.length*sz*1.22<=h&&rows.every(r=>r.w<=w))break
  }
  if(sz<17){issues.push('Tekst jest za długi. Skróć go lub rozdziel długie wyrazy.');return}
  const scale=sz/resources.fonts[face].units;
  rows.forEach((line,i)=>{
   let xx=x+(align==='end'?w-line.w:align==='middle'?(w-line.w)/2:0);
   let yy=y+h/2+sz*(.345+1.22*(i-(rows.length-1)/2));
   a.push('<g fill="'+col+'" transform="translate('+xx+' '+yy+') scale('+scale+' '+(-scale)+')">');
   let off=0;
   for(const g of line.row){if(g[1])a.push('<path transform="translate('+off+' 0)" d="'+g[1]+'"/>');off+=g[0]+space/scale}
   a.push('</g>')
  })
 }
 function codeAt(x,y,w){if(code)a.push(qr.replace('<svg ','<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+w+'" '))}
 function writing(x,y,w,h,n){for(let i=1;i<=n;i++)rect(x,y+h*i/n,w,2.7,rule)}
 const value=id=>blank?'':project[id].trim();
 let name=value('name'),products=value('products'),place=value('place');
 let records=blank?[]:project.rows.filter(r=>r.some(x=>x.trim()));
 rect(0,0,2100,2970,'#fff');
 if(project.mode==='flyer'){
  // One A4 sheet, quartered at 105 mm and 148.5 mm. Only the crop marks
  // occupy the margins; no part of the text or QR touches the cut.
  for(const x of [44,1025,2006])rect(x,1484,50,2,rule);
  for(const y of [44,1460,2876])rect(1049,y,2,50,rule);
  for(let i=0;i<4;i++){
   const x=(i%2)*1050, y=Math.floor(i/2)*1485;
   a.push('<g transform="translate('+x+' '+y+')">');
   logo(80,87,540);
   if(!mono && project.art==='field'){
    a.push('<g transform="translate(714 57) scale(.28) translate(-200 -205)">'+resources.field+'</g>');
   }else if(!mono&&resources.art[project.art]){
    a.push('<image x="780" y="41" width="192" height="192" href="'+resources.art[project.art]+'"/>');
   }
   rect(80,249,890,4,gold);
   if(name)block(name,80,274,890,205,83,'S',ink,'start',3);
   else writing(80,279,890,165,2);
   block('ZNAJDZIESZ U NAS',80,508,890,60,31,'B',olive,'start',1,2.4);
   if(products)block(products,80,571,890,250,59,'B',ink,'start',5);
   else writing(80,554,890,246,3);
   block('KONTAKT I ODBIÓR',80,853,890,60,31,'B',olive,'start',1,2.4);
   if(place)block(place,80,913,890,178,42,'R',ink,'start',4);
   else writing(80,902,890,157,2);
   rect(80,1124,890,4,gold);
   const maxw=code?604:890;
   block('Dobre jedzenie zbliża ludzi.',80,1161,maxw,135,49,'S',ink,'start',2);
   block('odswoich.pl',80,1296,maxw,77,40,'B',olive,'start',1);
   codeAt(721,1150,252);
   a.push('</g>');
  }
 }else if(project.mode==='tags'){
  const W=923,H=894;
  for(let i=0;i<6;i++){
   let x=112+(i%2)*953,y=113+Math.floor(i/2)*925;
   a.push('<g transform="translate('+x+' '+y+')">');
   for(const u of [0,W])for(const v of [0,H]){
    rect(u===0?-14:u+2,v-1,12,2,rule);rect(u-1,v===0?-14:v+2,2,12,rule)
   }
   const [prod,price]=records[i]||['',''];logo(39,44,460);
   block('odswoich.pl',540,49,342,80,40,'B',olive,'end',1);
   rect(39,172,845,5,gold);
   if(name)block(name,40,190,843,121,45,'B',olive,'start',2);
   else writing(40,200,835,82,1);
   if(prod)block(prod,40,311,844,193,85,'S',ink,'start',2);
   else writing(40,326,835,134,1);
   const maxw=code?505:837;
   if(price)block(price,39,511,maxw,250,104,'B',ink,'start',2);
   else writing(40,558,maxw-10,134,1);
   if(!price.trim())block('CENA Z JEDNOSTKĄ',40,718,maxw,61,29,'B',olive,'start',1,1.6);
   codeAt(559,519,322);
   if(price.trim())block('Od Swoich.pl',40,772,maxw,61,31,'B',olive,'start',1);
   a.push('</g>')
  }
 }else{
  logo(132,133,984);
  if(!mono && project.art==='field'){
   a.push('<g transform="translate(1445 60) scale(0.60) translate(-200 -205)">'+resources.field+'</g>')
  }else if(!mono&&resources.art[project.art]){
   a.push('<image x="1550" y="52" width="400" height="400" href="'+resources.art[project.art]+'"/>')
  }else block('PROJEKT SPOŁECZNY',1220,165,742,120,44,'B',olive,'end',1,3.8);
  rect(130,447,1840,7,gold);
  const title=(s,y)=>block(s,134,y,1840,85,51,'B',olive,'start',1,5.2);
  if(project.mode==='sign'){
   title('NASZE GOSPODARSTWO',517);
   if(name)block(name,126,616,1845,420,202,'S',ink,'start',3);
   else writing(134,595,1829,399,2);
   title('DZIŚ U NAS',1103);
   if(products)block(products,131,1211,1837,517,145,'B',ink,'start',5);
   else writing(134,1171,1829,528,3);
   title('GDZIE NAS ZNALEŹĆ',1818);
   if(place)block(place,130,1916,1840,351,102,'B',ink,'start',4);
   else writing(134,1884,1829,347,2)
  }else{
   if(name)block(name,126,505,1844,268,138,'S',ink,'start',2);
   else writing(134,535,1829,187,1);
   title('DZISIAJ NA STOISKU',809);
   block('CENA',1360,809,603,85,51,'B',olive,'end',1,5.2);
   for(let i=0;i<6;i++){
    let y=940+i*182;rect(132,y,1836,2.8,rule);
    let [pr,amt]=records[i]||['',''];
    block(pr,130,y+10,1185,164,92,'B',ink,'start',2);
    block(amt,1350,y+10,614,164,85,'B',olive,'end',2);
   }
   rect(132,2032,1836,2.8,rule);
   if(place)block(place,130,2070,1840,219,74,'R',ink,'start',3);
   else writing(134,2044,1829,187,1)
  }
  rect(130,2350,1840,7,gold);
  const wid=code?1360:1840;
  block('Dobre jedzenie zbliża ludzi.',130,2421,wid,137,84,'S',ink,'start',1);
  block('odswoich.pl',132,2586,wid,109,77,'B',olive,'start',1);
  block('Łączymy miasto i wieś.',135,2736,wid,89,51,'R',ink,'start',1);
  codeAt(1552,2407,421)
 }
 a.push('</svg>');
 return a.join('');
}
function update(){
 const s=state;
 for(let b of document.querySelectorAll('[data-mode]'))b.setAttribute('aria-pressed',s.mode===b.dataset.mode);
 $('mono').setAttribute('aria-pressed',s.mono);$('color').setAttribute('aria-pressed',!s.mono);
 const hasProse=s.mode==='sign'||s.mode==='flyer';
 $('fields').hidden=s.blank;$('rows').hidden=hasProse;$('prose').hidden=!hasProse;
 $('location').hidden=s.mode==='tags';
 $('style').hidden=s.mono||s.mode==='tags';
 document.querySelector('label[for="products"]').textContent=s.mode==='flyer'?'Znajdziesz u nas':'Dziś u nas';
 $('title').textContent={sign:'Twoje stoisko',flyer:'Ulotka gospodarstwa',list:'Oferta i ceny',tags:'Etykiety do wycięcia'}[s.mode];
 $('format').textContent=s.mode==='tags'?'A4 • 6 cenówek':s.mode==='flyer'?'A4 • 4 ulotki A6':'A4 • 210 × 297 mm';
 $('use').textContent=s.mode==='tags'?'Wytnij po znacznikach. Niewypełnione cenówki możesz uzupełnić ręcznie.':'Ceny wpisuj razem z jednostką, np. 8 zł/kg. Te same wpisy trafią na cenówki.';
 for(const id of ['name','products','place'])$(id==='place'?'acount':id==='name'?'ncount':'pcount').textContent=$(id).value.length+' / '+$(id).maxLength;
 issues=[];dest();xml=draw();$('sheet').innerHTML=xml;
 const issue=issues[0]||'';
 $('errors').textContent=issue;$('errors').hidden=!issue;
 document.body.classList.toggle('invalid',!!issue);
 $('output').textContent=issue||(s.mode==='flyer'?'Drukuj w skali 100% na A4. Przetnij arkusz na cztery części wzdłuż znaczników.':s.mode==='tags'?'Arkusz A4 do wycięcia. Puste pola można uzupełnić ręcznie.':'PDF w formacie A4. PNG ma 2480 × 3508 pikseli.');
 for(const id of ['pdf','print','png'])$(id).disabled=!!issue
}
function download(data,ext){
 const url=URL.createObjectURL(data),a=document.createElement('a');
 a.href=url;a.download='OdSwoich-'+modes[state.mode]+(state.mono?'-mono':'')+'.'+ext;document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),40000)
}
function confirmReplace(){return !dirty||confirm('Zastąpić bieżące wpisy? Niezapisane zmiany zostaną utracone.')}
function validate(st){
 if(!st||st.version!==1||!Object.hasOwn(modes,st.mode)||!['field','01','03','04','none'].includes(st.art)||!['home','off'].includes(st.qr))return false;
 if(!['blank','mono'].every(k=>typeof st[k]==='boolean'))return false;
 if(!keys.every(k=>typeof st[k]==='string'&&st[k].length<=($(k).maxLength||160)))return false;
 return Array.isArray(st.rows)&&st.rows.length<=6&&st.rows.length>0&&st.rows.every(pair=>Array.isArray(pair)&&pair.length===2&&pair.every((s,i)=>typeof s==='string'&&s.length<=(i?20:52)))
}
for(const k of keys)$(k).oninput=()=>{state[k]=$(k).value;changed()};
$('blank').onchange=()=>{state.blank=$('blank').checked;changed()};
$('add').onclick=()=>{if(state.rows.length<6){state.rows.push(['','']);buildRows();changed();$('prod'+(state.rows.length-1)).focus()}};
for(const b of document.querySelectorAll('[data-mode]'))b.onclick=()=>{state.mode=b.dataset.mode;update()};
for(const k of ['mono','color'])$(k).onclick=()=>{state.mono=k==='mono';changed()};
// The example has a separate preview. Never load sample data into the
// project, the editable fields, or the document used for downloads.
function showExample(open){
 if(showingExample===open)return;
 showingExample=open;
 document.body.classList.toggle('example-open',open);
 document.querySelector('.panel').inert=open;
 for(const id of ['clear','load','save','proof'])$(id).disabled=open;
 $('exampleNotice').hidden=!open;
 $('sample').setAttribute('aria-expanded',String(open));
 proof(open);
 if(open){
  const example={...orchardExample,mode:state.mode};
  const details=['list','tags'].includes(example.mode)
   ?example.rows.map(row=>row.join(': ')).join(', '):example.products;
  const location=example.mode==='tags'?'':example.place;
  qr=brandQR(home);
  issues=[];
  $('sheet').innerHTML=draw(example);
  $('sheet').querySelector('svg').setAttribute('aria-label',
   'Przykładowy wydruk. '+example.name+'. '+details+' '+location);
  $('closeExample').focus({preventScroll:true});
 }else{
  update();
  $('sample').focus({preventScroll:true});
  $('sample').scrollIntoView({block:'nearest'});
 }
}
$('sample').onclick=()=>showExample(true);
$('closeExample').onclick=()=>showExample(false);
document.addEventListener('keydown',event=>{
 if(showingExample&&event.key==='Escape'){event.preventDefault();showExample(false)}
});
$('proof').onclick=()=>proof(true);
$('edit').onclick=()=>showingExample?showExample(false):proof(false);
$('clear').onclick=()=>{if(confirmReplace()){apply({...initial(),mode:state.mode,mono:state.mono});dirty=false;proof(false)}};
$('help').onclick=()=>{$('guide').hidden=!$('guide').hidden;$('help').setAttribute('aria-expanded',!$('guide').hidden);if(!$('guide').hidden)$('guide').scrollIntoView({block:'nearest'})};
$('save').onclick=()=>{download(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),'json');dirty=false;msg('Projekt do edycji zapisano jako plik JSON.')};
$('load').onclick=()=>$('file').click();
$('file').onchange=async e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return;
 try{if(f.size>40000)throw Error();const v=JSON.parse(await f.text());if(!validate(v))throw Error();
  if(!confirmReplace())return;
  let next=initial();for(const k of Object.keys(next))next[k]=v[k];apply(next);dirty=false;proof(false);msg('Wczytano projekt.')}
 catch{msg('Wybierz plik JSON zapisany w tym generatorze.')}
};
async function get(id,make){
 if(showingExample||issues.length)return;
 const b=$(id),label=b.textContent;b.disabled=true;b.textContent='Zapisywanie…';
 try{download(await make(xml),id)}catch(err){console.error(err);msg('Eksport się nie udał. Wybierz Drukuj i zapisz jako PDF.')}
 finally{b.textContent=label;b.disabled=!!issues.length}
}
$('pdf').onclick=()=>get('pdf',svg=>marketPDF(svg));
$('png').onclick=()=>get('png',async svg=>{
 const src=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));
 try{
 const im=new Image();im.src=src;await im.decode();
 const cv=document.createElement('canvas');cv.width=2480;cv.height=3508;
 cv.getContext('2d').drawImage(im,0,0,2480,3508);
 return await new Promise((ok,fail)=>cv.toBlob(b=>b?ok(b):fail(),'image/png'))
 }finally{URL.revokeObjectURL(src)}
});
$('print').onclick=()=>{if(!showingExample&&!issues.length)window.print()};
const formats = new Map([['ulotka','flyer'],['tabliczka','sign'],['cenowki','tags'],['cennik','list']]);
state.mode=formats.get(new URLSearchParams(location.search).get('format'))??'sign';
apply(state);
