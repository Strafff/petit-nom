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
async function fonts(){try{await Promise.all([document.fonts.load('900 100px Nunito'),document.fonts.load('800 40px Nunito'),document.fonts.load('700 40px Nunito'),document.fonts.load('italic 400 40px Fraunces'),document.fonts.load('400 40px Fraunces')])}catch(e){}}
/* photo : remplissage « cover » dans un rectangle, et médaillon rond cerclé */
function cover(g,im,x,y,w,h){const iw=im.width||im.naturalWidth,ih=im.height||im.naturalHeight,s=Math.max(w/iw,h/ih),sw=w/s,sh=h/s;g.drawImage(im,(iw-sw)/2,(ih-sh)/2.4,sw,sh,x,y,w,h)}
function medal(g,im,cx,cy,r,ring){g.save();g.shadowColor='rgba(74,31,20,.18)';g.shadowBlur=24;g.shadowOffsetY=6;g.fillStyle='#FFFDF8';g.beginPath();g.arc(cx,cy,r+14,0,7);g.fill();g.restore();
 g.save();g.beginPath();g.arc(cx,cy,r,0,7);g.clip();cover(g,im,cx-r,cy-r,2*r,2*r);g.restore();g.strokeStyle=ring;g.lineWidth=2;g.beginPath();g.arc(cx,cy,r+7,0,7);g.stroke()}
function base(d,fk){const F=FMT[fk]||FMT.phone,W=F.w,H=F.h,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
 const u=W/1000,Hd=H/u;g.scale(u,u);g.textBaseline='alphabetic';
 const shape=(k,cx,cy,w,col,al=1,rot=0)=>{const[bw,bh]=BOX[k],s=w/bw;g.save();g.globalAlpha=al;g.translate(cx,cy);if(rot)g.rotate(rot);g.scale(s,s);g.translate(-bw/2,-bh/2);g.fillStyle=col;g.fill(paths[k]);g.restore()};
 const text=(t,x,y,font,col,track=0,align='center')=>{g.font=font;g.fillStyle=col;if('letterSpacing' in g){g.letterSpacing=track+'px';g.textAlign=align;g.fillText(t,x+(align==='center'?track/2:0),y);g.letterSpacing='0px';return}
  if(!track){g.textAlign=align;g.fillText(t,x,y);return}const ch=[...t],ws=ch.map(k=>g.measureText(k).width),tot=ws.reduce((a,b)=>a+b,0)+track*(ch.length-1);let px=align==='center'?x-tot/2:align==='right'?x-tot:x;g.textAlign='left';ch.forEach((k,i)=>{g.fillText(k,px,y);px+=ws[i]+track})};
 const tw=(t,font,track=0)=>{g.font=font;return g.measureText(t).width+track*[...t].length};
 const wrap=(t,max)=>{const w=t.split(' '),L=[];let l='';for(const m of w){const tt=l?l+' '+m:m;if(g.measureText(tt).width>max&&l){L.push(l);l=m}else l=tt}if(l)L.push(l);return L};
 const logo=(cx,yl,fz=30,align='center')=>{g.font=`900 ${fz}px ${SANS}`;if('letterSpacing' in g)g.letterSpacing='-1px';const ww=g.measureText('petit nom.').width,mw=fz*1.5,tot=mw+8+ww,x0=align==='left'?cx:cx-tot/2;
  shape('cl',x0+mw/2,yl-fz*.32,mw,C.m);shape('ht',x0+mw/2,yl-fz*.27,fz*.56,C.yes);g.font=`900 ${fz}px ${SANS}`;g.fillStyle=C.ink;g.textAlign='left';const wp=g.measureText('petit nom').width;g.fillText('petit nom',x0+mw+8,yl);g.fillStyle=C.love;g.fillText('.',x0+mw+8+wp,yl);if('letterSpacing' in g)g.letterSpacing='0px'};
 const dt=d.date||new Date(),day=(dt.getDate()===1?'1er':dt.getDate())+' '+MOIS[dt.getMonth()]+' '+dt.getFullYear();
 const grain=(n,a1=.045,a2=.18)=>{let s=11;const r=()=>(s=(s*9301+49297)%233280)/233280;for(let i=0;i<n;i++){g.fillStyle=r()<.5?`rgba(128,64,46,${a1})`:`rgba(255,255,255,${a2})`;g.fillRect(r()*1000,r()*Hd,1.1,1.1)}};
 return{c,g,Hd,tall:Hd>1300,shape,text,tw,wrap,logo,day,grain,tint:d.sex==='f'?C.f:d.sex==='m'?C.m:C.x}}
