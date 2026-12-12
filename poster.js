/* Petit Nom · affiche du prénom gagnant (« faire-part ») : dessin vectoriel sur canvas à n'importe quelle taille,
   formats téléphone (4:5) et impression A5 / A4 à 300 dpi, export PNG et PDF (une page, image JPEG pleine page).
   Toujours en couleurs claires (papier), quel que soit le thème de l'app. */
const PNPoster=(()=>{
const FMT={
 phone:{w:1080,h:1350,label:'Téléphone'},
 a5:{w:1748,h:2480,label:'A5',pt:[419.53,595.28],mm:'148 × 210 mm'},
 a4:{w:2480,h:3508,label:'A4',pt:[595.28,841.89],mm:'210 × 297 mm'}};
const C={paper:'#FDF6EC',paper2:'#FBEEDE',hollow:'#F6DFC3',ink:'#4A1F14',ink2:'#80402E',yes:'#C2343A',love:'#F28A1E',star:'#E7B04A',f:'#FFBD8A',m:'#FFD98C',x:'#F0C9A8'};
const P={cl:'M22 58a17 17 0 0 1 1-34 24 24 0 0 1 45-8 19 19 0 0 1 30 14 15 15 0 0 1-4 28z',st:'M12 1c1 6.2 4.8 10 11 11-6.2 1-10 4.8-11 11-1-6.2-4.8-10-11-11 6.2-1 10-4.8 11-11z',
 ht:'M12 21s-8.5-5.2-8.5-11.3A4.8 4.8 0 0 1 12 6.8a4.8 4.8 0 0 1 8.5 2.9C20.5 15.8 12 21 12 21z',mo:'M16 2a10 10 0 1 0 7 17A11.5 11.5 0 0 1 16 2z'};
const BOX={cl:[100,60],st:[24,24],ht:[24,24],mo:[24,24]};
const SANS='Nunito, ui-rounded, "SF Pro Rounded", system-ui, sans-serif',SERIF='Fraunces, "Iowan Old Style", Georgia, serif';
const MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
let paths=null;
async function fonts(){try{await Promise.all([document.fonts.load('900 100px Nunito'),document.fonts.load('800 40px Nunito'),document.fonts.load('700 40px Nunito'),document.fonts.load('italic 400 40px Fraunces')])}catch(e){}}
/* d = {name, sex:'f'|'m'|'x', meaning, origin, fete, births, total, full, by, date, duo} */
async function draw(d,fk){const F=FMT[fk]||FMT.phone,W=F.w,H=F.h,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
 await fonts();if(!paths)paths=Object.fromEntries(Object.entries(P).map(([k,v])=>[k,new Path2D(v)]));
 const u=W/1000,Hd=H/u;g.scale(u,u);g.textBaseline='alphabetic';
 const shape=(k,cx,cy,w,col,al=1,rot=0)=>{const[bw,bh]=BOX[k],s=w/bw;g.save();g.globalAlpha=al;g.translate(cx,cy);if(rot)g.rotate(rot);g.scale(s,s);g.translate(-bw/2,-bh/2);g.fillStyle=col;g.fill(paths[k]);g.restore()};
 const text=(t,x,y,font,col,track=0,align='center')=>{g.font=font;g.fillStyle=col;if('letterSpacing' in g){g.letterSpacing=track+'px';g.textAlign=align;g.fillText(t,x+(align==='center'?track/2:0),y);g.letterSpacing='0px';return}
  if(!track){g.textAlign=align;g.fillText(t,x,y);return}const ch=[...t],ws=ch.map(k=>g.measureText(k).width),tot=ws.reduce((a,b)=>a+b,0)+track*(ch.length-1);let px=align==='center'?x-tot/2:x;g.textAlign='left';ch.forEach((k,i)=>{g.fillText(k,px,y);px+=ws[i]+track})};
 const wrap=(t,max)=>{const w=t.split(' '),L=[];let l='';for(const m of w){const tt=l?l+' '+m:m;if(g.measureText(tt).width>max&&l){L.push(l);l=m}else l=tt}if(l)L.push(l);return L};
 const tint=d.sex==='f'?C.f:d.sex==='m'?C.m:C.x;
 /* papier + halo doux */
 g.fillStyle=C.paper;g.fillRect(0,0,1000,Hd);
 const rg=g.createRadialGradient(500,Hd*.42,40,500,Hd*.42,Hd*.75);rg.addColorStop(0,'rgba(255,255,255,.55)');rg.addColorStop(1,'rgba(251,238,222,0)');g.fillStyle=rg;g.fillRect(0,0,1000,Hd);
 /* semis d'étoiles très léger */
 let seed=7;const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;
 for(let i=0;i<40;i++){const x=70+rnd()*860,y=70+rnd()*(Hd*.7);if(y>Hd*.2&&(x>110&&x<890))continue;shape('st',x,y,8+rnd()*10,C.star,.28)}
 /* bande de nuages en bas */
 const m0=34;
 const by=Hd-60;
 shape('cl',150,by-70,420,C.hollow,1);shape('cl',860,by-60,380,C.hollow,1);shape('cl',520,by-25,520,tint,.95);shape('cl',90,by-5,300,tint,.75);shape('cl',930,by+5,300,C.paper2,1);
 
 shape('st',300,by-150,26,C.star,.9);shape('st',720,by-170,18,C.star,.8);shape('st',840,by-120,12,C.star,.7);shape('ht',190,by-150,22,C.yes,.85);
g.fillStyle=C.paper;g.fillRect(0,Hd-m0,1000,m0);g.fillRect(0,by-320,m0,Hd);g.fillRect(1000-m0,by-320,m0,Hd);
 /* cadre fin double + étoiles d'angle */
 const m1=34,m2=46;g.lineWidth=2.2;g.strokeStyle='rgba(128,64,46,.38)';g.strokeRect(m1,m1,1000-2*m1,Hd-2*m1);g.lineWidth=1;g.strokeStyle='rgba(128,64,46,.22)';g.strokeRect(m2,m2,1000-2*m2,Hd-2*m2);
 [[m1,m1],[1000-m1,m1],[m1,Hd-m1],[1000-m1,Hd-m1]].forEach(([x,y])=>{g.fillStyle=C.paper;g.beginPath();g.arc(x,y,13,0,7);g.fill();shape('st',x,y,22,C.star)});
 /* mobile de berceau */
 const top=Hd>1300?92:78,sc=Hd>1300?1:.86,mx=500;
 g.save();g.translate(mx,top);g.scale(sc,sc);g.translate(-mx,0);
 g.strokeStyle='rgba(128,64,46,.55)';g.lineWidth=2.4;g.lineCap='round';g.beginPath();g.moveTo(300,34);g.quadraticCurveTo(500,-6,700,34);g.stroke();
 g.beginPath();g.moveTo(500,14);g.lineTo(500,-2);g.stroke();g.fillStyle=C.yes;g.beginPath();g.arc(500,-6,7,0,7);g.fill();
 const items=[[330,96,'cl',88,tint],[415,138,'mo',40,C.star],[500,104,'ht',44,C.yes],[585,140,'st',42,C.love],[670,96,'cl',88,C.hollow]];
 items.forEach(([x,len,k,w,col])=>{const y0=34-Math.sin((x-300)/400*Math.PI)*20;g.strokeStyle='rgba(128,64,46,.4)';g.lineWidth=1.6;g.beginPath();g.moveTo(x,y0);g.lineTo(x,y0+len-(k==='cl'?22:20));g.stroke();shape(k,x,y0+len,w,col)});
 g.restore();
 /* textes : mesure d'abord, puis répartition verticale entre le mobile et les nuages */
 const tall=Hd>1300,y0=top+sc*200+36,yEnd=by-(tall?250:225);
 let fs=tall?230:200;g.font=`900 ${fs}px ${SANS}`;while(g.measureText(d.name).width>800&&fs>70){fs-=4;g.font=`900 ${fs}px ${SANS}`}
 let ms=tall?46:40,L=[];if(d.meaning){g.font=`italic 400 ${ms}px ${SERIF}`;L=wrap('« '+d.meaning+' »',700);if(L.length>2){ms=tall?38:34;g.font=`italic 400 ${ms}px ${SERIF}`;L=wrap('« '+d.meaning+' »',740)}if(L.length>4){L=L.slice(0,4);L[3]=L[3].replace(/\s*\S*$/,'')+' … »'}}
 const facts=[d.origin&&['ORIGINE',d.origin],d.fete&&['FÊTE',d.fete]].filter(Boolean);
 const hHead=22+28+fs*.86+fs*.24+(d.full&&d.full!==d.name?46:0),hMean=L.length?ms*1.1+(L.length-1)*ms*1.3:0,hFacts=facts.length?78:0;
 const gaps=[1,.8,1.15,1].slice(0,facts.length?4:3),free=Math.max(0,yEnd-y0-hHead-30-hMean-hFacts),gu=Math.min(free/gaps.reduce((a,b)=>a+b,0),tall?150:95);
 let y=y0+gu*gaps[0]*.6+22;
 shape('cl',160,y-30,96,C.hollow,.95);shape('cl',845,y-14,74,tint,.8);shape('st',215,y-62,16,C.star,.8);shape('st',790,y-50,12,C.star,.7);
 {const lab=d.duo?'NOTRE PRÉNOM':'MON PRÉNOM';g.font=`800 21px ${SANS}`;const tw=g.measureText(lab).width+7*lab.length,rw=tw+70,rh=48,ry=y-7-rh/2,rx=500-rw/2;
  g.fillStyle='#9E2A30';[[rx,1],[rx+rw,-1]].forEach(([ex,sg])=>{g.beginPath();g.moveTo(ex-sg*8,ry+12);g.lineTo(ex-sg*52,ry+12);g.lineTo(ex-sg*36,ry+12+rh/2);g.lineTo(ex-sg*52,ry+12+rh);g.lineTo(ex-sg*8,ry+12+rh);g.closePath();g.fill()});
  g.fillStyle='#7A1F24';[[rx,1],[rx+rw,-1]].forEach(([ex,sg])=>{g.beginPath();g.moveTo(ex,ry+rh);g.lineTo(ex-sg*8,ry+12+rh);g.lineTo(ex-sg*8,ry+rh);g.closePath();g.fill()});
  g.fillStyle=C.yes;g.beginPath();g.roundRect?g.roundRect(rx,ry,rw,rh,6):g.rect(rx,ry,rw,rh);g.fill();
  g.strokeStyle='rgba(253,246,236,.45)';g.lineWidth=1.2;g.setLineDash([5,5]);g.strokeRect(rx+7,ry+7,rw-14,rh-14);g.setLineDash([]);
  text(lab,500,y,`800 21px ${SANS}`,C.paper,7)}
 y+=28+fs*.86;text(d.name,500,y,`900 ${fs}px ${SANS}`,C.ink);y+=fs*.24;
 if(d.full&&d.full!==d.name){y+=40;text(d.full.toUpperCase(),500,y,`700 26px ${SANS}`,C.ink2,5);y+=6}
 y+=gu*gaps[1];g.strokeStyle='rgba(128,64,46,.35)';g.lineWidth=1.6;g.beginPath();g.moveTo(330,y);g.lineTo(478,y);g.moveTo(522,y);g.lineTo(670,y);g.stroke();shape('st',500,y,22,C.star);y+=30;
 if(L.length){y+=ms*1.1-ms*.25;L.forEach((l,i)=>text(l,500,y+i*ms*1.3,`italic 400 ${ms}px ${SERIF}`,C.ink));y+=(L.length-1)*ms*1.3}
 if(facts.length){const yf=y+gu*gaps[2]+20,cw=Math.min(280,840/facts.length),x0=500-cw*facts.length/2;
  facts.forEach(([l,v],i)=>{const cx=x0+cw*(i+.5);text(l,cx,yf,`800 16px ${SANS}`,C.ink2,4);let vs=30;g.font=`800 ${vs}px ${SANS}`;const two=v.includes(' et ')&&g.measureText(v).width>cw-24;if(two){const w=Math.max(...v.split(' et ').map((t,j)=>g.measureText(t+(j?'':' et')).width));if(w>cw-24)vs=Math.max(20,Math.floor(30*(cw-24)/w));g.font=`800 ${vs}px ${SANS}`}else while(g.measureText(v).width>cw-24&&vs>20){vs-=1;g.font=`800 ${vs}px ${SANS}`}
   if(two){const[p1,p2]=v.split(' et ');text(p1+' et',cx,yf+36,`800 ${vs}px ${SANS}`,C.ink);text(p2,cx,yf+36+vs*1.15,`800 ${vs}px ${SANS}`,C.ink)}else text(v,cx,yf+44,`800 ${vs}px ${SANS}`,C.ink);
   if(i){g.strokeStyle='rgba(128,64,46,.25)';g.lineWidth=1.4;g.beginPath();g.moveTo(x0+cw*i,yf-22);g.lineTo(x0+cw*i,yf+56);g.stroke()}});y=yf+56}
 const ySig=Math.min(by-(tall?205:185),y+gu*(gaps[3]||1)+40);
 /* signature */
 const dt=d.date||new Date(),ds=(dt.getDate()===1?'1er':dt.getDate())+' '+MOIS[dt.getMonth()]+' '+dt.getFullYear();
 const sig='Choisi le '+ds;
 text(sig,500,ySig,`italic 400 30px ${SERIF}`,C.ink2);{g.font=`italic 400 30px ${SERIF}`;const sw=g.measureText(sig).width/2+34;shape('ht',500-sw,ySig-10,20,C.yes,.85);shape('ht',500+sw,ySig-10,20,C.yes,.85)}
 {const lw=330,lh=84,lx=500-lw/2,ly=Hd-46-lh-14;g.save();g.shadowColor='rgba(74,31,20,.16)';g.shadowBlur=18;g.shadowOffsetY=4;g.fillStyle=C.paper;g.beginPath();g.roundRect?g.roundRect(lx,ly,lw,lh,lh/2):g.rect(lx,ly,lw,lh);g.fill();g.restore();
  g.strokeStyle='rgba(128,64,46,.28)';g.lineWidth=1.4;g.beginPath();g.roundRect?g.roundRect(lx+6,ly+6,lw-12,lh-12,(lh-12)/2):g.rect(lx+6,ly+6,lw-12,lh-12);g.stroke();
  const fz=36;g.font=`900 ${fz}px ${SANS}`;if('letterSpacing' in g)g.letterSpacing='-1px';const ww=g.measureText('petit nom.').width;if('letterSpacing' in g)g.letterSpacing='0px';
  const mw=fz*1.5,tot=mw+10+ww,x0=500-tot/2,cy=ly+lh/2;
  shape('cl',x0+mw/2,cy-1,mw,C.m);shape('ht',x0+fz*.47+fz*.28,cy+fz*.05,fz*.56,C.yes);
  g.font=`900 ${fz}px ${SANS}`;g.fillStyle=C.ink;g.textAlign='left';if('letterSpacing' in g)g.letterSpacing='-1px';const wp=g.measureText('petit nom').width;g.fillText('petit nom',x0+mw+10,cy+fz*.36);g.fillStyle=C.love;g.fillText('.',x0+mw+10+wp,cy+fz*.36);if('letterSpacing' in g)g.letterSpacing='0px'}
 return c}
function blob(c,type,q){return new Promise(r=>c.toBlob(r,type,q))}
/* PDF d'une page : l'image JPEG remplit la page (A5 ou A4) */
async function pdf(c,fk,title){const F=FMT[fk],jb=new Uint8Array(await (await blob(c,'image/jpeg',.95)).arrayBuffer()),[pw,ph]=F.pt;
 const enc=new TextEncoder(),parts=[],offs=[];let len=0;const put=x=>{const b=typeof x==='string'?enc.encode(x):x;parts.push(b);len+=b.length};
 const esc=s=>String(s).replace(/[\\()]/g,'\\$&').replace(/[^\x20-\x7E]/g,'');
 put('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');const obj=(n,body)=>{offs[n]=len;put(n+' 0 obj\n');body();put('\nendobj\n')};
 obj(1,()=>put('<< /Type /Catalog /Pages 2 0 R >>'));
 obj(2,()=>put('<< /Type /Pages /Kids [3 0 R] /Count 1 >>'));
 obj(3,()=>put(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`));
 obj(4,()=>{put(`<< /Type /XObject /Subtype /Image /Width ${c.width} /Height ${c.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jb.length} >>\nstream\n`);put(jb);put('\nendstream')});
 const cs=`q ${pw} 0 0 ${ph} 0 0 cm /Im0 Do Q`;obj(5,()=>put(`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`));
 obj(6,()=>put(`<< /Title (${esc(title||'Petit Nom')}) /Producer (petit nom.) >>`));
 const xref=len;put('xref\n0 7\n0000000000 65535 f \n'+[1,2,3,4,5,6].map(n=>String(offs[n]).padStart(10,'0')+' 00000 n \n').join(''));
 put(`trailer\n<< /Size 7 /Root 1 0 R /Info 6 0 R >>\nstartxref\n${xref}\n%%EOF`);
 return new Blob(parts,{type:'application/pdf'})}
return{FMT,draw,blob,pdf}})();
