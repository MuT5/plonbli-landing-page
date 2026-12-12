/* Od Swoich.pl | A4. Wektorowy skład przygotowanych szablonów SVG, bez połączenia z siecią. */
;(() => {
  'use strict';
  const enc = new TextEncoder();
  const bytes = s => enc.encode(s);
  function n(v) {
    if (!Number.isFinite(v) || Math.abs(v)>1e8) throw new Error('Niepoprawne współrzędne w projekcie.');
    return String(+v.toFixed(7));
  }
  const numbers = /[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/g;
  const getNumbers = s => (s.match(numbers)||[]).map(Number);
  const op = (list,key) => list.map(n).join(' ')+' '+key;
  const val = (node,key,def=0) => node.hasAttribute(key)?parseFloat(node.getAttribute(key)):def;
  const move = (x,y) => op([1,0,0,1,x,y],'cm');
  const scale = (x,y) => op([x,0,0,y,0,0],'cm');
  function paint(value) {
    let col = value.trim().toLowerCase();
    if (col==='black') col='#000000';
    if (col==='white') col='#ffffff';
    if (/^#[0-9a-f]{3}$/.test(col)) col='#'+col.slice(1).split('').map(v=>v+v).join('');
    if (!/^#[0-9a-f]{6}$/.test(col)) throw new Error('Nieobsługiwany kolor w projekcie.');
    const rgb = col.slice(1).match(/../g).map(v=>parseInt(v,16)/255);
    return rgb[0]===rgb[1] && rgb[0]===rgb[2] ? n(rgb[0])+' g' : op(rgb,'rg');
  }
  function transform(s) {
    let lines=[];
    for(const entry of s.matchAll(/([A-Za-z]+)\s*\(([^)]*)\)/g)) {
      const [x,y,z,...more] = getNumbers(entry[2]);
      switch (entry[1]) {
        case 'translate': lines.push(move(x,y??0)); break;
        case 'scale': lines.push(scale(x,y??x)); break;
        case 'matrix': lines.push(op([x,y,z,...more],'cm')); break;
        case 'rotate': {
          const a = x*Math.PI/180, c=Math.cos(a), t=Math.sin(a);
          if (y!=null) lines.push(move(y,z));
          lines.push(op([c,t,-t,c,0,0],'cm'));
          if (y!=null) lines.push(move(-y,-z));
          break;
        }
        default: throw new Error('Nieobsługiwana transformacja w projekcie.');
      }
    }
    return lines.join('\n');
  }
  const segment = new RegExp(numbers.source+'|[a-zA-Z]','g');
  const length = {M:2,L:2,H:1,V:1,C:6,S:4,Q:4,T:2,Z:0};
  function path(d) {
    const tokens=d.match(segment)||[], lines=[];
    let i=0,x=0,y=0,ox=0,oy=0,ctrlX=0,ctrlY=0,last='',cmd='';
    while(i<tokens.length){
      if (/^[A-Za-z]$/.test(tokens[i])) cmd=tokens[i++];
      const k=cmd.toUpperCase(), arity=length[k], rel=cmd!==k;
      if (arity===undefined || i+arity>tokens.length) throw new Error('Nieobsługiwany fragment krzywej SVG.');
      const a=[];
      for(let j=0;j<arity;j++) a.push(+tokens[i++]+(rel?((k==='V'||j%2)?y:x):0));
      switch (k){
        case 'Z': lines.push('h');x=ox;y=oy;cmd='';break;
        case 'M': x=ox=a[0];y=oy=a[1];lines.push(op(a,'m'));cmd=rel?'l':'L';break;
        case 'L': case 'H': case 'V':
          x=k==='V'?x:a[0];y=k==='H'?y:k==='V'?a[0]:a[1];lines.push(op([x,y],'l'));break;
        case 'S': case 'C':
          if (k==='S') a.unshift(...(last==='S'||last==='C'?[2*x-ctrlX,2*y-ctrlY]:[x,y]));
          lines.push(op(a,'c'));ctrlX=a[2];ctrlY=a[3];x=a[4];y=a[5];break;
        case 'T': case 'Q':
          if (k==='T') a.unshift(...(last==='T'||last==='Q'?[2*x-ctrlX,2*y-ctrlY]:[x,y]));
          [ctrlX,ctrlY]=a;
          lines.push(op([(x+2*ctrlX)/3,(y+2*ctrlY)/3,(a[2]+2*ctrlX)/3,(a[3]+2*ctrlY)/3,a[2],a[3]],'c'));
          x=a[2];y=a[3];break;
      }
      last=k;
    }
    return lines.join('\n');
  }
  function rectangle(node) {
    const x=val(node,'x'),y=val(node,'y'),w=val(node,'width'),h=val(node,'height');
    const a=Math.min(w/2,val(node,'rx',val(node,'ry'))), b=Math.min(h/2,val(node,'ry',val(node,'rx')));
    if (!a||!b) return op([x,y,w,h],'re');
    const X=x+w,Y=y+h,k=1-4*(Math.SQRT2-1)/3,p=a*k,q=b*k;
    return [
      op([x+a,y],'m'),op([X-a,y],'l'),op([X-p,y,X,y+q,X,y+b],'c'),
      op([X,Y-b],'l'),op([X,Y-q,X-p,Y,X-a,Y],'c'),op([x+a,Y],'l'),
      op([x+p,Y,x,Y-q,x,Y-b],'c'),op([x,y+b],'l'),op([x,y+q,x+p,y,x+a,y],'c'),'h'
    ].join('\n');
  }
  async function photo(data) {
    if(!/^data:image\/(?:webp|jpeg|jpg|png);base64,/i.test(data)) throw new Error('Ilustracja musi być osadzona w projekcie.');
    const img = new Image();img.src=data;await img.decode();
    const w=img.naturalWidth,h=img.naturalHeight;
    const c=document.createElement('canvas');c.width=w;c.height=h;
    const g=c.getContext('2d',{alpha:false});
    g.fillStyle='#fff';g.fillRect(0,0,w,h);g.drawImage(img,0,0);
    const blob=await new Promise(resolve=>c.toBlob(resolve,'image/jpeg',.965));
    if(!blob || blob.type!=='image/jpeg') throw new Error('Błąd odczytu ilustracji.');
    return {w,h,bytes:new Uint8Array(await blob.arrayBuffer())};
  }
  const repr=s=>'<FEFF'+Array.from(s,c=>c.charCodeAt(0).toString(16).padStart(4,'0')).join('')+'>';
  window.marketPDF=async function(svgString) {
    const xml=new DOMParser().parseFromString(svgString,'image/svg+xml'),root=xml.documentElement;
    if(root.localName!=='svg'||xml.querySelector('parsererror')) throw new Error('Nie można odczytać układu tabliczki.');
    const width=210*72/25.4, height=297*72/25.4;
    const log=['q',op([width/2100,0,0,-height/2970,0,height],'cm')], photos=[], geometries=new Map();
    function draw(el,fill='#000',rule='nonzero') {
      const tag=el.localName;
      if(['title','desc','metadata','defs'].includes(tag)||el.getAttribute('display')==='none') return;
      const style=el.style;
      fill=style?.fill||el.getAttribute('fill')||fill;
      rule=style?.fillRule||el.getAttribute('fill-rule')||rule;
      const tx=el.getAttribute('transform');
      log.push('q');
      if(tx)log.push(transform(tx));
      if(tag==='svg'||tag==='g') {
        if(tag==='svg' && el!==root){
          const x=val(el,'x'),y=val(el,'y'),[left,top,vw,vh]=getNumbers(el.getAttribute('viewBox')||'');
          const w=val(el,'width',vw),h=val(el,'height',vh);
          if (el.getAttribute('overflow')!=='visible') log.push(op([x,y,w,h],'re W n'));
          if (vw && vh) {
            const uniform=Math.min(w/vw,h/vh);
            const [sx,sy]=el.getAttribute('preserveAspectRatio')==='none'?[w/vw,h/vh]:[uniform,uniform];
            log.push(op([sx,0,0,sy,x+(w-vw*sx)*.5-sx*left,y+(h-vh*sy)*.5-sy*top],'cm'));
          } else log.push(move(x,y));
        }
        for(const child of el.children)draw(child,fill,rule);
      } else if(tag==='path'||tag==='rect') {
        if(fill!=='none') {
          const d=el.getAttribute('d')||'';
          if(tag==='path' && d && !geometries.has(d)) geometries.set(d,path(d));
          if(tag==='rect'||d) log.push(paint(fill),tag==='rect'?rectangle(el):geometries.get(d),rule==='evenodd'?'f*':'f');
        }
      } else if(tag==='image') {
        const data=el.getAttribute('href')||el.getAttribute('xlink:href')||'';
        let id=photos.indexOf(data);
        if(id===-1) id=photos.push(data)-1;
        const x=val(el,'x'),y=val(el,'y'),w=val(el,'width'),h=val(el,'height');
        log.push(op([w,0,0,-h,x,y+h],'cm'),'/I'+id+' Do');
      } else throw new Error('Nieobsługiwany element tabliczki: '+tag);
      log.push('Q');
    }
    draw(root);log.push('Q');
    let body=bytes(log.join('\n')+'\n'),filter='';
    if(typeof CompressionStream==='function') {
      const pipe=new Blob([body]).stream().pipeThrough(new CompressionStream('deflate'));
      body=new Uint8Array(await new Response(pipe).arrayBuffer());filter=' /Filter /FlateDecode';
    }
    const chunks=[],offsets=[0];let cursor=0;
    function put(v){const b=typeof v==='string'?bytes(v):v;chunks.push(b);cursor+=b.length;}
    function object(s,data){
      const id=offsets.length;offsets.push(cursor);put(id+' 0 obj\n');
      if(data){put('<< '+s+' /Length '+data.length+' >>\nstream\n');put(data);put('\nendstream');}
      else put(s);
      put('\nendobj\n');
    }
    put('%PDF-1.5\n%\u00ff\u00ed\u00ea\u00f8\n');
    object('<< /Type /Catalog /Pages 2 0 R >>');
    object('<< /Type /Pages /Count 1 /Kids [3 0 R] >>');
    const resources=photos.map((_,i)=>'/I'+i+' '+(6+i)+' 0 R').join(' ');
    object('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+n(width)+' '+n(height)+'] /Contents 4 0 R /Resources << /XObject << '+resources+' >> >> >>');
    object(filter,body);
    object('<< /Title '+repr('Od Swoich.pl | Materiały na targ')+' /Author '+repr('Od Swoich.pl')+' >>');
    for (const data of photos){
      const img=await photo(data);
      object('/Type /XObject /Subtype /Image /ColorSpace /DeviceRGB /BitsPerComponent 8 /Width '+img.w+' /Height '+img.h+' /Filter /DCTDecode',img.bytes);
    }
    const start=cursor;
    put('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');
    for (let i=1;i<offsets.length;i++)put(String(offsets[i]).padStart(10,'0')+' 00000 n \n');
    put('trailer\n<< /Size '+offsets.length+' /Root 1 0 R /Info 5 0 R >>\nstartxref\n'+start+'\n%%EOF\n');
    return new Blob(chunks,{type:'application/pdf'});
  };
})();
