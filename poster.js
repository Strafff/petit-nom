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
/* d = {name, sex:'f'|'m'|'x', meaning, origin, fete, full, duo, date} · v3.1 « Arche douce » façon faire-part */
async function draw(d,fk){const F=FMT[fk]||FMT.phone,W=F.w,H=F.h,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
 await fonts();if(!paths)paths=Object.fromEntries(Object.entries(P).map(([k,v])=>[k,new Path2D(v)]));
 const u=W/1000,Hd=H/u;g.scale(u,u);g.textBaseline='alphabetic';const RR=!!g.roundRect;
 const shape=(k,cx,cy,w,col,al=1,rot=0)=>{const[bw,bh]=BOX[k],s=w/bw;g.save();g.globalAlpha=al;g.translate(cx,cy);if(rot)g.rotate(rot);g.scale(s,s);g.translate(-bw/2,-bh/2);g.fillStyle=col;g.fill(paths[k]);g.restore()};
 const text=(t,x,y,font,col,track=0,align='center')=>{g.font=font;g.fillStyle=col;if('letterSpacing' in g){g.letterSpacing=track+'px';g.textAlign=align;g.fillText(t,x+(align==='center'?track/2:0),y);g.letterSpacing='0px';return}
  if(!track){g.textAlign=align;g.fillText(t,x,y);return}const ch=[...t],ws=ch.map(k=>g.measureText(k).width),tot=ws.reduce((a,b)=>a+b,0)+track*(ch.length-1);let px=align==='center'?x-tot/2:align==='right'?x-tot:x;g.textAlign='left';ch.forEach((k,i)=>{g.fillText(k,px,y);px+=ws[i]+track})};
 const tw=(t,font,track=0)=>{g.font=font;return g.measureText(t).width+track*[...t].length};
 const wrap=(t,max)=>{const w=t.split(' '),L=[];let l='';for(const m of w){const tt=l?l+' '+m:m;if(g.measureText(tt).width>max&&l){L.push(l);l=m}else l=tt}if(l)L.push(l);return L};
 const tint=d.sex==='f'?C.f:d.sex==='m'?C.m:C.x,GOLD='#C9A46A';
 let seed=11;const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;
 /* papier + grain très fin */
 g.fillStyle=C.paper2;g.fillRect(0,0,1000,Hd);
 const vg=g.createRadialGradient(500,Hd*.45,100,500,Hd*.45,Hd*.8);vg.addColorStop(0,'rgba(255,250,242,.6)');vg.addColorStop(1,'rgba(240,214,186,.35)');g.fillStyle=vg;g.fillRect(0,0,1000,Hd);
 for(let i=0;i<Hd*7;i++){g.fillStyle=rnd()<.5?'rgba(128,64,46,.045)':'rgba(255,255,255,.18)';g.fillRect(rnd()*1000,rnd()*Hd,1.1,1.1)}
 /* cadre fin doré, double, étoiles d'angle */
 g.strokeStyle=GOLD;g.lineWidth=1.6;g.strokeRect(30,30,940,Hd-60);g.globalAlpha=.55;g.lineWidth=.9;g.strokeRect(40,40,920,Hd-80);g.globalAlpha=1;
 [[30,30],[970,30],[30,Hd-30],[970,Hd-30]].forEach(([x,y])=>{g.fillStyle=C.paper2;g.beginPath();g.arc(x,y,11,0,7);g.fill();shape('st',x,y,20,GOLD)});
 /* arche */
 const tall=Hd>1300,AX=150,AW=700,R=AW/2,AT=tall?120:104,AB=Hd-(tall?250:226),cx=500;
 const arch=(o,rb=26)=>{g.beginPath();g.moveTo(AX-o,AB+o-rb);g.lineTo(AX-o,AT+R);g.arc(cx,AT+R,R+o,Math.PI,0);g.lineTo(AX+AW+o,AB+o-rb);g.arcTo(AX+AW+o,AB+o,AX+AW+o-rb,AB+o,rb);g.lineTo(AX-o+rb,AB+o);g.arcTo(AX-o,AB+o,AX-o,AB+o-rb,rb);g.closePath()};
 g.save();g.shadowColor='rgba(74,31,20,.13)';g.shadowBlur=36;g.shadowOffsetY=10;g.fillStyle=C.paper;arch(0);g.fill();g.restore();
 g.strokeStyle=GOLD;g.lineWidth=1.8;arch(16,38);g.stroke();g.globalAlpha=.5;g.lineWidth=1;arch(24,44);g.stroke();g.globalAlpha=1;
 /* ciel dans l'arche : coucher de soleil en bandes, rayons, lune, étoiles, nuages */
 const SKY=tall?470:400,hz=AT+SKY;
 g.save();arch(-14,14);g.clip();g.beginPath();g.rect(0,0,1000,hz);g.clip();
 const sk=g.createLinearGradient(0,AT,0,hz);sk.addColorStop(0,'#FDF3E6');sk.addColorStop(1,'#FBE6CF');g.fillStyle=sk;g.fillRect(0,AT,1000,SKY);
 const sy=hz+30;g.strokeStyle='rgba(242,138,30,.12)';g.lineWidth=2;for(let a=0;a<=18;a++){const t=Math.PI+a*Math.PI/18;g.beginPath();g.moveTo(cx+Math.cos(t)*190,sy+Math.sin(t)*190);g.lineTo(cx+Math.cos(t)*420,sy+Math.sin(t)*420);g.stroke()}
 [[330,.28],[255,.42],[180,.62],[110,.9]].forEach(([r,al])=>{g.globalAlpha=al;g.fillStyle=tint;g.beginPath();g.arc(cx,sy,r,Math.PI,0);g.fill()});g.globalAlpha=1;
 shape('mo',cx,AT+120,58,C.star);
 [[cx-165,AT+150,24,C.star,.9],[cx+170,AT+175,18,C.star,.85],[cx+95,AT+70,14,C.love,.8],[cx-95,AT+85,11,C.star,.7],[cx-240,AT+260,14,C.star,.6],[cx+250,AT+250,12,C.star,.6],[cx+30,AT+200,9,C.star,.5]].forEach(([x,y,w,col,al])=>shape('st',x,y,w,col,al));
 shape('cl',cx-215,hz-50,190,C.hollow);shape('cl',cx+220,hz-44,210,C.hollow);shape('cl',cx-300,hz-12,170,'#F3D6B6');shape('cl',cx+300,hz-8,160,'#F3D6B6');
 g.save();g.shadowColor='rgba(128,64,46,.12)';g.shadowBlur=14;g.shadowOffsetY=4;shape('cl',cx,hz-70,240,'#FFFDF8');g.restore();shape('ht',cx,hz-74,34,C.yes);
 g.restore();
 /* fine ligne d'horizon */
 g.strokeStyle='rgba(201,164,106,.55)';g.lineWidth=1.2;g.beginPath();g.moveTo(AX+40,hz+1);g.lineTo(AX+AW-40,hz+1);g.stroke();
 /* textes dans l'arche, mesurés puis répartis */
 let fs=tall?186:172;const FN=s=>`900 ${s}px ${SANS}`;while(tw(d.name,FN(fs),-4)>600&&fs>64)fs-=3;
 let ms=tall?44:40,L=[];if(d.meaning){g.font=`italic 400 ${ms}px ${SERIF}`;L=wrap('« '+d.meaning+' »',560);if(L.length>2){ms=tall?36:33;g.font=`italic 400 ${ms}px ${SERIF}`;L=wrap('« '+d.meaning+' »',580)}if(L.length>3){L=L.slice(0,3);L[2]=L[2].replace(/\s*\S*$/,'')+' … »'}}
 const facts=[d.origin&&['Origine',d.origin],d.fete&&['Fête',d.fete]].filter(Boolean);
 const hasFull=d.full&&d.full!==d.name;
 const lf=`700 15px ${SANS}`,pad=24,nat=facts.map(([l,v])=>tw(l.toUpperCase(),lf,3)+tw(v,`800 22px ${SANS}`)+pad*2+12),stack=facts.length>1&&nat.reduce((a,b)=>a+b,0)+16>600;
 const top0=hz+18,bot0=AB-34;
 const lay=gp=>{const o={};let y=top0+gp*.9+16;o.lab=y;y+=gp*.7+fs*.74;o.name=y;y+=fs*.2;if(hasFull){y+=gp*.4+20;o.full=y}y+=gp*.8+6;o.div=y;if(L.length){y+=gp*.8+ms*.78;o.mean=y;y+=(L.length-1)*ms*1.3+ms*.25}if(facts.length){y+=gp+30;o.facts=y;y+=26+(stack?62:0)}o.end=y+gp*.6;return o};
 const e0=lay(0).end,k=lay(1).end-e0,gp=Math.max(10,Math.min(tall?70:52,(bot0-e0)/k)),Y=lay(gp);
 let y=Y.lab;
 {const lab=d.duo?'NOTRE PRÉNOM':'MON PRÉNOM',lw=tw(lab,`800 19px ${SANS}`,7);text(lab,cx,y,`800 19px ${SANS}`,C.ink2,7);shape('st',cx-lw/2-26,y-7,14,GOLD);shape('st',cx+lw/2+26,y-7,14,GOLD)}
 y=Y.name;g.save();if('letterSpacing' in g)g.letterSpacing='-4px';g.font=FN(fs);g.fillStyle=C.ink;g.textAlign='center';g.fillText(d.name,cx-2,y);g.restore();
 if(hasFull){y=Y.full;text(d.full.toUpperCase(),cx,y,`800 21px ${SANS}`,C.ink2,6)}
 y=Y.div;g.strokeStyle=GOLD;g.lineWidth=1.2;g.beginPath();g.moveTo(cx-120,y);g.lineTo(cx-22,y);g.moveTo(cx+22,y);g.lineTo(cx+120,y);g.stroke();shape('ht',cx,y,20,C.yes);
 g.fillStyle=GOLD;[[cx-126,y],[cx+126,y]].forEach(([x,yy])=>{g.beginPath();g.arc(x,yy,2.6,0,7);g.fill()});
 if(L.length){y=Y.mean;L.forEach((l,i)=>text(l,cx,y+i*ms*1.3,`italic 400 ${ms}px ${SERIF}`,C.ink));y+=(L.length-1)*ms*1.3}
 if(facts.length){y=Y.facts;const gap=16,mx=stack?560:(facts.length>1?300:520);
  const ws=facts.map(([l,v])=>{let vs=22;while(tw(v,`800 ${vs}px ${SANS}`)+tw(l.toUpperCase(),lf,3)+pad*2+12>mx&&vs>15)vs--;return[tw(l.toUpperCase(),lf,3),vs,tw(v,`800 ${vs}px ${SANS}`)]});
  const pw=ws.map(([a,,b])=>a+b+pad*2+12),tot=pw.reduce((a,b)=>a+b,0)+gap*(facts.length-1);let px=cx-tot/2;
  facts.forEach(([l,v],i)=>{const[a,vs,b]=ws[i],w=pw[i],h=50;if(stack){px=cx-w/2;if(i)y+=62}const yy=y-h/2-8;g.fillStyle=C.hollow;g.beginPath();RR?g.roundRect(px,yy,w,h,h/2):g.rect(px,yy,w,h);g.fill();
   g.strokeStyle='rgba(201,164,106,.6)';g.lineWidth=1;g.beginPath();RR?g.roundRect(px+3.5,yy+3.5,w-7,h-7,(h-7)/2):g.rect(px+3.5,yy+3.5,w-7,h-7);g.stroke();
   text(l.toUpperCase(),px+pad,y-1,lf,C.ink2,3,'left');text(v,px+pad+a+12,y+1,`800 ${vs}px ${SANS}`,C.ink,0,'left');px+=w+gap})}
 /* date + logo sous l'arche */
 const dt=d.date||new Date(),ds='Choisi le '+(dt.getDate()===1?'1er':dt.getDate())+' '+MOIS[dt.getMonth()]+' '+dt.getFullYear();
 const yd=AB+(tall?92:82);text(ds,cx,yd,`italic 400 30px ${SERIF}`,C.ink2);const dw=tw(ds,`italic 400 30px ${SERIF}`)/2;
 g.strokeStyle=GOLD;g.lineWidth=1;g.beginPath();g.moveTo(cx-dw-90,yd-10);g.lineTo(cx-dw-26,yd-10);g.moveTo(cx+dw+26,yd-10);g.lineTo(cx+dw+90,yd-10);g.stroke();shape('st',cx-dw-14,yd-10,12,GOLD);shape('st',cx+dw+14,yd-10,12,GOLD);
 {const fz=30,yl=Hd-(tall?96:84);g.font=`900 ${fz}px ${SANS}`;if('letterSpacing' in g)g.letterSpacing='-1px';const ww=g.measureText('petit nom.').width;const mw=fz*1.5,tot=mw+8+ww,x0=cx-tot/2;
  shape('cl',x0+mw/2,yl-fz*.32,mw,C.m);shape('ht',x0+mw/2,yl-fz*.27,fz*.56,C.yes);
  g.fillStyle=C.ink;g.textAlign='left';const wp=g.measureText('petit nom').width;g.fillText('petit nom',x0+mw+8,yl);g.fillStyle=C.love;g.fillText('.',x0+mw+8+wp,yl);if('letterSpacing' in g)g.letterSpacing='0px'}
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
