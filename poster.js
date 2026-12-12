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
async function ciel(d,fk){const F=FMT[fk]||FMT.phone,W=F.w,H=F.h,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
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
 /* mobile de berceau, ou photo du bébé dans un médaillon */
 const top=Hd>1300?92:78,sc=Hd>1300?1:.86,mx=500,ph=d.photo;
 if(ph){const r=Hd>1300?165:142,cy=top+r+6;medal(g,ph,500,cy,r,C.star);shape('cl',500-r-10,cy+r*.62,150,C.hollow);shape('cl',500+r+14,cy+r*.5,120,tint,.9);shape('ht',500+r*.78,cy-r*.78,34,C.yes);shape('st',500-r*.95,cy-r*.7,26,C.star);shape('st',500+r*1.15,cy+r*.05,16,C.star,.8);shape('st',500-r*1.25,cy+r*.15,12,C.star,.7)}
 else{
 g.save();g.translate(mx,top);g.scale(sc,sc);g.translate(-mx,0);
 g.strokeStyle='rgba(128,64,46,.55)';g.lineWidth=2.4;g.lineCap='round';g.beginPath();g.moveTo(300,34);g.quadraticCurveTo(500,-6,700,34);g.stroke();
 g.beginPath();g.moveTo(500,14);g.lineTo(500,-2);g.stroke();g.fillStyle=C.yes;g.beginPath();g.arc(500,-6,7,0,7);g.fill();
 const items=[[330,96,'cl',88,tint],[415,138,'mo',40,C.star],[500,104,'ht',44,C.yes],[585,140,'st',42,C.love],[670,96,'cl',88,C.hollow]];
 items.forEach(([x,len,k,w,col])=>{const y0=34-Math.sin((x-300)/400*Math.PI)*20;g.strokeStyle='rgba(128,64,46,.4)';g.lineWidth=1.6;g.beginPath();g.moveTo(x,y0);g.lineTo(x,y0+len-(k==='cl'?22:20));g.stroke();shape(k,x,y0+len,w,col)});
 g.restore();}
 /* textes : mesure d'abord, puis répartition verticale entre le mobile et les nuages */
 const tall=Hd>1300,y0=top+(ph?(tall?345:296):sc*200)+36,yEnd=by-(tall?250:225);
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
async function arche(d,fk){const F=FMT[fk]||FMT.phone,W=F.w,H=F.h,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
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
 if(d.photo){cover(g,d.photo,AX,AT,AW,SKY+2);const fg=g.createLinearGradient(0,hz-120,0,hz);fg.addColorStop(0,'rgba(253,246,236,0)');fg.addColorStop(1,'rgba(253,246,236,.85)');g.fillStyle=fg;g.fillRect(AX,hz-120,AW,122);
  shape('cl',cx-250,hz-14,230,C.hollow);shape('cl',cx+255,hz-8,250,C.hollow);shape('cl',cx,hz+8,300,'#FFFDF8');shape('ht',cx+300,AT+SKY*.25,30,C.yes,.95);shape('st',cx-290,AT+SKY*.3,24,C.star)}
 else{
 const sk=g.createLinearGradient(0,AT,0,hz);sk.addColorStop(0,'#FDF3E6');sk.addColorStop(1,'#FBE6CF');g.fillStyle=sk;g.fillRect(0,AT,1000,SKY);
 const sy=hz+30;g.strokeStyle='rgba(242,138,30,.12)';g.lineWidth=2;for(let a=0;a<=18;a++){const t=Math.PI+a*Math.PI/18;g.beginPath();g.moveTo(cx+Math.cos(t)*190,sy+Math.sin(t)*190);g.lineTo(cx+Math.cos(t)*420,sy+Math.sin(t)*420);g.stroke()}
 [[330,.28],[255,.42],[180,.62],[110,.9]].forEach(([r,al])=>{g.globalAlpha=al;g.fillStyle=tint;g.beginPath();g.arc(cx,sy,r,Math.PI,0);g.fill()});g.globalAlpha=1;
 shape('mo',cx,AT+120,58,C.star);
 [[cx-165,AT+150,24,C.star,.9],[cx+170,AT+175,18,C.star,.85],[cx+95,AT+70,14,C.love,.8],[cx-95,AT+85,11,C.star,.7],[cx-240,AT+260,14,C.star,.6],[cx+250,AT+250,12,C.star,.6],[cx+30,AT+200,9,C.star,.5]].forEach(([x,y,w,col,al])=>shape('st',x,y,w,col,al));
 shape('cl',cx-215,hz-50,190,C.hollow);shape('cl',cx+220,hz-44,210,C.hollow);shape('cl',cx-300,hz-12,170,'#F3D6B6');shape('cl',cx+300,hz-8,160,'#F3D6B6');
 g.save();g.shadowColor='rgba(128,64,46,.12)';g.shadowBlur=14;g.shadowOffsetY=4;shape('cl',cx,hz-70,240,'#FFFDF8');g.restore();shape('ht',cx,hz-74,34,C.yes);}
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
/* Faire-part élégant : papier, double filet doré, prénom en italique fin, médaillon photo facultatif */
async function fairepart(d,fk){const{c,g,Hd,tall,shape,text,tw,wrap,logo,day,grain}=base(d,fk),GOLD='#C9A46A',cx=500;
 g.fillStyle=C.paper;g.fillRect(0,0,1000,Hd);grain(Hd*5,.035,.2);
 g.strokeStyle=GOLD;g.lineWidth=1.6;g.strokeRect(62,62,876,Hd-124);g.globalAlpha=.6;g.lineWidth=.9;g.strokeRect(74,74,852,Hd-148);g.globalAlpha=1;
 [[62,62],[938,62],[62,Hd-62],[938,Hd-62]].forEach(([x,y])=>{g.fillStyle=C.paper;g.fillRect(x-9,y-9,18,18);shape('st',x,y,18,GOLD)});
 let y=tall?150:128;
 if(d.photo){const r=tall?150:128;y+=r+10;medal(g,d.photo,cx,y,r,GOLD);shape('st',cx-r-34,y-r*.5,18,GOLD);shape('st',cx+r+34,y-r*.5,18,GOLD);y+=r+(tall?90:76)}
 else{g.strokeStyle=GOLD;g.lineWidth=1.4;g.beginPath();g.moveTo(cx-110,y+46);g.quadraticCurveTo(cx,y-6,cx+110,y+46);g.stroke();shape('mo',cx,y+12,26,C.star);shape('st',cx-62,y+28,15,C.star);shape('st',cx+62,y+28,15,C.star);y+=tall?190:150}
 text(d.duo?'NOTRE PRÉNOM':'MON PRÉNOM',cx,y,`800 18px ${SANS}`,GOLD,8);
 let fs=d.photo?(tall?175:155):(tall?230:200);const NF=s=>`italic 400 ${s}px ${SERIF}`;while(tw(d.name,NF(fs),-3)>740&&fs>60)fs-=3;
 y+=fs*.92+(tall?30:20);g.save();if('letterSpacing' in g)g.letterSpacing='-3px';g.font=NF(fs);g.fillStyle=C.ink;g.textAlign='center';g.fillText(d.name,cx,y);g.restore();
 y+=fs*.28;if(d.full&&d.full!==d.name){y+=34;text(d.full.toUpperCase(),cx,y,`600 20px ${SANS}`,C.ink2,8)}
 y+=tall?64:46;g.strokeStyle=GOLD;g.lineWidth=1;g.beginPath();g.moveTo(cx-140,y);g.lineTo(cx-24,y);g.moveTo(cx+24,y);g.lineTo(cx+140,y);g.stroke();shape('ht',cx,y,20,C.yes);
 if(d.meaning){let ms=tall?44:40;g.font=`italic 400 ${ms}px ${SERIF}`;let L=wrap('« '+d.meaning+' »',660);if(L.length>2){ms=34;g.font=`italic 400 ${ms}px ${SERIF}`;L=wrap('« '+d.meaning+' »',680)}L=L.slice(0,3);y+=(tall?60:50)+ms*.4;L.forEach((l,i)=>text(l,cx,y+i*ms*1.3,`italic 400 ${ms}px ${SERIF}`,C.ink));y+=(L.length-1)*ms*1.3}
 const facts=[d.origin&&['ORIGINE',d.origin],d.fete&&['FÊTE',d.fete]].filter(Boolean);
 const yDate=Hd-(tall?210:180);
 if(facts.length){const yf=Math.min(y+(tall?110:86),yDate-110),cw=facts.length>1?300:420,x0=cx-cw*facts.length/2;
  facts.forEach(([l,v],i)=>{const fx=x0+cw*(i+.5);text(l,fx,yf,`800 14px ${SANS}`,GOLD,5);let vs=32;while(tw(v,`400 ${vs}px ${SERIF}`)>cw-30&&vs>18)vs--;text(v,fx,yf+46,`400 ${vs}px ${SERIF}`,C.ink);if(i){g.strokeStyle='rgba(201,164,106,.6)';g.lineWidth=1;g.beginPath();g.moveTo(x0+cw*i,yf-18);g.lineTo(x0+cw*i,yf+56);g.stroke()}})}
 text('Choisi le '+day,cx,yDate,`italic 400 30px ${SERIF}`,C.ink2);
 logo(cx,Hd-(tall?118:104),28);return c}
/* Moderne : grand bloc couleur (ou photo pleine largeur), prénom énorme aligné à gauche, infos en grille */
async function moderne(d,fk){const{c,g,Hd,tall,shape,text,tw,wrap,logo,grain,tint}=base(d,fk),L0=84;
 g.fillStyle=C.paper;g.fillRect(0,0,1000,Hd);grain(Hd*3,.03,.15);
 const lab=d.duo?'NOTRE PRÉNOM':'MON PRÉNOM',yr=String((d.date||new Date()).getFullYear());
 let fs=d.photo?(tall?220:180):(tall?250:224);const NF=s=>`900 ${s}px ${SANS}`;while(tw(d.name,NF(fs),-fs*.045)>1000-2*L0+10&&fs>70)fs-=4;
 let y;
 if(d.photo){const bh=Hd*(tall?.44:.4);cover(g,d.photo,0,0,1000,bh);const gt=g.createLinearGradient(0,0,0,150);gt.addColorStop(0,'rgba(40,16,10,.45)');gt.addColorStop(1,'rgba(40,16,10,0)');g.fillStyle=gt;g.fillRect(0,0,1000,150);
  text(lab,L0,86,`800 19px ${SANS}`,'#FFF8EF',8,'left');text(yr,1000-L0,86,`800 19px ${SANS}`,'#FFF8EF',4,'right');
  g.fillStyle=tint;g.fillRect(0,bh,1000,14);y=bh+14+fs*.78+(tall?40:30)}
 else{const bh=Hd*(tall?.5:.56);g.fillStyle=tint;g.fillRect(0,0,1000,bh);
  g.save();g.beginPath();g.rect(0,0,1000,bh);g.clip();shape('cl',830,bh*.36,520,C.paper,.5);shape('cl',560,bh*.2,220,C.paper,.35);shape('st',880,bh*.72,62,C.love);shape('st',520,bh*.47,34,C.paper);shape('ht',900,bh*.3,50,C.yes);shape('st',700,bh*.14,22,C.paper,.8);g.restore();
  text(lab,L0,86,`800 19px ${SANS}`,C.ink,8,'left');text(yr,1000-L0,86,`800 19px ${SANS}`,C.ink,4,'right');y=bh-fs*.08}
 g.save();if('letterSpacing' in g)g.letterSpacing=(-fs*.045)+'px';g.font=NF(fs);g.fillStyle=C.ink;g.textAlign='left';g.fillText(d.name,L0-6,y);g.restore();
 y+=fs*(d.photo?.22:.24)+(tall?60:46);if(d.full&&d.full!==d.name){text(d.full.toUpperCase(),L0,y,`800 24px ${SANS}`,C.ink2,6,'left');y+=tall?64:52}else y+=10;
 if(d.meaning){let ms=tall?54:48;g.font=`italic 400 ${ms}px ${SERIF}`;let L=wrap('« '+d.meaning+' »',1000-2*L0);if(L.length>2){ms=38;g.font=`italic 400 ${ms}px ${SERIF}`;L=wrap('« '+d.meaning+' »',1000-2*L0)}L=L.slice(0,3);y+=ms*.2;L.forEach((l,i)=>text(l,L0,y+i*ms*1.25,`italic 400 ${ms}px ${SERIF}`,C.ink,0,'left'));y+=(L.length-1)*ms*1.25}
 const p=n=>String(n).padStart(2,'0'),dt=d.date||new Date(),cells=[d.origin&&['ORIGINE',d.origin],d.fete&&['FÊTE',d.fete],['CHOISI LE',p(dt.getDate())+'.'+p(dt.getMonth()+1)+'.'+dt.getFullYear()]].filter(Boolean);
 const yg=Math.min(Math.max(y+(tall?90:64),Hd*.72),Hd-(tall?220:190));g.fillStyle=C.ink;g.fillRect(L0,yg,1000-2*L0,2.5);
 const cw=(1000-2*L0)/3;cells.forEach(([l,v],i)=>{const x=L0+cw*i;text(l,x,yg+44,`800 14px ${SANS}`,C.ink2,4,'left');let vs=30;while(tw(v,`800 ${vs}px ${SANS}`)>cw-20&&vs>16)vs--;text(v,x,yg+88,`800 ${vs}px ${SANS}`,C.ink,0,'left')});
 logo(L0,Hd-(tall?96:80),30,'left');shape('st',1000-L0-10,Hd-(tall?106:90),22,C.love);shape('st',1000-L0-44,Hd-(tall?96:80),12,C.star);return c}
const STY={ciel:'Ciel illustré',arche:'Arche douce',fairepart:'Faire-part',moderne:'Moderne'};
/* d = {name, sex:'f'|'m'|'x', meaning, origin, fete, full, duo, date, photo?} · st = clé de STY */
async function draw(d,fk,st){await fonts();if(!paths)paths=Object.fromEntries(Object.entries(P).map(([k,v])=>[k,new Path2D(v)]));return ({arche,fairepart,moderne}[st]||ciel)(d,fk)}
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