/* Variantes du « Ciel illustré » : mobile, nuages, étoiles, arc-en-ciel. Avec photo : grand cadre sous le prénom. */
async function ciel(d,fk,v='mobile'){const{c,g,Hd,tall,shape,text,tw,wrap,logo,day,grain,tint}=base(d,fk),cx=500,ph=d.photo,sig='Choisi le '+day,LY=Hd-46-84-14;
 let seed=7;const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;
 /* fond */
 if(v==='etoiles'){const bg=g.createLinearGradient(0,0,0,Hd);bg.addColorStop(0,'#FBE9D6');bg.addColorStop(.55,C.paper);bg.addColorStop(1,C.paper);g.fillStyle=bg;g.fillRect(0,0,1000,Hd)}
 else{g.fillStyle=C.paper;g.fillRect(0,0,1000,Hd)}
 const rg=g.createRadialGradient(500,Hd*.42,40,500,Hd*.42,Hd*.75);rg.addColorStop(0,'rgba(255,255,255,.55)');rg.addColorStop(1,'rgba(251,238,222,0)');g.fillStyle=rg;g.fillRect(0,0,1000,Hd);
 grain(Hd*3,.025,.15);
 for(let i=0;i<(v==='etoiles'?70:40);i++){const x=70+rnd()*860,y=70+rnd()*(Hd*.7);if(y>Hd*.2&&(x>110&&x<890))continue;shape('st',x,y,8+rnd()*10,C.star,v==='etoiles'?.45:.28)}
 /* bande de nuages en bas + marges propres */
 const by=Hd-60,m0=34;
 {const z=ph?.78:1,o=ph?42:0;shape('cl',150,by-70*z+o,420*z,C.hollow);shape('cl',860,by-60*z+o,380*z,C.hollow);shape('cl',520,by-25*z+o,520*z,tint,.95);shape('cl',90,by-5*z+o,300*z,tint,.75);shape('cl',930,by+5*z+o,300*z,C.paper2);
 shape('st',300,by-150*z+o,26,C.star,.9);shape('st',720,by-170*z+o,18,C.star,.8);shape('st',840,by-120*z+o,12,C.star,.7);shape('ht',190,by-150*z+o,22,C.yes,.85)}
 g.fillStyle=C.paper;g.fillRect(0,Hd-m0,1000,m0);g.fillRect(0,by-320,m0,Hd);g.fillRect(1000-m0,by-320,m0,Hd);
 /* décor du haut selon la variante ; avec photo il est plus compact */
 const k=ph?.62:1,top=(tall?92:78);let deco;
 g.save();
 if(v==='mobile'){const sc=(tall?1:.86)*k;g.translate(cx,top);g.scale(sc,sc);g.translate(-cx,0);
  g.strokeStyle='rgba(128,64,46,.55)';g.lineWidth=2.4;g.lineCap='round';g.beginPath();g.moveTo(300,34);g.quadraticCurveTo(500,-6,700,34);g.stroke();
  g.beginPath();g.moveTo(500,14);g.lineTo(500,-2);g.stroke();g.fillStyle=C.yes;g.beginPath();g.arc(500,-6,7,0,7);g.fill();
  [[330,96,'cl',88,tint],[415,138,'mo',40,C.star],[500,104,'ht',44,C.yes],[585,140,'st',42,C.love],[670,96,'cl',88,C.hollow]].forEach(([x,len,kk,w,col])=>{const y0=34-Math.sin((x-300)/400*Math.PI)*20;g.strokeStyle='rgba(128,64,46,.4)';g.lineWidth=1.6;g.beginPath();g.moveTo(x,y0);g.lineTo(x,y0+len-(kk==='cl'?22:20));g.stroke();shape(kk,x,y0+len,w,col)});
  deco=top+sc*200}
 else if(v==='nuages'){const h=(tall?190:170)*(ph?.75:1);g.beginPath();g.rect(m0,m0,1000-2*m0,h+60);g.clip();
  shape('cl',150,m0+h*.25,440,C.hollow,1,Math.PI);shape('cl',860,m0+h*.2,420,C.hollow,1,Math.PI);shape('cl',520,m0+h*.05,560,tint,.9,Math.PI);shape('cl',80,m0+h*.02,300,tint,.7,Math.PI);
  g.restore();g.save();[[300,m0+h*.95,22,C.star],[700,m0+h*1.05,16,C.star],[230,m0+h*.75,12,C.star]].forEach(([x,y,w,col])=>shape('st',x,y,w,col,.9));shape('ht',780,m0+h*.8,22,C.yes,.85);
  g.strokeStyle='rgba(128,64,46,.4)';g.lineWidth=1.4;[[410,h*.55],[590,h*.7]].forEach(([x,l])=>{g.beginPath();g.moveTo(x,m0+h*.35);g.lineTo(x,m0+h*.35+l);g.stroke()});shape('st',410,m0+h*.35+h*.55+12,26,C.love);shape('mo',590,m0+h*.35+h*.7+14,30,C.star);
  deco=m0+h*1.35}
 else if(v==='etoiles'){const R=(tall?330:300)*k,cy=top+R*.92;
  g.strokeStyle='rgba(201,164,106,.55)';g.lineWidth=1.3;g.setLineDash([2,9]);g.beginPath();g.arc(cx,cy,R,Math.PI*1.12,Math.PI*1.88);g.stroke();g.setLineDash([]);
  for(let i=0;i<=8;i++){const a=Math.PI*(1.12+.76*i/8),big=i%2===0;shape('st',cx+Math.cos(a)*R,cy+Math.sin(a)*R,big?26:14,big?C.star:C.love,big?1:.8)}
  shape('mo',cx,top+R*.25,70*k+10,C.star);shape('cl',cx-60,top+R*.42,120*k+20,C.hollow,.95);shape('ht',cx+58,top+R*.2,26,C.yes);
  deco=top+R*.62}
 else{/* arc-en-ciel */const R=(tall?250:220)*k,cy=top+R+8,bands=[C.yes,C.love,C.star,tint];
  g.lineCap='butt';bands.forEach((col,i)=>{g.strokeStyle=col;g.globalAlpha=i===0?.55:.65;g.lineWidth=26*k+6;g.beginPath();g.arc(cx,cy,R-i*(28*k+6),Math.PI,0);g.stroke()});g.globalAlpha=1;
  shape('cl',cx-R+10,cy-4,180*k+40,'#FFFDF8');shape('cl',cx+R-10,cy-4,180*k+40,'#FFFDF8');shape('cl',cx-R+70,cy+12,120*k+20,C.hollow);shape('cl',cx+R-60,cy+14,120*k+20,C.hollow);
  shape('st',cx-R-50,top+40,22,C.star);shape('st',cx+R+40,top+70,16,C.star);shape('ht',cx,cy-R*.45,30*k+6,C.yes);
  deco=cy+20}
 g.restore();
 /* cadre fin double + étoiles d'angle */
 const m1=34,m2=46;g.lineWidth=2.2;g.strokeStyle='rgba(128,64,46,.38)';g.strokeRect(m1,m1,1000-2*m1,Hd-2*m1);g.lineWidth=1;g.strokeStyle='rgba(128,64,46,.22)';g.strokeRect(m2,m2,1000-2*m2,Hd-2*m2);
 [[m1,m1],[1000-m1,m1],[m1,Hd-m1],[1000-m1,Hd-m1]].forEach(([x,y])=>{g.fillStyle=C.paper;g.beginPath();g.arc(x,y,13,0,7);g.fill();shape('st',x,y,22,C.star)});
 /* contenu mesuré puis réparti entre le décor et les nuages */
 if(ph)return photoLayout();
 const yEnd=by-(ph?(tall?205:180):(tall?250:225));
 let fs=ph?(tall?170:140):(tall?230:200);while(tw(d.name,`900 ${fs}px ${SANS}`)>800&&fs>64)fs-=4;
 const hasFull=d.full&&d.full!==d.name,facts=[d.origin&&['ORIGINE',d.origin],d.fete&&['FÊTE',d.fete]].filter(Boolean);
 let ms=ph?(tall?36:32):(tall?46:40),L=[];if(d.meaning){g.font=`italic 400 ${ms}px ${SERIF}`;const mw=ph?760:700;L=wrap('« '+d.meaning+' »',mw);if(L.length>(ph?1:2)){ms=ph?28:(tall?38:34);g.font=`italic 400 ${ms}px ${SERIF}`;L=wrap('« '+d.meaning+' »',ph?800:740)}L=L.slice(0,ph?2:4)}
 const factLine=facts.map(([l,v])=>(l==='FÊTE'?'Fête le ':'')+v).join('   ·   ');
 const H={lab:48,name:fs*.86+fs*.22,full:hasFull?42:0,div:ph?0:36,mean:L.length?ms*1.05+(L.length-1)*ms*1.25:0,facts:facts.length?(ph?34:78):0,date:40};
 const fixed=Object.values(H).reduce((a,b)=>a+b,0),nGap=ph?7:6;
 let gu,phH=0;const avail=yEnd+40-deco;
 if(ph){gu=tall?22:13;phH=Math.max(260,Math.min(tall?800:520,avail-fixed-gu*nGap-30+(tall?85:0)))}
 gu=Math.max(8,Math.min((avail-fixed-phH-30)/nGap,tall?120:80));
 let y=deco+gu+30;
 /* ruban + petits nuages */
 shape('cl',160,y-30,96,C.hollow,.95);shape('cl',845,y-14,74,tint,.8);
 ribbon(y);
 function ribbon(y){const lab=d.duo?'NOTRE PRÉNOM':'MON PRÉNOM',lw=tw(lab,`800 21px ${SANS}`,7),rw=lw+70,rh=48,ry=y-7-rh/2,rx=cx-rw/2;
  g.fillStyle='#9E2A30';[[rx,1],[rx+rw,-1]].forEach(([ex,sg])=>{g.beginPath();g.moveTo(ex-sg*8,ry+12);g.lineTo(ex-sg*52,ry+12);g.lineTo(ex-sg*36,ry+12+rh/2);g.lineTo(ex-sg*52,ry+12+rh);g.lineTo(ex-sg*8,ry+12+rh);g.closePath();g.fill()});
  g.fillStyle='#7A1F24';[[rx,1],[rx+rw,-1]].forEach(([ex,sg])=>{g.beginPath();g.moveTo(ex,ry+rh);g.lineTo(ex-sg*8,ry+12+rh);g.lineTo(ex-sg*8,ry+rh);g.closePath();g.fill()});
  g.fillStyle=C.yes;g.beginPath();g.roundRect?g.roundRect(rx,ry,rw,rh,6):g.rect(rx,ry,rw,rh);g.fill();
  g.strokeStyle='rgba(253,246,236,.45)';g.lineWidth=1.2;g.setLineDash([5,5]);g.strokeRect(rx+7,ry+7,rw-14,rh-14);g.setLineDash([]);
  text(lab,cx,y,`800 21px ${SANS}`,C.paper,7)}
 y+=gu*.7+fs*.86;text(d.name,cx,y,`900 ${fs}px ${SANS}`,C.ink);y+=fs*.22;
 if(hasFull){y+=34;text(d.full.toUpperCase(),cx,y,`700 24px ${SANS}`,C.ink2,5);y+=8}
 {y+=gu*.8;g.strokeStyle='rgba(128,64,46,.35)';g.lineWidth=1.6;g.beginPath();g.moveTo(330,y);g.lineTo(478,y);g.moveTo(522,y);g.lineTo(670,y);g.stroke();shape('st',cx,y,22,C.star);y+=10}
 if(L.length){y+=(ph?0:gu)+ms*.8;L.forEach((l,i)=>text(l,cx,y+i*ms*1.25,`italic 400 ${ms}px ${SERIF}`,C.ink));y+=(L.length-1)*ms*1.25}
 if(facts.length){if(ph){y+=gu*.6+30;let fz=22;while(tw(factLine,`800 ${fz}px ${SANS}`)>780&&fz>15)fz--;text(factLine,cx,y,`800 ${fz}px ${SANS}`,C.ink2)}
  else{const yf=y+gu+38,cw=Math.min(270,820/facts.length),x0=cx-cw*facts.length/2;
   facts.forEach(([l,vv],i)=>{const fx=x0+cw*(i+.5);text(l,fx,yf,`800 16px ${SANS}`,C.ink2,4);let vs=30;g.font=`800 ${vs}px ${SANS}`;const two=vv.includes(' et ')&&g.measureText(vv).width>cw-24;
    if(two){const[p1,p2]=vv.split(' et ');vs=Math.min(30,Math.floor(30*(cw-24)/Math.max(tw(p1+' et',`800 30px ${SANS}`),tw(p2,`800 30px ${SANS}`))));text(p1+' et',fx,yf+36,`800 ${vs}px ${SANS}`,C.ink);text(p2,fx,yf+36+vs*1.15,`800 ${vs}px ${SANS}`,C.ink)}
    else{while(tw(vv,`800 ${vs}px ${SANS}`)>cw-24&&vs>18)vs--;text(vv,fx,yf+44,`800 ${vs}px ${SANS}`,C.ink)}
    if(i){g.strokeStyle='rgba(128,64,46,.25)';g.lineWidth=1.4;g.beginPath();g.moveTo(x0+cw*i,yf-22);g.lineTo(x0+cw*i,yf+56);g.stroke()}});y=yf+56}}
 /* date + logo en médaillon */
 const ySig=Math.min(by-(ph?(tall?165:140):(tall?205:185)),y+gu+40);
 signature(ySig);logoBadge();return c;
 function signature(ySig){text(sig,cx,ySig,`italic 400 30px ${SERIF}`,C.ink2);const sw=tw(sig,`italic 400 30px ${SERIF}`)/2+34;shape('ht',cx-sw,ySig-10,20,C.yes,.85);shape('ht',cx+sw,ySig-10,20,C.yes,.85)}
 function logoBadge(){const lw=330,lh=84,lx=cx-lw/2,ly=LY;g.save();g.shadowColor='rgba(74,31,20,.16)';g.shadowBlur=18;g.shadowOffsetY=4;g.fillStyle=C.paper;g.beginPath();g.roundRect?g.roundRect(lx,ly,lw,lh,lh/2):g.rect(lx,ly,lw,lh);g.fill();g.restore();
  g.strokeStyle='rgba(128,64,46,.28)';g.lineWidth=1.4;g.beginPath();g.roundRect?g.roundRect(lx+6,ly+6,lw-12,lh-12,(lh-12)/2):g.rect(lx+6,ly+6,lw-12,lh-12);g.stroke();
  logo(cx,ly+lh/2+13,36)}
 /* Avec photo : blocs mesurés (ruban, prénom, nom complet, photo, sens, origine/fête, date) puis espaces égaux entre
    le décor du haut et le logo ; la photo prend la place restante (bornée), le surplus va aux espaces. */
 function photoLayout(){
  const top=deco+(tall?26:16)+(v==="arc"?20:0),bot=LY-(tall?30:22);
  let fs=tall?178:132;while(tw(d.name,`900 ${fs}px ${SANS}`)>820&&fs>64)fs-=4;
  g.font=`900 ${fs}px ${SANS}`;const nm=g.measureText(d.name),asc=nm.actualBoundingBoxAscent||fs*.74,desc=nm.actualBoundingBoxDescent||0;
  const hasFull=d.full&&d.full!==d.name,facts=[d.origin,d.fete&&'Fête le '+d.fete].filter(Boolean),factLine=facts.join('   ·   ');
  let ms=tall?36:32,L=[];if(d.meaning){g.font=`italic 400 ${ms}px ${SERIF}`;L=wrap('« '+d.meaning+' »',780);if(L.length>1){ms=tall?32:28;g.font=`italic 400 ${ms}px ${SERIF}`;L=wrap('« '+d.meaning+' »',820)}L=L.slice(0,2)}
  let fz=tall?24:22;while(facts.length&&tw(factLine,`800 ${fz}px ${SANS}`)>800&&fz>15)fz--;
  const hRib=60,gRN=tall?30:24,hFull=hasFull?(tall?34:28)+18:0,pad=14,over=40,lh=ms*1.25,
   hMean=L.length?ms*.74+(L.length-1)*lh+ms*.2:0,hFact=facts.length?(L.length?(tall?22:18):0)+fz*.74:0,hDate=(hMean||hFact?(tall?32:26):0)+24,
   fixed=hRib+gRN+asc+desc+hFull+2*pad+over+hMean+hFact+hDate,free=bot-top-fixed,nG=3.5;
  const phH=Math.round(Math.max(tall?380:300,Math.min(tall?800:600,free-nG*(tall?44:30)))),G=Math.max(14,(free-phH)/nG);
  let y=top+G*.5;
  shape('cl',160,y+4,96,C.hollow,.95);shape('cl',845,y+20,74,tint,.8);ribbon(y+31);y+=hRib+gRN;
  text(d.name,cx,y+asc,`900 ${fs}px ${SANS}`,C.ink);y+=asc+desc;
  if(hasFull){y+=hFull;text(d.full.toUpperCase(),cx,y,`700 24px ${SANS}`,C.ink2,5)}
  /* grand cadre photo, haut arrondi en arche, bord papier, filet doré, nuages aux coins */
  const pw=Math.min(tall?720:660,Math.max(phH*.82,560)),px=cx-pw/2,py=y+G+pad,r=Math.min(pw/2,150),q=28;
  const frame=o=>{g.beginPath();g.moveTo(px-o,py+phH+o-q);g.lineTo(px-o,py+r);g.arcTo(px-o,py-o,px+r,py-o,r+o);g.lineTo(px+pw-r,py-o);g.arcTo(px+pw+o,py-o,px+pw+o,py+r,r+o);g.lineTo(px+pw+o,py+phH+o-q);g.arcTo(px+pw+o,py+phH+o,px+pw-q,py+phH+o,q+o);g.lineTo(px+q,py+phH+o);g.arcTo(px-o,py+phH+o,px-o,py+phH-q,q+o);g.closePath()};
  g.save();g.shadowColor='rgba(74,31,20,.18)';g.shadowBlur=26;g.shadowOffsetY=8;g.fillStyle='#FFFDF8';frame(pad);g.fill();g.restore();
  g.save();frame(0);g.clip();cover(g,ph,px,py,pw,phH);g.restore();
  g.strokeStyle='rgba(201,164,106,.8)';g.lineWidth=1.6;frame(7);g.stroke();
  shape('cl',px-4,py+phH+2,150,C.hollow);shape('cl',px+pw+8,py+phH-6,130,tint,.95);shape('ht',px+pw-14,py+18,34,C.yes);shape('st',px-30,py+44,24,C.star);shape('st',px+pw+32,py+phH*.45,16,C.star,.85);
  y=py+phH+pad+over+G;
  L.forEach((l,i)=>text(l,cx,y+ms*.74+i*lh,`italic 400 ${ms}px ${SERIF}`,C.ink));y+=hMean;
  if(facts.length){y+=hFact;text(factLine,cx,y,`800 ${fz}px ${SANS}`,C.ink2)}
  y+=hDate;signature(y);logoBadge();return c}
}
const STY={mobile:'Mobile',nuages:'Nuages',etoiles:'Étoiles',arc:'Arc-en-ciel'};
/* d = {name, sex:'f'|'m'|'x', meaning, origin, fete, full, duo, date, photo?} · st = clé de STY */
async function draw(d,fk,st){await fonts();if(!paths)paths=Object.fromEntries(Object.entries(P).map(([k,v])=>[k,new Path2D(v)]));return ciel(d,fk,STY[st]?st:'mobile')}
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
return{FMT,STY,draw,blob,pdf}})();
