/* Petit Nom · logique de l'app (V2) */
{
/* ---------- utilitaires ---------- */
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=t=>String(t).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const pl=(n,w,p)=>n+' '+(n>1?(p||w+'s'):w);
const SF='ui-rounded, "SF Pro Rounded", Nunito, system-ui, sans-serif';
const ord=n=>n===1?'1er':fmt(n)+'e';
const fmt=n=>n.toLocaleString('fr-FR');
const DEC=['1900','1910','1920','1930','1940','1950','1960','1970','1980','1990','2000','2010','2020'];
const IC={
ban:'<circle cx="12" cy="12" r="9"/><path d="M5.7 5.7l12.6 12.6"/>',pen:'<path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M14 7l3 3"/>',plus:'<path d="M12 5v14M5 12h14"/>',
swipe:'<path d="M8 4h9a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="M4 7v10"/>',
list:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
cup:'<path d="M8 4h8v5a4 4 0 0 1-8 0V4z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8"/>',
duo:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 19c0-3 3-5 6-5s6 2 6 5M15 14.5c3 0 6 1.5 6 4.5"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
filter:'<path d="M4 7h16M7 12h10M10 17h4"/>',undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
no:'<path d="M6 6l12 12M18 6 6 18"/>',yes:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
heart:'<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
chev:'<path d="m9 6 6 6-6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',spark:'<path d="M12 3v5M12 16v5M3 12h5M16 12h5"/>',sound:'<path d="M4 9.5v5h3.5l4.5 4V5.5l-4.5 4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',
lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',search:'<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/>',
qr:'<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2"/>',
share:'<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',
sort:'<path d="M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',home:'<path d="M4 11 12 4l8 7"/><path d="M6 10v9h12v-9"/>',redo:'<path d="M4 12a8 8 0 1 0 2.5-5.8L4 8.5"/><path d="M4 4v4.5h4.5"/>'};
const isDark=()=>S.theme==='dark'||(S.theme!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches);
const thBtn=()=>`<button class="rb" data-a="theme" aria-label="${isDark()?'Passer en mode jour':'Passer en mode nuit'}">${ic(isDark()?'sun':'moon')}</button>`;
const ic=(k,sz,w)=>`<svg class="i" viewBox="0 0 24 24"${sz?` style="width:${sz}px;height:${sz}px${w?';stroke-width:'+w:''}"`:''} aria-hidden="true">${IC[k]}</svg>`;
const icf=(k,sz)=>`<svg viewBox="0 0 24 24" style="width:${sz}px;height:${sz}px" fill="currentColor" aria-hidden="true">${IC[k]}</svg>`;

/* ---------- données ---------- */
const OT=(...L)=>o=>!!o&&o.split(/ et |, /).some(t=>L.includes(t));
const SUBS={retro:[['retour','Ils reviennent',(o,P)=>P.come],['belle','Belle Époque (1900-1929)',(o,P)=>P.peak<=2],['avant','Années 30 à 50',(o,P)=>P.peak>=3&&P.peak<=5]],
 era:[['60','Années 60',(o,P)=>P.peak===6],['70','Années 70',(o,P)=>P.peak===7],['80','Années 80',(o,P)=>P.peak===8],['90','Années 90',(o,P)=>P.peak===9]],
 modern:[['2000','Années 2000',(o,P)=>P.live&&P.peak===10],['2010','Années 2010',(o,P)=>P.live&&P.peak===11],['2020','Depuis 2020',(o,P)=>P.live&&P.peak===12],['crea','Créations récentes',(o,P)=>P.live&&OT('Moderne')(o)]],
 roots:[['bible','Bibliques',OT('Hébraïque','Araméenne','Yiddish')],['grec','Grecs',OT('Grecque')],['latin','Latins',OT('Latine')],['germ','Germaniques',OT('Germanique')],['fr','Français',OT('Française')]],
 world:[['maghreb','Arabes & berbères',OT('Arabe','Berbère','Égyptienne')],['orient','Turcs, persans & kurdes',OT('Turque','Persane','Kurde','Arménienne','Babylonienne')],['anglo','Anglais & irlandais',OT('Anglaise','Irlandaise','Écossaise','Galloise')],['italien','Italiens',OT('Italienne')],['iberique','Espagnols & portugais',OT('Espagnole','Portugaise')],['nord','Nordiques',OT('Scandinave','Suédoise')],['est','Slaves & Europe de l’Est',OT('Slave','Hongroise','Roumaine','Lituanienne','Albanaise')],['asie','Asie & Océanie',OT('Japonaise','Chinoise','Sanskrit','Tibétaine','Khmère','Vietnamienne','Tamoule','Hawaïenne','Polynésienne','Aborigène')],['afrique','Afrique & Amériques',OT('Africaine','Swahili','Malgache','Amérindienne','Tupi')]],
 reg:[['breton','Bretons',OT('Bretonne')],['basque','Basques',OT('Basque')],['occitan','Occitans & provençaux',OT('Occitane','Provençale')],['celte','Celtes & autres',OT('Celte','Corse','Alsacienne','Catalane','Normande')]],
 nature:[['fleurs','Fleurs & plantes',/\b(fleur|rose|lys|lis|violette|jasmin|laurier|olivier|myrte|herbe|feuille|branche|fruit|pomme|lierre|arbre|ch[eê]ne|bois|jardin|prairie|for[eê]t)s?\b/i],['ciel','Ciel & lumière',/\b(lumi[eè]re|soleil|lune|[ée]toile|ciel|aube|aurore|astre)s?\b/i],['animaux','Animaux',/\b(lion|loup|ours|gazelle|colombe|oiseau|aigle|dauphin|louve|lionne|cerf|cheval|biche)s?\b/i],['eau','Mer & eau',/\b(mer|oc[ée]an|rivi[eè]re|source|eau|[iî]le|vague|fleuve|lac)s?\b/i],['pierres','Pierres précieuses',/\b(pierre|perle|diamant|[ée]meraude|rubis|saphir|ambre|opale|cristal)s?\b/i],['elements','Saisons & éléments',/\b(brise|vent|neige|printemps|[ée]t[ée]|automne|hiver|nuage|pluie|feu|flamme|montagne|nature|miel|vall[ée]e|terre)s?\b/i]],
 myth:[['grecque','Mythologie grecque et romaine',/mytholog|d[ée]esse|dieu grec|dieu romain|nymphe|muse\b|titan|odyss|[ée]n[ée]ide|olymp/i],['heros','Héros & légendes',/l[ée]gend|h[ée]ro[iï]ne|h[ée]ros|chevalier|arthur|f[ée]e\b|roi l[ée]gend|reine l[ée]gend/i]],
};
const RX_MYT={test:m=>SUBS.myth.some(([,,r])=>r.test(m))};
const REG_O=new Set(['Bretonne','Occitane','Basque','Provençale','Celte','Corse','Alsacienne','Catalane','Normande']);
const INT_O=new Set(['Anglaise','Irlandaise','Écossaise','Galloise','Italienne','Espagnole','Portugaise','Scandinave','Suédoise','Slave','Hongroise','Japonaise','Hawaïenne','Polynésienne','Amérindienne','Swahili','Sanskrit','Chinoise','Roumaine','Lituanienne','Tibétaine','Khmère','Malgache','Africaine']);
let D=[],BY={},ORIG=[],OFAM=[],INI=[];
function prep(rows){
 D=rows.map(([n,sx,r,o,m,y,v,c,fe],i)=>{
  const s=sx[0],x=sx.includes('x'),rk=r[12]||0,old=Math.min(...r.slice(0,6).map(v=>v||1e9));
  const best=Math.min(...r.map(v=>v||1e9)),peak=r.indexOf(best);
  const n25=c?c[1]:0,pop=n25>=500?'Très courant':n25>=100?'Courant':n25>=20?'Peu courant':'Rare';
  const t5=c&&c[2]!==''&&c[2]!=null?c[2]:null;let tr='stable';if(t5===999)tr='new';else if(t5!==null)tr=t5>=20?'up':t5<=-20?'down':'stable';else if(rk&&r[11]){const q=r[11]/rk;tr=q>1.5?'up':q<.67?'down':'stable'}else if(rk&&!r[11])tr='new';else if(!rk)tr='gone';
  const st=[],P={peak,come:old<=200&&rk&&(!r[8]||rk<r[8]),live:best<=2000||n25>=20};/* v2.9 : « Modernes » = vraiment donnés (rang ≤ 2000 ou 20 naissances en 2025), plus la moitié du fichier */
  if(r.filter(v=>v&&v<=500).length>=10)st.push('classic');/* v2.8 : parmi les 500 plus donnés sur au moins 10 des 13 périodes INSEE (310 prénoms, contre 106 avant) */
  if(tr==='up'||tr==='new')st.push('up');
  if(n25<20)st.push('rare');
  if(!r.slice(0,8).some(v=>v))st.push('new');
  const sb=[];for(const [g,L] of Object.entries(SUBS))for(const [k,,t] of L){if(t instanceof RegExp?(m&&t.test(m)):t(o,P))sb.push(g+':'+k)}
  for(const g of Object.keys(SUBS))if(sb.some(z=>z.startsWith(g+':')))st.push(g);
  return{sb,n,s,x,r,o,m,y,v:v||[],i,r25:c?c[0]:0,c25:c?c[1]:0,t5,py:c?c[3]:0,rk,pop,tr,st,peak,fe:fe||'',k:norm(n)}});
 BY=Object.fromEntries(D.map(x=>[x.n,x]));
 ORIG=[...new Set(D.filter(x=>x.o).map(x=>x.o))].sort((a,b)=>a.localeCompare(b,'fr'));
 {const c={};D.forEach(x=>{const o=ofam(x);if(o)c[o]=(c[o]||0)+1});OFAM=Object.keys(c).filter(o=>c[o]>=15).sort((a,b)=>c[b]-c[a]);OCNT=c}
 INI=[...new Set(D.map(x=>x.k[0].toUpperCase()))].filter(c=>/[A-Z]/.test(c)).sort();
}
const TREND={up:'En hausse',down:'En baisse',stable:'Stable',new:'Nouveau',gone:'Presque disparu'};
const sexLabel=x=>x.x?'MIXTE':x.s==='f'?'FILLE':'GARÇON';
const peakLabel=x=>x.py?`Année record : ${x.py}`:'Très rare en France';
const bb=n=>`${fmt(n)} ${n>1?'bébés':'bébé'}`;
const t5Txt=x=>x.t5===999?'Nouveau':x.t5===null?'Trop rare pour une tendance':(x.t5>0?'+':x.t5<0?'−':'')+fmt(Math.abs(x.t5))+' % en 5 ans';
const t5Cls=x=>x.tr==='up'||x.tr==='new'?'up':x.tr==='down'?'down':'flat';
const tChip=x=>`<span class="tchip ${t5Cls(x)}">${t5Cls(x)==='up'?'↗':t5Cls(x)==='down'?'↘':'→'} ${esc(t5Txt(x))}</span>`;
let YRS=null,yrsP=null;const loadYears=()=>yrsP||(yrsP=fetch('years.json').then(r=>r.json()).then(j=>YRS=j).catch(e=>{yrsP=null;throw e}));

/* ---------- état ---------- */
const KEY='petitnom.v1';
const ABC='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const rid=n=>Array.from({length:n},()=>ABC[Math.floor(Math.random()*ABC.length)]).join('');
const voter=()=>({votes:{},hist:[]});
const FILT=()=>({sx:'all',len:'all',pop:'all',sty:'all',or:'all',ini:'',sens:false,comp:'all',sub:'',nor:''});
/* v3.6 : origines à éviter (famille = première origine du prénom ; les prénoms d'origine inconnue restent proposés) */
/* v3.9 : origines rangées par grandes régions, dépliables (Franck) */
const OGRP=[['Langues anciennes et bibliques',['Hébraïque','Latine','Grecque','Araméenne','Égyptienne','Babylonienne','Phénicienne']],
 ['France et ses régions',['Française','Bretonne','Celte','Basque','Occitane','Provençale','Corse']],
 ['Europe du Nord et monde anglophone',['Germanique','Anglaise','Irlandaise','Écossaise','Galloise','Scandinave','Suédoise']],
 ['Europe du Sud',['Italienne','Espagnole','Portugaise','Catalane','Galicienne']],
 ['Europe de l’Est et Caucase',['Slave','Hongroise','Roumaine','Albanaise','Lituanienne','Arménienne','Yiddish']],
 ['Afrique du Nord et Moyen-Orient',['Arabe','Berbère','Turque','Persane','Kurde']],
 ['Afrique',['Africaine','Swahili','Malgache','Éthiopienne']],
 ['Asie et Océanie',['Sanskrit','Tamoule','Japonaise','Chinoise','Vietnamienne','Khmère','Indonésienne','Tibétaine','Hawaïenne','Polynésienne','Aborigène']],
 ['Amériques',['Amérindienne','Tupi']],
 ['Créations récentes',['Moderne']]];
let OCNT={};
function ogList(){const known=new Set(OGRP.flatMap(g=>g[1])),other=Object.keys(OCNT).filter(o=>!known.has(o)).sort((x,y)=>OCNT[y]-OCNT[x]);
 return OGRP.concat(other.length?[['Autres origines',other]]:[]).map(([l,a])=>[l,a.filter(o=>OCNT[o])]).filter(g=>g[1].length)}
function orGroups(f){const off=new Set(norL(f)),G=ogList(),sw=(seg,v,on,lab)=>`<button class="osw" data-seg="${seg}" data-v="${esc(String(v))}" role="switch" aria-checked="${on}" aria-label="${esc(lab)}"><i aria-hidden="true"></i></button>`;
 return`<div class="ogs">${G.map(([l,a],gi)=>{const n=a.filter(o=>off.has(o)).length,tot=a.reduce((t,o)=>t+OCNT[o],0),open=UI.og===gi;
  return`<div class="og${open?' open':''}${n===a.length?' out':''}"><div class="ogr"><button class="ogh" data-seg="ogOpen" data-v="${gi}" aria-expanded="${open}"><span><b>${esc(l)}</b><small>${n===a.length?'Mise de côté':n?n+' sur '+a.length+' mise'+(n>1?'s':'')+' de côté':a.length+' origine'+(a.length>1?'s':'')+' · '+fmt(tot)+' prénoms'}</small></span>${ic('down',18)}</button>${sw('norG',gi,n<a.length,l)}</div>
  ${open?`<div class="ogb">${a.map(o=>`<div class="ogi${off.has(o)?' out':''}"><span>${esc(o)} <small>${fmt(OCNT[o])} prénoms</small></span>${sw('norT',o,!off.has(o),o)}</div>`).join('')}</div>`:''}</div>`}).join('')}</div>
 <p class="note">${off.size?`${off.size} origine${off.size>1?'s':''} mise${off.size>1?'s':''} de côté pour cette partie. <button class="lnk" data-seg="norT" data-v="">Tout réautoriser</button>`:'Toutes les origines sont incluses. Touche une région pour voir le détail. Les prénoms d’origine inconnue restent proposés.'}</p>`}
const ofam=x=>(x.o||'').split(' et ')[0];const norL=f=>typeof f.nor==='string'&&f.nor?f.nor.split(',').filter(Boolean):[];
const newSess=()=>({seed:Math.floor(Math.random()*1e9)+1,who:'A',V:{A:voter(),B:voter()},filt:FILT(),order:'mix',round:{n:1,size:20,cnt:0},tri:null,fin:{pool:null,dec:{},veto:[],res:{A:'',B:''}},chosen:''});
function blank(){return{v:2,at:0,dev:rid(10),started:false,demo:false,theme:'auto',nom:'',moi:'',partner:'',mode:'solo',tab:'swipe',lt:'hearts',sess:{solo:newSess(),duo:newSess()},code:rid(8),joined:''}}
function demo(){const s=blank();s.demo=true;s.nom='Martin';const v=s.sess.solo.V.A;
 [['Romi','h'],['Gaspard','h'],['Louise','h'],['Aston','h'],['Lily','h'],['Basile','y'],['Ariane','y'],['Céleste','y'],['Jade','n'],['Hugo','n']].forEach(([n,t])=>{v.votes[n]=t;v.hist.push({n,k:'swipe',r:1})});s.sess.solo.round.cnt=10;return s}
const OK={sx:['all','f','m'],len:['all','c','m','l'],pop:['all','Très courant','Courant','Peu courant','Rare'],comp:['all','no','only']};
/* v2.9 : prénoms remis avec leurs accents (Elodie → Élodie…) : les votes déjà donnés suivent */
const REN={"Elie":"Élie","Eve":"Ève","Emilien":"Émilien","Emeline":"Émeline","Eloi":"Éloi","Elodie":"Élodie","Emeric":"Éméric","Eglantine":"Églantine","Emerick":"Émerick","Eliane":"Éliane","Evelyne":"Évelyne","Alisee":"Alisée","Eliette":"Éliette","Amedee":"Amédée","Yolene":"Yolène","Desiree":"Désirée","Karene":"Karène","Sosthene":"Sosthène","Irenee":"Irénée","Thimothee":"Thimothée","Alysee":"Alysée","Evariste":"Évariste","Aglaee":"Aglaée","Ephrem":"Éphrem","Emerence":"Émerence","Dorothee":"Dorothée","Leontin":"Léontin","Carene":"Carène","Euphemie":"Euphémie","Emilienne":"Émilienne","Leonne":"Léonne","Emelie":"Émélie","Evodie":"Évodie","Emerance":"Émérance","Kleber":"Kléber","Etiennette":"Étiennette","Guylene":"Guylène","Leonide":"Léonide","Expedit":"Expédit","Leoncie":"Léoncie","Arthemise":"Arthémise","Fortunee":"Fortunée","Klebert":"Klébert","Epiphane":"Épiphane","Philogene":"Philogène","Fenelon":"Fénelon","Sosthenes":"Sosthènes","Timoleon":"Timoléon","Elysee":"Élysée","Honoree":"Honorée","Alphee":"Alphée","Gislene":"Gislène","Leonarde":"Léonarde","Artemise":"Artémise","Erasme":"Érasme","Guilene":"Guilène","Pantaleon":"Pantaléon","Felicitee":"Félicitée","Clebert":"Clébert","Diogene":"Diogène","Heribert":"Héribert","Zoee":"Zoée","Eve-Marie":"Ève-Marie","Cloee":"Cloée","Violene":"Violène","Valene":"Valène","Emilie-Rose":"Émilie-Rose","Thimotee":"Thimotée","Eve-Anne":"Ève-Anne","Epiphanie":"Épiphanie","Leonia":"Léonia","Tymothee":"Tymothée","Expedite":"Expédite"};
function valid(o){/* migration et validation de ce qui est chargé */
 if(!o||(o.v!==1&&o.v!==2)||!o.sess||!o.sess.solo||!o.sess.duo)return null;
 (Array.isArray(o.custom)?o.custom:[]).forEach(c=>regCustom(c,'me'));(Array.isArray(o.cuR)?o.cuR:[]).forEach(c=>regCustom(c,String(c&&c.by||'Partenaire').slice(0,30)));
 const s=Object.assign(blank(),o);s.v=2;if(!s.dev)s.dev=rid(10);
 if(!/^[A-Z0-9]{8}$/.test(s.code||''))s.code=rid(8);if(s.joined&&!/^[A-Z0-9]{8}$/.test(s.joined))s.joined='';/* codes à 4 caractères (avant v2.8) remplacés : trop faciles à deviner */
 for(const k of['solo','duo']){const x=Object.assign(newSess(),s.sess[k]);x.V=x.V||{};
  for(const w of['A','B']){const v=Object.assign(voter(),x.V[w]);for(const o in REN)if(v.votes[o]&&!v.votes[REN[o]]){v.votes[REN[o]]=v.votes[o];delete v.votes[o]}(v.hist||[]).forEach(h=>{if(h&&REN[h.n])h.n=REN[h.n]});for(const n in v.votes)if(!BY[n]||!'ynh'.includes(v.votes[n]))delete v.votes[n];
   v.hist=(v.hist||[]).map(h=>typeof h==='string'?{n:h,k:'swipe'}:h).filter(h=>h&&BY[h.n]).slice(-300);x.V[w]=v}
  const f=Object.assign(FILT(),x.filt);for(const q in OK)if(!OK[q].includes(f[q]))f[q]='all';if(f.or!=='all'&&!ORIG.includes(f.or))f.or='all';delete f.fq;f.sens=false;x.filt=f;
  x.round=Object.assign({n:1,size:20,cnt:0},x.round);if(![20,50,100].includes(x.round.size))x.round.size=20;
  if(x.tri&&!Array.isArray(x.tri.q))x.tri=null;
  x.fin=Object.assign({pool:null,dec:{},veto:[],res:{A:'',B:''}},x.fin);if(x.fin.pool)x.fin.pool=x.fin.pool.map(n=>REN[n]||n).filter(n=>BY[n]);
  if(!['mix','pop','rand'].includes(x.order))x.order='mix';
  {const L=x.lf;x.lf=k==='duo'&&L&&typeof L.id==='string'&&Array.isArray(L.pool)?{id:L.id.slice(0,12),t:+L.t||0,pool:L.pool.filter(n=>BY[n]),p:L.p&&typeof L.p==='object'?L.p:{}}:null}s.sess[k]=x}
 s.custom=(Array.isArray(s.custom)?s.custom:[]).filter(c=>c&&BY[c.n]&&BY[c.n].cu==='me');s.cuR=(Array.isArray(s.cuR)?s.cuR:[]).filter(c=>c&&BY[c.n]&&BY[c.n].cu);if(!s.notes||typeof s.notes!=='object'||Array.isArray(s.notes))s.notes={};
 if(!['swipe','list','fin','duo'].includes(s.tab))s.tab='swipe';return s}
let keepF=null,S=null,db=null,uid=null,saveT=null,remote={},unsub=null,dbState='wait';
function save(){S.at=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}clearTimeout(saveT);saveT=setTimeout(pushDb,1200)}
const ses=()=>S.sess[S.mode];
const cur=()=>ses().V[ses().who];
const meName=()=>S.moi||'Toi';
const pname=()=>S.partner||(S.mode==='duo'&&Object.values(remote||{}).map(r=>r.name).find(n=>n&&n!=='Parent'))||'Partenaire';
const HOSTED=/^https?:$/.test(location.protocol)&&!/claude\.ai$|claudeusercontent|claude\.site/.test(location.hostname);
const whoName=w=>w==='A'?meName():pname();
const yesOf=v=>Object.keys(v.votes).filter(n=>v.votes[n]!=='n');
const heartsOf=v=>Object.keys(v.votes).filter(n=>v.votes[n]==='h');
/* v3.4 « Jamais » : veto définitif, gardé pour toutes les parties (S.never) et partagé à deux (le prénom disparaît aussi chez l'autre) */
const NV=()=>Array.isArray(S.never)?S.never:(S.never=[]);
function nvSet(){const z=new Set(NV());Object.values(remote||{}).forEach(r=>(r.never||[]).forEach(n=>z.add(n)));return z}
function nvAdd(n){if(!NV().includes(n))NV().push(n)}
function nvDel(n){S.never=NV().filter(m=>m!==n)}
/* v4.2 C : notes privées. Elles restent sur ce téléphone : jamais envoyées, ni à l'autre parent ni dans la sauvegarde en ligne */
const NOTES=()=>S.notes&&typeof S.notes==='object'&&!Array.isArray(S.notes)?S.notes:(S.notes={});
const noteOf=n=>{const t=S&&NOTES()[n];return typeof t==='string'?t:''};
function setNote(n,t){t=String(t||'').slice(0,400);if(t.trim())NOTES()[n]=t;else delete NOTES()[n]}
/* v4.2 A : prénoms ajoutés par les parents (absents des 15 000 prénoms du fichier INSEE) */
const NAME_RE=/^[A-Za-zÀ-ÖØ-öø-ÿŒœ]+(?:[ '-][A-Za-zÀ-ÖØ-öø-ÿŒœ]+)*$/;
function cleanName(t){t=String(t||'').trim().replace(/\s+/g,' ').replace(/[’`]/g,"'");if(t.length<2||t.length>30||!NAME_RE.test(t))return'';return t.toLowerCase().replace(/(^|[ '-])(\p{L})/gu,(m,a,b)=>a+b.toUpperCase())}
const syl=n=>Math.max(1,(norm(n).replace(/e$/,'').match(/[aeiouy]+/g)||[]).length);
function mkCustom(n,s,by){return{sb:[],n,s:s==='m'?'m':'f',x:s==='x',r:Array(13).fill(0),o:'',m:'',y:syl(n),v:[],i:-1,r25:0,c25:0,t5:null,py:0,rk:0,pop:'Rare',tr:'stable',st:[],peak:12,fe:'',k:norm(n),cu:by||'me'}}
function regCustom(o,by){const n=cleanName(o&&o.n);if(!n)return null;if(BY[n])return BY[n].cu?BY[n]:null;const x=mkCustom(n,o.s,by);D.push(x);BY[n]=x;poolCache.key='';return x}
const CU=()=>Array.isArray(S.custom)?S.custom:(S.custom=[]);
const nmOf=v=>v&&v!=='Parent'&&v!=='Partenaire'?v:pname();
const cuBy=x=>x.cu==='me'?'toi':nmOf(x.cu);
const findName=t=>{const k=norm(t);return k?D.find(x=>x.k===k)||null:null};
const desc=x=>x.cu?'Ajouté par '+cuBy(x):x.m||peakLabel(x);
function addCustom(n,s,t){const x=regCustom({n,s},'me');if(!x)return null;if(!CU().some(o=>o.n===x.n))CU().push({n:x.n,s:s==='x'?'x':s==='m'?'m':'f'});setVote(x.n,t==='h'?'h':'y');return x}
function delCustom(n){S.custom=CU().filter(o=>o.n!==n);for(const k of['solo','duo'])for(const w of['A','B']){const v=S.sess[k].V[w];delete v.votes[n];v.hist=v.hist.filter(h=>h.n!==n)}
 const i=D.findIndex(x=>x.n===n&&x.cu==='me');if(i>=0){D.splice(i,1);delete BY[n]}poolCache.key='';delete NOTES()[n];save()}
function partnerSets(){const s=S.sess.duo,y=new Set(yesOf(s.V.B)),h=new Set(heartsOf(s.V.B));
 Object.values(remote).forEach(r=>{r.yes.forEach(n=>y.add(n));r.hearts.forEach(n=>h.add(n))});return{y,h}}
function matches(){if(S.mode!=='duo')return[];const p=partnerSets().y,a=S.sess.duo.V.A,z=nvSet();return yesOf(a).filter(n=>p.has(n)&&!z.has(n)).sort((x,z)=>(a.votes[z]==='h')-(a.votes[x]==='h'))}
function counts(){const v=cur();return{yes:yesOf(v).length,hearts:heartsOf(v).length,m:matches().length}}

/* ---------- filtres et pioche ---------- */
function rnd(seed){let s=seed%2147483647||7;return()=>(s=s*16807%2147483647)/2147483647}
function passes(x,f){
 if(f.sx==='f'&&x.s!=='f'&&!x.x)return false;if(f.sx==='m'&&x.s!=='m'&&!x.x)return false;
 const L=x.n.length;if(f.len==='c'&&L>4)return false;if(f.len==='m'&&(L<5||L>6))return false;if(f.len==='l'&&L<7)return false;
 if(f.pop!=='all'&&x.pop!==f.pop)return false;if(f.sty!=='all'&&!styOK(x,f))return false;
 if(f.or!=='all'&&x.o!==f.or)return false;if(f.nor&&norL(f).includes(ofam(x)))return false;if(f.ini&&x.k[0].toUpperCase()!==f.ini)return false;if(f.sens&&!x.m)return false;if(f.comp==='no'&&x.n.includes('-'))return false;if(f.comp==='only'&&!x.n.includes('-'))return false;return true}
let poolCache={key:'',list:[]};
const styL=f=>f.sty&&f.sty!=='all'?f.sty.split(',').filter(k=>STY_S[k]):[];
const subL=f=>f.sub?f.sub.split(',').filter(Boolean):[];
function styOK(x,f){const L=styL(f);if(!L.length)return true;const sub=subL(f);
 return L.some(g=>{if(!x.st.includes(g))return false;const mine=sub.filter(z=>z.startsWith(g+':'));return !mine.length||mine.some(z=>x.sb.includes(z))})}
function togSty(f,k){const L=styL(f),i=L.indexOf(k);if(i>=0){L.splice(i,1);f.sub=subL(f).filter(z=>!z.startsWith(k+':')).join(',')}else L.push(k);f.sty=L.length?L.join(','):'all';if(!L.length)f.sub=''}
function togSub(f,z){const L=subL(f),i=L.indexOf(z);if(i>=0)L.splice(i,1);else L.push(z);f.sub=L.join(',')}
function normF(f){if(typeof f.nor!=='string')f.nor='';f.sty=styL(f).join(',')||'all';if(f.sty==='all')f.sub='';if(typeof f.sub!=='string')f.sub='';if(f.pop&&f.pop!=='all')f.pop='all'}
const codeSeed=c=>{let h=7;for(const ch of String(c))h=(h*31+ch.charCodeAt(0))%2147483000;return h+1};
function pool(){normF(ses().filt);const s=ses(),seed=S.mode==='duo'?codeSeed(duoCode()):s.seed,key=S.mode+seed+s.order+JSON.stringify(s.filt);if(poolCache.key===key)return poolCache.list;
 const r=rnd(seed);let arr=D.map(x=>{const u=r();let w=1;
  if(s.order==='mix'){/* v2.9 : on part des prénoms donnés aujourd'hui (rang depuis 1990 et naissances 2025), les curiosités restent possibles mais rares */
   const rec=Math.min(...x.r.slice(9).filter(v=>v>0),1e5),br=Math.min(...x.r.filter(v=>v>0),1e5);w=1/(1+rec/200)**1.6+.15/(1+br/150)**1.5;
   if(x.c25<5)w*=.08;else if(x.c25<20)w*=.35;if(x.m)w*=/^(Variante|Forme|Féminin|Masculin|Diminutif)/.test(x.m)?1.5:3;else w*=.3}
  return[s.order==='pop'?(x.rk||1e6)+u:s.order==='rand'?u:-Math.log(u+1e-9)/w,x]});
 arr.sort((a,b)=>a[0]-b[0]);const list=arr.map(a=>a[1]).filter(x=>passes(x,s.filt));poolCache={key,list};return list}
/* v2.8 : suggestions selon les goûts. Après 12 réponses, chaque trait d'un prénom (sexe, origine, styles, époque, longueur,
   fréquence, syllabes) reçoit une note : +1 par oui, +2 par coup de cœur, -1 par non. Les cartes dont les traits plaisent
   remontent ; les autres restent dans la pioche (pas de bulle fermée). Recalculé toutes les 10 réponses pour que la
   carte suivante, déjà visible derrière, ne change pas sous les yeux. */
const feats=x=>{const L=x.n.length;return['s:'+x.s,'s:'+x.s,'o:'+(x.o||'?').split(/ et |, /)[0],'p:'+x.peak,'l:'+(L<=4?'c':L<=6?'m':'l'),'f:'+x.pop,'y:'+Math.min(x.y||2,4),...x.st.filter(k=>k!=='rare'&&k!=='new'),...x.sb]};
let tasteC={key:'',list:null};
function tasteInfo(v){const ns=Object.keys(v.votes),pos=ns.filter(n=>v.votes[n]!=='n').length;return{n:ns.length,pos,on:ses().order==='mix'&&ns.length>=12&&pos>=3}}
function tasteOrder(base,v){const t=tasteInfo(v);if(!t.on)return base;
 const key=poolCache.key+S.mode+ses().who+Math.floor(t.n/10);if(tasteC.key===key)return tasteC.list;
 const sc={},ct={};for(const n in v.votes){const x=BY[n];if(!x)continue;const w=v.votes[n]==='h'?2:v.votes[n]==='y'?1:-1;for(const f of feats(x)){sc[f]=(sc[f]||0)+w;ct[f]=(ct[f]||0)+1}}
 const aff=f=>sc[f]?sc[f]/(ct[f]+4):0;
 const list=base.map((x,i)=>{let a=0;for(const f of feats(x))a+=aff(f);a=Math.max(-2,Math.min(2,a));return[(i+1)*Math.exp(-1.1*a),x]}).sort((a,b)=>a[0]-b[0]).map(a=>a[1]);
 tasteC={key,list};return list}
function deck(){const s=ses(),v=cur().votes;
 const z=nvSet();if(s.tri){return s.tri.q.slice(s.tri.i).filter(n=>v[n]&&v[n]!=='n'&&!z.has(n)).map(n=>BY[n])}
 let L=tasteOrder(pool(),cur()).filter(x=>!v[x.n]&&!z.has(x.n));if(S.mode!=='duo')return L;
 /* v4.2 : les prénoms ajoutés par l'autre parent arrivent en premier, quels que soient les filtres */
 const C=D.filter(x=>x.cu&&x.cu!=='me'&&!v[x.n]&&!z.has(x.n));if(C.length){const cs=new Set(C);L=[...C,...L.filter(x=>!cs.has(x))]}
 /* À deux : les oui de l'autre parent passent en premier (une carte sur deux), pour faire naître les matchs vite */
 const s2=ses(),o=s2.who==='A'?partnerSets().y:new Set(yesOf(s2.V.A));if(!o.size)return L;
 const P=L.filter(x=>o.has(x.n));if(!P.length)return L;const Q=L.filter(x=>!o.has(x.n)),out=[];
 let t=(s2.round.cnt||0)%2===0;while(P.length||Q.length){const a=t&&P.length||!Q.length?P:Q;out.push(a.shift());t=!t}
 if(C.length){const cs=new Set(C);return[...C,...out.filter(x=>!cs.has(x))]}return out}
function fltLabel(f){const p=[f.sx==='f'?'Filles':f.sx==='m'?'Garçons':'Filles et garçons'];
 if(f.sty!=='all')p.push(styL(f).map(k=>STY_S[k]).join(' + '));
 if(f.pop!=='all')p.push(f.pop);if(f.len!=='all')p.push({c:'Courts',m:'Moyens',l:'Longs'}[f.len]);
 if(f.or!=='all')p.push(f.or);if(norL(f).length)p.push(norL(f).length===1?'1 origine mise de côté':norL(f).length+' origines mises de côté');if(f.ini)p.push('En '+f.ini);if(f.comp==='no')p.push('Sans composés');if(f.comp==='only')p.push('Composés');if(p.length===1)p.push('tous les styles');return p.join(' · ')}
function proches(x){const k=x.k.slice(0,3);let r=x.v.slice(0,2);
 if(r.length<2)r=r.concat(D.filter(y=>y!==x&&(y.s===x.s||y.x)&&y.k.startsWith(k)&&!r.includes(y.n)).slice(0,2-r.length).map(y=>y.n));
 if(r.length<2&&x.m)r=r.concat(D.filter(y=>y!==x&&y.m===x.m&&!r.includes(y.n)).slice(0,2-r.length).map(y=>y.n));return r.slice(0,2)}
const nmStyle=(n,max=68)=>`font-size:min(${max}px,calc((min(100vw,520px) - 84px) / ${(n.length*.6+.4).toFixed(2)}))`;
const withNom=n=>S.nom?n+' '+S.nom:n;

/* ---------- courbes de popularité ---------- */
function spark(x,w=96,h=28){const r=x.r,Y=v=>v?Math.max(2,Math.min(h-2,(Math.log10(v)/4)*h)):h;const dx=w/(r.length-1);
 const pts=r.map((v,i)=>[i*dx,Y(v)]);const d=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
 return`<svg viewBox="0 0 ${w} ${h}" aria-hidden="true"><path d="${d} L${w} ${h} L0 ${h}Z" fill="var(--bdg,var(--accent))" opacity=".14"/><path d="${d}" fill="none" stroke="var(--bdg,var(--accent))" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${pts[pts.length-1][0]}" cy="${pts[pts.length-1][1]}" r="3" fill="var(--bdg,var(--accent))"/></svg>`}
function drawBars(el,c,x){const W=el.clientWidth||320,H=el.clientHeight||170,L=34,R=6,T=26,B=22,n=c.length,y0=2000;
 const mx=Math.max(...c,1),st=[1,2,5,10,20,50,100,200,500,1000,2000,5000,10000].find(v=>mx/v<=4)||10000,top=Math.ceil(mx/st)*st;
 const bw=(W-L-R)/n,Y=v=>T+(1-v/top)*(H-T-B),ticks=[];for(let v=0;v<=top;v+=st)ticks.push(v);
 const li=c.length-1;
 el.innerHTML=`<svg role="img" aria-label="Naissances de ${esc(x.n)} par an, de 2000 à 2025 : ${fmt(c[li])} en 2025">${ticks.map(t=>`<line x1="${L}" x2="${W-R}" y1="${Y(t)}" y2="${Y(t)}" stroke="var(--line)"/><text x="${L-6}" y="${Y(t)+4}" text-anchor="end">${fmt(t)}</text>`).join('')}
 ${c.map((v,i)=>`<rect class="${i===li?'last':''}" x="${(L+i*bw+bw*.16).toFixed(1)}" y="${Y(v).toFixed(1)}" width="${(bw*.68).toFixed(1)}" height="${Math.max(0,Y(0)-Y(v)).toFixed(1)}" rx="${Math.min(3,bw*.3).toFixed(1)}" style="--d:${i*18}ms"/>`).join('')}
 ${[2000,2005,2010,2015,2020,2025].map(yr=>`<text x="${(L+(yr-y0)*bw+bw/2).toFixed(1)}" y="${H-5}" text-anchor="middle">${yr}</text>`).join('')}
 <text class="vl" x="${Math.min(W-R-2,L+li*bw+bw/2).toFixed(1)}" y="${(Y(c[li])-8).toFixed(1)}" text-anchor="end">${fmt(c[li])}</text></svg>`}
/* ---------- lecture à voix haute (synthèse vocale de l'appareil, en français) ---------- */
const TTS=window.speechSynthesis;let frVoice=null;
function pickVoice(){if(!TTS)return;const v=TTS.getVoices();frVoice=v.find(x=>/^fr[-_]FR/i.test(x.lang)&&/Thomas|Amélie|Audrey|Google/i.test(x.name))||v.find(x=>/^fr[-_]FR/i.test(x.lang))||v.find(x=>/^fr/i.test(x.lang))||null}
if(TTS){pickVoice();TTS.addEventListener&&TTS.addEventListener('voiceschanged',pickVoice)}
function say(t){if(!TTS||!window.SpeechSynthesisUtterance){toast("La lecture à voix haute n'est pas disponible ici");return}
 try{TTS.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='fr-FR';try{if(frVoice)u.voice=frVoice}catch(_){}u.rate=.85;u.pitch=1;TTS.speak(u)}catch(e){toast("La lecture à voix haute n'est pas disponible ici")}}
const sayBtn=n=>`<button class="say" data-say="${esc(n)}" aria-label="Écouter ${esc(n)}${S.nom?' puis avec le nom de famille':''}">${ic('sound',20)}</button>`;
document.addEventListener('click',e=>{const t=e.target.closest('[data-say]');if(!t)return;e.stopPropagation();e.preventDefault();
 const n=t.dataset.say;if(t.classList.contains('say')&&S&&S.nom&&!n.includes(' ')){say(n);setTimeout(()=>{if(!TTS||!TTS.speaking)say(withNom(n));else{let k=0;const w=setInterval(()=>{if(!TTS.speaking||++k>50){clearInterval(w);setTimeout(()=>say(withNom(n)),350)}},120)}},400)}else say(n)},true);
/* ---------- composants ---------- */
const MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const FE_PAYS={it:'calendrier italien',es:'calendrier espagnol',pt:'calendrier portugais',de:'calendrier allemand',en:'calendrier anglais',ro:'calendrier roumain',pl:'calendrier polonais',cz:'calendrier tchèque',se:'calendrier suédois',no:'calendrier norvégien',dk:'calendrier danois'};
function feLabel(x,long){if(!x.fe)return long?'Pas de saint de ce nom au calendrier':'Aucune';const [a,rt]=x.fe.split('>'),[d,cc]=a.split('@'),j=+d.slice(2),t=(j===1?'1er':j)+' '+MOIS[+d.slice(0,2)-1];return long?t+(rt?' (par variante de '+esc(rt)+')':'')+(cc?' (fête au '+(FE_PAYS[cc]||cc)+')':''):t}
function card(x,cls=''){const prox=proches(x);return`<div class="card ${x.s} ${cls}">
 <div class="ctop"><span class="badge">${sexLabel(x)}</span><span class="ctr"><button class="nvb" data-vote="x" aria-label="Jamais : ne plus jamais proposer ${esc(x.n)}">${ic('ban',15)}Jamais</button>${sayBtn(x.n)}</span></div>
 <div class="nm" style="${nmStyle(x.n)}">${esc(x.n)}</div>${x.cu?`<div class="sens none">Prénom ajouté par ${esc(cuBy(x))}</div>
 <div class="panel"><div class="facts"><div><small>Ajouté par</small><b>${esc(cuBy(x)==='toi'?'Toi':cuBy(x))}</b></div><div><small>Fête</small><b>Inconnue</b></div><div><small>Rythme</small><b>${pl(x.y,'syllabe')}</b></div></div>
 <div class="facts f2"><div><small>Nés en 2025</small><b>Hors liste</b></div><div><small>Sur 5 ans</small><b>Hors liste</b></div><div><small>Année record</small><b>Hors liste</b></div></div>
 <div class="pr opt"><span>Chiffres</span><span>Pas dans le fichier INSEE de Petit Nom</span></div>
 ${S.nom?`<div class="pr opt"><span>Avec ton nom</span><span class="se">${esc(withNom(x.n))}</span></div>`:''}
 <button class="pr link" data-a="fiche" data-n="${esc(x.n)}"><span style="color:var(--ink)">Fiche complète</span>${ic('chev',18)}</button></div></div>`:`<div class="sens${x.m?'':' none'}">${x.m?'« '+esc(x.m)+' »':'Sens pas encore connu'}</div>
 <div class="panel"><div class="facts"><div><small>Origine</small><b>${esc(x.o||'Inconnue')}</b></div><div><small>Fête</small><b>${feLabel(x)}</b></div><div><small>En France</small><b>${esc(x.pop)}</b></div></div>
 <div class="facts f2"><div><small>Nés en 2025</small><b>${x.c25?fmt(x.c25):'Très rare'}</b></div><div><small>Sur 5 ans</small><b class="tv ${t5Cls(x)}">${x.t5===999?'Nouveau':x.t5===null?'Trop rare':(t5Cls(x)==='up'?'↗ ':t5Cls(x)==='down'?'↘ ':'→ ')+(x.t5>0?'+':x.t5<0?'−':'')+fmt(Math.abs(x.t5))+' %'}</b></div><div><small>Année record</small><b>${x.py||'Inconnue'}</b></div></div>
 <div class="pr opt"><span>Proches</span><span>${prox.length?prox.map(esc).join(' · '):'Aucun'}</span></div>
 ${S.nom?`<div class="pr opt"><span>Avec ton nom</span><span class="se">${esc(withNom(x.n))}</span></div>`:''}
 <button class="pr link" data-a="fiche" data-n="${esc(x.n)}"><span style="color:var(--ink)">Fiche complète</span>${ic('chev',18)}</button></div></div>`}`}
function miniCard(x,cls){return`<div class="card ${x.s} ${cls}"><div class="ctop"><span class="badge">${sexLabel(x)}</span>${x.s==='f'?`<span class="spark">${ic('spark',16,2.2)}</span>`:''}</div><div class="nm">${esc(x.n)}</div><div class="sens">« ${esc(x.m)} »</div></div>`}
function swComp(attr,f){const on=f.comp!=='no';return`<button class="swc" ${attr}="comp" data-v="${on?'no':'all'}" role="switch" aria-checked="${on}"><span><b>Prénoms composés</b><small>${f.comp==='only'?'Seulement les composés':on?'Inclus (Marie-Lou, Jean-Paul…)':'Exclus de la partie'}</small></span><i aria-hidden="true"></i></button>`}
const STY_O=[['all','Tous les styles','Aucun tri sur le style'],['classic','Classiques','Parmi les 500 plus donnés pendant au moins 10 des 13 périodes depuis 1900'],['retro','Rétro','Au sommet avant 1960, d’après les naissances INSEE ; certains reviennent à la mode'],['era','Vintage','Au sommet entre 1960 et 1999, d’après les naissances INSEE'],['modern','Modernes','Au sommet depuis 2000 et vraiment donnés aujourd’hui (au moins 20 bébés en 2025 ou parmi les 2 000 premiers), d’après l’INSEE'],['roots','Racines','D’origine biblique, grecque, latine, germanique ou française'],['world','Du monde','D’origine arabe, berbère, turque, anglaise, italienne, espagnole, slave, asiatique, africaine et plus'],['nature','Nature','Leur sens évoque une fleur, un astre, un animal ou la mer'],['myth','Légendes','Venus de la mythologie, des légendes et des héros'],['reg','Régionaux','Bretons, basques, occitans, celtes ou provençaux']];
const POP_O=[['all','Toutes les fréquences','Du plus courant au plus rare'],['Très courant','Très courants','500 bébés ou plus en 2025'],['Courant','Courants','De 100 à 499 bébés en 2025'],['Peu courant','Peu courants','De 20 à 99 bébés en 2025'],['Rare','Rares','Moins de 20 bébés en 2025, pour sortir du lot']];
function optList(attr,id,opts,f){normF(f);
 return`<div class="ol" role="radiogroup">${opts.map(([k,t,d])=>{const g={...f,[id]:k},m=D.filter(x=>passes(x,g)),ex=k==='all'?[]:m.slice().sort((a,b)=>b.c25-a.c25).slice(0,3).map(x=>x.n);
  return`<button ${attr}="${id}" data-v="${esc(k)}" role="radio" aria-checked="${f[id]===k}" aria-pressed="${f[id]===k}"><i aria-hidden="true"></i><span class="ot"><b>${t}</b><small>${d}</small>${ex.length?`<em>${ex.map(esc).join(', ')}…</em>`:''}</span><span class="oc">${fmt(m.length)}</span></button>`}).join('')}</div>`}
function seg(id,opts,val){return`<div class="seg" role="group">${opts.map(([v,l])=>`<button data-seg="${id}" data-v="${v}" aria-pressed="${v===val}">${l}</button>`).join('')}</div>`}
const av=x=>`<span class="av ${x.s}" aria-hidden="true">${esc(x.n[0])}</span>`;
function row(n,o={}){const x=BY[n],st=cur().votes[n];return`<div class="li" data-row="${esc(n)}">${o.del?`<button class="del" data-a="remove" data-n="${esc(n)}" aria-label="Supprimer ${esc(n)}" tabindex="-1">${ic('no',18)}<span>Supprimer</span></button>`:''}<div class="in">
 ${av(x)}<button class="tx" data-a="fiche" data-n="${esc(n)}"><div class="n">${esc(n)}</div><div class="d">${esc(o.d||desc(x))}</div>${noteOf(n)?`<div class="nt">${ic('pen',13)}${esc(noteOf(n))}</div>`:''}</button>
 ${o.back?`<button class="back" data-a="unnever" data-n="${esc(n)}">Remettre</button>`:''}${o.star!==false?`<button class="star ${st==='h'?'on':''}" data-a="star" data-n="${esc(n)}" aria-label="${st==='h'?'Retirer le coup de cœur de '+esc(n):'Coup de cœur pour '+esc(n)}" aria-pressed="${st==='h'}">${st==='h'?icf('heart',22):ic('heart',22)}</button>`:''}</div></div>`}
function pic(k){return k==='medal'?ILL.medal():ILL.sleep()}

/* ---------- écrans ---------- */
/* v3.6 : état « à deux » toujours visible dans l'en-tête (Franck ne savait pas si les deux téléphones étaient reliés) */
function linkPill(){const o=Object.values(remote||{});
 const [c,t]=o.length?['on','Relié à '+o.map(x=>x.name).join(', ')]:dbState==='wait'?['wait','Connexion…']:dbState==='off'?['off','Hors ligne · votez à tour de rôle']:['wait','En attente de l’autre'];
 return`<button class="lk ${c}" data-tab="duo" aria-label="À deux : ${esc(t)}"><i></i><span>${esc(t)}</span></button>`}
function header(){const t=S.tab,hd=$('#hd');hd.style.display=S.started?'':'none';if(!S.started){hd.innerHTML='';return}
 if(t==='swipe'){const s=ses(),who=S.mode==='duo'?'':'Solo'+(S.moi?' · '+S.moi:'');
  hd.innerHTML=`<div class="tt"><div class="brand logo"><span class="pn-mark" aria-hidden="true"><svg class="mc" viewBox="0 0 100 60"><path d="M22 58a17 17 0 0 1 1-34 24 24 0 0 1 45-8 19 19 0 0 1 30 14 15 15 0 0 1-4 28z" fill="var(--cloud)"/></svg><svg class="mh" viewBox="0 0 24 24"><path d="M12 21s-8.5-5.2-8.5-11.3A4.8 4.8 0 0 1 12 6.8a4.8 4.8 0 0 1 8.5 2.9C20.5 15.8 12 21 12 21z" fill="var(--yes)"/></svg></span><span class="pn-word">petit nom<i>.</i></span></div>${S.mode==="duo"?linkPill():`<div class="sub">${esc(who)}</div>`}</div>${thBtn()}<button class="rb" data-a="filters" aria-label="Filtres">${ic('filter')}</button><button class="rb" data-a="settings" aria-label="Réglages">${ic('gear')}</button>`}
 else hd.innerHTML=`<div class="tt"></div>${thBtn()}<button class="rb" data-a="settings" aria-label="Réglages">${ic('gear')}</button>`}
function vHome(){const a=BY.Louise,b=BY.Gaspard;return`<div class="home"><span class="blob" style="width:300px;height:300px;right:-110px;top:-70px;background:var(--f-bg)"></span><span class="blob" style="width:220px;height:220px;left:-100px;top:320px;background:var(--m-bg)"></span><div class="mini">${miniCard(a,'a')}${miniCard(b,'b')}</div>
 <h1 class="hero">Deux oui.<br><em>Un prénom.</em></h1><p style="color:var(--t2);margin:0 0 8px">Chacun choisit de son côté parmi ${fmt(D.length)} prénoms. Petit Nom ne garde que ceux qui vous rapprochent.</p>
 <div class="feat"><span class="ic" style="background:var(--f-bg);color:var(--f-nm)">${ic('swipe',22)}</span><div><b>Swipez par manches</b><span>Oui, non ou coup de cœur, avec le sens et la courbe de popularité.</span></div></div>
 <div class="feat"><span class="ic" style="background:var(--m-bg);color:var(--m-nm)">${ic('duo',22)}</span><div><b>À deux</b><span>Seuls vos oui communs apparaissent.</span></div></div>
 <div class="feat"><span class="ic" style="background:var(--miel-soft);color:var(--miel)">${ic('cup',22)}</span><div><b>La finale</b><span>Vos coups de cœur s'affrontent en duels.</span></div></div>
 <button class="btn" data-a="start" style="margin-top:18px">Commencer</button>
 <div class="lock">${ic('lock',14)} Sans compte à créer · tes votes restent à toi</div></div>`}
function vSwipe(){const s=ses(),c=counts(),dk=deck();let h='';
 if(s.tri){const tot=s.tri.q.length,i=Math.min(s.tri.i,tot);
  h+=`<div class="banner"><div><b>Tri de tes oui</b>${i} sur ${tot} · Non retire le prénom de ta liste</div><button data-a="tristop">Arrêter</button></div>
  <div class="bar"><i style="width:${tot?i/tot*100:0}%"></i></div>`;
  if(!dk.length)return h+`<div class="sum">${pic('medal')}<div class="big">Tri terminé</div><p style="color:var(--t2)">Il te reste ${pl(c.yes,'oui','oui')} dont ${pl(c.hearts,'coup de cœur','coups de cœur')}.</p><div class="stack3"><button class="btn" data-a="tristop">Revenir aux manches</button><button class="btn alt" data-tab="list">Voir ma liste</button></div></div>`}
 else{const r=s.round,p=pool(),left=dk.length;
  h+=`<div class="row"><span>Manche ${r.n} · ${Math.min(r.cnt+1,r.size)} sur ${r.size}</span><span><b>${c.yes} ${c.yes>1?'retenus':'retenu'}</b>${c.hearts?` dont ${pl(c.hearts,'coup de cœur','coups de cœur')}`:''}</span></div>
  <div class="bar"><i style="width:${Math.min(100,r.cnt/r.size*100)}%"></i></div>
  <div class="fltr"><button class="flt" data-a="filters">${esc(fltLabel(s.filt))} ${ic('down',16)}</button><button class="rb fsr" data-a="search" aria-label="Chercher un prénom">${ic('search',20)}</button></div>`;
  if(r.cnt>=r.size&&left){const v=cur(),mine=v.hist.filter(x=>x.k==='swipe'&&x.r===r.n),ys=mine.filter(x=>v.votes[x.n]&&v.votes[x.n]!=='n').length,hs=mine.filter(x=>v.votes[x.n]==='h').length;
   return h+`<div class="sum">${pic('medal')}<div class="big">Manche ${r.n} terminée</div><div class="stats"><div><b>${r.size}</b><span>vus</span></div><div><b>${ys}</b><span>oui</span></div><div><b>${hs}</b><span>${hs>1?'coups de cœur':'coup de cœur'}</span></div></div>
   <div class="stack3"><button class="btn" data-a="nextround">Manche ${r.n+1}</button><button class="btn alt" data-a="tri" ${c.yes<2?'disabled':''}>${ic('sort',18)} Trier mes ${c.yes} oui</button><button class="btn alt" data-tab="list">Voir ma liste</button></div>
   <p class="note">Le tri repasse tes oui un par un : garde, mets en coup de cœur ou retire.</p></div>`}
  if(!left)return h+`<div class="empty">${pic()}<div class="h1">Tu as tout vu</div><p>${p.length?'Tous les prénoms de ce filtre ont reçu une réponse.':'Aucun prénom ne correspond à ces filtres.'}</p><div class="two">${p.length?`<button class="btn alt" data-a="filters">Changer les filtres</button>`:D.length?`<button class="btn alt" data-a="fltall">Tout remettre</button>`:`<button class="btn alt" data-a="hardreload">Recharger l'app</button>`}<button class="btn" data-tab="list">Voir ma liste</button></div></div>`}
 const x=dk[0],g=dk[1];h+=`<div class="deck">${g?card(g,'ghost'):''}<div class="top" id="top">${card(x)}</div></div>`;
 h+=`<div class="acts"><button class="s" data-a="undo" ${cur().hist.length?'':'disabled'}><span class="c">${ic('undo',20)}</span>Annuler</button>
 <button class="l" data-vote="n"><span class="c">${ic('no',26)}</span>${s.tri?'Retirer':'Non'}</button>
 <button class="s heart" data-vote="h"><span class="c">${icf('heart',24)}</span>Cœur</button>
 <button class="l yes" data-vote="y"><span class="c">${ic('yes',30,2.6)}</span>${s.tri?'Garder':'Oui'}</button></div>`;
 if(S.demo&&!s.tri)h+=`<p class="note" style="text-align:center">Exemple : quelques votes sont déjà faits. Réglages › Réinitialiser pour repartir de zéro.</p>`;
 return h}
let q='',qMax=40;
function vList(){const v=cur(),c=counts();let lt=S.lt;if(lt==='m'&&S.mode!=='duo')lt='hearts';
 const opts=[['hearts','Cœurs · '+c.hearts],['yes','Oui · '+c.yes]];if(S.mode==='duo')opts.push(['m','Matchs · '+c.m]);if(NV().length||lt==='nv')opts.push(['nv','Jamais · '+NV().length]);
 let h=`<div class="lh">${ILL.listHead()}<h1 class="h1">Ta liste</h1></div><label class="search">${ic('search',18)}<span class="sr">Chercher un prénom</span><input id="q" type="search" placeholder="Chercher parmi ${fmt(D.length)} prénoms" value="${esc(q)}" autocomplete="off"></label>`;
 if(q.trim()){const k=norm(q.trim());const r=D.filter(x=>x.k.includes(k)||(x.m&&norm(x.m).includes(k))||(x.o&&norm(x.o).includes(k)));
  r.sort((a,b)=>(b.k.startsWith(k))-(a.k.startsWith(k))||(a.rk||1e6)-(b.rk||1e6));
  h+=`<div class="gl">${pl(r.length,'résultat')}</div>`+(r.length?`<div class="grp">${r.slice(0,qMax).map(x=>row(x.n,{d:desc(x)+' · '+({y:'oui',h:'coup de cœur',n:'non'}[v.votes[x.n]]||'pas encore vu')})).join('')}</div>${r.length>qMax?`<button class="more" data-a="qmore">Voir ${Math.min(40,r.length-qMax)} de plus</button>`:''}`:`<p class="note">Aucun prénom ne contient « ${esc(q)} ».</p>`)+(addOffer(q).replace('data-addn','data-a="addname" data-n'));return h}
 h+=seg('lt',opts,lt);if(lt!=='m'&&lt!=='nv'&&yesOf(v).length)h+=`<p class="note lhelp">Glisse une ligne vers la gauche pour faire apparaître « Supprimer ». Touche le cœur pour l'envoyer en finale.</p>`;/* v2.9 : l'aide en haut, plus jamais cachée sous le bouton de la finale */
 const hearts=heartsOf(v),others=yesOf(v).filter(n=>v.votes[n]!=='h');
 const grp=(t,arr,o)=>arr.length?`<div class="gl">${t}</div><div class="grp">${arr.map(n=>row(n,o)).join('')}</div>`:'';
 if(lt==='nv'){h+=NV().length?`<p class="note lhelp">Ces prénoms ne te seront plus jamais proposés${S.mode==='duo'?', ni à '+esc(pname()):''}. Touche « Remettre » pour changer d'avis.</p>`+grp('Jamais',[...NV()].reverse(),{star:false,back:true}):`<p class="note">Aucun prénom écarté pour toujours. Touche « Jamais » sur une carte pour qu'un prénom ne revienne plus.</p>`}
 else if(lt==='m'){const m=matches();h+=m.length?grp('Vos oui communs',m,{star:false}):`<p class="note">Aucun prénom commun pour l'instant. Les matchs apparaissent dès que ${esc(pname())} a voté.</p>`}
 else if(!yesOf(v).length)h+=`<div class="empty">${pic()}<div class="h1">Ta liste dort encore</div><p>Swipe quelques prénoms : tes oui et tes coups de cœur viendront ici.</p><button class="btn" data-tab="swipe" style="max-width:260px;margin:0 auto">${ic('swipe',20)} Commencer à swiper</button></div>`;
 else if(lt==='hearts')h+=hearts.length?grp('En finale',hearts,{del:true}):`<p class="note">Aucun coup de cœur. Touche le cœur d'un prénom pour l'envoyer en finale.</p>`;
 else h+=grp('En finale',hearts,{del:true})+grp('Autres oui',others,{del:true});
 h+=`<button class="more addl" data-a="addname">${ic('plus',18)} Ajouter un prénom absent de la liste</button>`;
 const fp=finPool(),f=ses().fin,running=f.pool&&!runFin().done;
 if(S.mode==='duo'&&ses().lf)return h+`<div class="fix"><button class="btn" data-tab="fin">${ic('cup',20)} Reprendre la finale à deux</button></div>`;
 h+=`<div class="fix"><button class="btn" data-a="finstart" ${!running&&fp.list.length<2?'disabled':''}>${ic('cup',20)} ${running?'Reprendre la finale':'Lancer la finale · '+pl(fp.list.length,'prénom')}</button></div>`;return h}

/* ---------- finale ---------- */
function finPool(){const s=ses(),v=cur();
 if(S.mode==='duo'){const m=matches(),res=[s.fin.res.A,s.fin.res.B].filter(n=>n&&BY[n]&&!m.includes(n));return{list:[...m,...res],kind:'duo',m:m.length}}
 const h=heartsOf(v);return h.length>=2?{list:h,kind:'hearts'}:{list:yesOf(v),kind:'yes'}}
function eligible(n){const s=ses();if(S.mode==='duo'){return matches().includes(n)||s.fin.res.A===n||s.fin.res.B===n}const v=cur().votes[n];return v==='y'||v==='h'}
/* Finale v2.8 : tri par insertion (recherche dichotomique). Chaque duel place un prénom dans le classement,
   ce qui donne un classement complet et cohérent en ~n·log2(n) duels, au lieu d'un seul gagnant. */
const dkey=(a,b)=>a<b?a+'|'+b:b+'|'+a;
function runFin(F,all){const f=F||ses().fin;const p=(f.pool||[]).filter(n=>BY[n]&&!f.veto.includes(n)&&(all||eligible(n)));const st={};p.forEach(n=>st[n]={w:0,d:0});
 const dec={};for(const k in f.dec){const[a,b]=k.split('|');if(a&&b)dec[dkey(a,b)]={w:f.dec[k],k}}
 let total=0;for(let k=1;k<p.length;k++)total+=Math.ceil(Math.log2(k+1));
 if(p.length<2)return{p,rank:p.slice(),champ:p[0],cur:null,played:[],st,total,done:true};
 const rank=[p[0]],played=[];let c=null;
 outer:for(let i=1;i<p.length;i++){const x=p[i];let lo=0,hi=rank.length;
  while(lo<hi){const mid=(lo+hi)>>1,y=rank[mid],d=dec[dkey(x,y)];
   if(!d||(d.w!==x&&d.w!==y)){c=[y,x];break outer}
   played.push(d.k);st[x].d++;st[y].d++;st[d.w].w++;if(d.w===x)hi=mid;else lo=mid+1}
  rank.splice(lo,0,x)}
 const left=c?p.slice(p.indexOf(c[1])):[];
 return{p,rank:c?rank:rank,champ:c?null:rank[0],cur:c,played,st,total:Math.max(total,played.length+(c?1:0)),done:!c,left}}
function rescueUI(){const s=ses(),m=new Set(matches()),ps=partnerSets();
 const mine=heartsOf(s.V.A).filter(n=>!m.has(n)),theirs=[...ps.h].filter(n=>!m.has(n)&&BY[n]);
 const chips=(w,arr)=>arr.length?`<div class="chips">${arr.slice(0,12).map(n=>`<button data-a="rescue" data-w="${w}" data-n="${esc(n)}" aria-pressed="${s.fin.res[w]===n}">${esc(n)}</button>`).join('')}</div>`:`<p class="note">Aucun coup de cœur à repêcher.</p>`;
 return`<div class="gl">Repêcher un coup de cœur (un par parent)</div><div class="resc"><div class="lbl">De ${esc(meName())}</div>${chips('A',mine)}<div class="lbl">De ${esc(pname())}</div>${chips('B',theirs)}</div>`}
/* ---------- finale : animations (entrée des duels, choix, révélation du gagnant) ---------- */
let finKey='';
const RM=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function confetti(){if(RM())return'';const C=['var(--yes)','var(--love)','var(--star)','var(--f-soft)','var(--m-soft)'];
 return`<div class="confetti" aria-hidden="true">${Array.from({length:18},(_,i)=>{const sh=i%3===0?'heart':'star',z=10+(i*7)%12;return`<span style="left:${(i*53)%100}%;animation-delay:${(i%6)*.12+.15}s;animation-duration:${2.2+(i%5)*.3}s;--r:${(i%2?1:-1)*(160+i*20)}deg">${ILL.shape(sh,z,C[i%C.length])}</span>`}).join('')}</div>`}
function pickFx(btn,after){if(RM()||!btn){after();return}const d=btn.closest('.duel');if(!d){after();return}
 d.classList.add('f-picking');btn.classList.add('f-won');d.querySelectorAll('.card').forEach(c=>{if(c!==btn)c.classList.add('f-lost')});
 const fx=document.createElement('div');fx.className='f-burst';fx.setAttribute('aria-hidden','true');
 fx.innerHTML=Array.from({length:7},(_,i)=>`<span style="--x:${(i-3)*26}px;--d:${i*.04}s">${ILL.shape('heart',14+(i%3)*4,i%2?'var(--yes)':'var(--love)')}</span>`).join('');btn.appendChild(fx);
 setTimeout(after,560)}
function vFin(){const s=ses(),f=s.fin;
 if(S.mode==='duo'&&s.lf)return vLive();return lfBanner()+vFin2()}
function vFin2(){const s=ses(),f=s.fin;
 if(!f.pool){const fp=finPool(),n=fp.list.length;
  const what=fp.kind==='duo'?(fp.m>1?`vos ${fp.m} prénoms communs`:fp.m===1?'votre prénom commun':'vos prénoms repêchés'):fp.kind==='hearts'?`tes ${pl(n,'coup de cœur','coups de cœur')}`:`tes ${pl(n,'oui','oui')} (tu as moins de deux coups de cœur)`;
  return`<h1 class="h1">La finale</h1><p style="color:var(--t2)">Les prénoms s'affrontent deux par deux. À chaque duel, garde celui que tu préfères. Petit Nom les range au fur et à mesure : à la fin, tu as un classement complet, du 1er au dernier.</p>
  <p class="note">Elle se joue avec ${what}.</p>${S.mode==='duo'?rescueUI():''}
  ${S.mode==='duo'&&peerOn()&&n>=2?`<button class="btn" data-a="lfstart" style="margin-top:16px">${ic('duo',20)} Finale à deux, en direct</button><p class="note">Chacun sur son téléphone, vous faites les mêmes duels en même temps. Un duel est gagné quand vous choisissez le même prénom. À la fin, vous avez un gagnant commun.</p><button class="btn alt" data-a="finstart" style="margin-top:8px">${ic('cup',20)} Chacun sa finale · ${pl(n,'prénom')}</button>`:`<button class="btn" data-a="finstart" ${n<2?'disabled':''} style="margin-top:16px">${ic('cup',20)} Lancer avec ${pl(n,'prénom')}</button>${S.mode==='duo'&&n>=2?`<p class="note">Quand ${esc(pname())} est relié sur son téléphone, vous pouvez aussi faire la finale ensemble, en direct.</p>`:''}`}${n<2?`<p class="note">${S.mode==='duo'?'Il faut au moins deux prénoms communs ou repêchés.':'Il faut au moins deux prénoms retenus.'}</p>`:''}`}
 const r=runFin();
 if(r.done)return finWin(r,s,false);
 return finDuel(r,s,false)}
function finWin(r,s,live){if(!r.champ)return`<h1 class="h1">La finale</h1><p class="note">Plus assez de prénoms dans cette finale.</p><button class="btn" data-a="${live?'lfquit':'finreset'}">Recommencer la finale</button>`;
  const x=BY[r.champ],rank=r.rank,chosen=s.chosen===x.n,N=rank.length;
  const SP=[[1,14,14],[90,8,18],[95,62,12],[-1,78,10]];const wk='W'+x.n+r.played.length,wnew=wk!==finKey;finKey=wk;
  return`<div class="winwrap${wnew?' f-win':''}">${wnew?confetti():''}${ILL.ribbon(S.mode==='duo'?'Votre prénom':'Ton prénom')}<div style="position:relative">${SP.map(([l,t,z])=>`<span class="sp" style="left:${l}%;top:${t}%">${ILL.shape('star',z,'var(--star)')}</span>`).join('')}<div class="card ${x.s}" style="padding:22px 16px 20px">${ILL.deco()}<div class="ctop"><span class="badge">${sexLabel(x)}</span><span style="display:flex;align-items:center;gap:8px">${esc(x.o||x.pop)}${sayBtn(x.n)}</span></div>
   <div class="nm" style="${nmStyle(x.n,84)}">${esc(x.n)}</div><div class="sens">${x.m?'« '+esc(x.m)+' »':esc(desc(x))}</div><div class="rule">${esc(withNom(x.n))}</div></div></div></div>
   <div class="two"><button class="btn alt" data-a="shareimg" data-n="${esc(x.n)}">${ic('share',18)} Créer l'affiche</button><button class="btn" data-a="choose" data-n="${esc(x.n)}">${chosen?'Choisi':'Choisir '+esc(x.n)}</button></div>
   <div class="gl">Classement</div><div class="grp">${rank.map((n,i)=>`<div class="li"><div class="in"><span class="rk">${i+1}</span>${av(BY[n])}<div class="tx"><div class="n">${esc(n)}</div><div class="d">${i===0?'<span class="lead">Gagnant</span> · ':''}${i<N-1?'Préféré à '+(N-1-i>1?(N-1-i)+' prénoms':rank[N-1]):'Dernier de ta sélection'}</div></div>${i?'':`<span class="star on" aria-hidden="true">${ILL.shape('star',22,'var(--star)')}</span>`}</div></div>`).join('')}</div>
   ${live?`<p class="note" style="text-align:center">Classement commun : chaque duel a été gagné quand vous étiez d'accord tous les deux.</p>`:''}${famUI(rank)}<div class="links">${live?`<button data-a="lfquit">Terminer la finale à deux</button><button data-a="lfstart">Rejouer à deux</button>`:`<button data-a="finundo" ${r.played.length?'':'disabled'}>Duel précédent</button><button data-a="finreset">Rejouer la finale</button>`}</div>`}
function finDuel(r,s,live){const i=r.played.length;const[a,b]=r.cur.map(n=>BY[n]);const dk=r.cur.join('|'),fresh=dk!==finKey,prev=finKey.split('|');finKey=dk;
 const ac=(x,k)=>!fresh?'':prev.includes(x.n)?' f-stay':' f-in'+k;const k0=dkey(r.cur[0],r.cur[1]);
 return`<h1 class="h1">La finale</h1><div class="segs">${Array.from({length:Math.min(r.total,24)},(_,k)=>`<i class="${k<=Math.round(i*Math.min(r.total,24)/r.total)?'on':''}"></i>`).join('')}</div>
 <div class="row" style="margin-bottom:12px"><span><b>Duel ${i+1}</b> · ${r.total-i>1?'encore '+(r.total-i-1)+' au plus':'dernier duel'}</span><span>${live?'À deux, en direct':'Touche ton préféré'}</span></div>${live?lfState(r,k0):''}
 <div class="duel${fresh?' f-new':''}">${[a,b].map((x,k)=>`<button class="card ${x.s}${ac(x,k)}${live&&r.me[k0]===x.n?' sel':''}" data-a="${live?'lpick':'pick'}" data-n="${esc(x.n)}" aria-pressed="${live?r.me[k0]===x.n:false}"><div class="ctop"><span class="badge">${sexLabel(x)}</span><span>${esc(x.o||x.pop)}</span></div><div class="nm" style="${nmStyle(x.n,52)}">${esc(x.n)}</div><div class="sens">${x.m?'« '+esc(x.m)+' »':esc(desc(x))}</div>${live?lfTag(x.n,k0,r):''}</button>${k===0?ILL.ou():''}`).join('')}</div>
 ${live?lfFoot(r):`<div class="links"><button data-a="finundo" ${i?'':'disabled'}>Duel précédent</button><button class="hot" data-a="veto">Écarter un prénom</button></div>`}`}

/* v4.2 B : finale à deux en direct. Chaque téléphone publie ses choix dans son document duo (champ lf) ;
   un duel est gagné quand les deux parents ont touché le même prénom. Même tri par insertion que la finale solo. */
const lfMine=()=>S.mode==='duo'?S.sess.duo.lf||null:null;
function lfPeer(){const L=Object.values(remote||{}).filter(r=>r.lf);return L.sort((a,b)=>b.lf.t-a.lf.t)[0]||null}
const peerOn=()=>dbState==='on'&&Object.keys(remote||{}).length>0;
function pushNow(){clearTimeout(saveT);pushDb()}
function lfStart(){const fp=finPool();if(fp.list.length<2){toast('Il faut au moins deux prénoms');return}S.sess.duo.lf={id:rid(6),t:Date.now(),pool:fp.list.slice(0,60),p:{}};S.tab='fin';finKey='';save();pushNow();closeSheet();render()}
function lfJoin(){const r=lfPeer();if(!r)return;S.sess.duo.lf={id:r.lf.id,t:r.lf.t,pool:r.lf.pool.slice(),p:{}};S.lfSeen=r.lf.id;S.tab='fin';finKey='';save();pushNow();closeSheet();render()}
function lfQuit(){S.sess.duo.lf=null;save();pushNow();render()}
function lfRun(){const me=lfMine(),r=lfPeer(),pr=r&&r.lf.id===me.id?r:null,pe=pr?pr.lf.p:{},dec={};
 for(const k in me.p)if(pe[k]&&pe[k]===me.p[k])dec[k]=me.p[k];
 const out=runFin({pool:me.pool,dec,veto:[]},true);out.me=me.p;out.pe=pe;out.peer=pr;return out}
function lfBanner(){if(S.mode!=='duo')return'';const r=lfPeer(),me=lfMine();if(!r||(me&&me.id===r.lf.id))return'';
 return`<div class="info lfb"><i class="ok"></i><div><b>${esc(nmOf(r.name))} lance la finale à deux</b>Faites les duels ensemble, chacun sur son téléphone.</div><button class="btn" data-a="lfjoin">Rejoindre</button></div>`}
function lfTag(n,k,r){const m=r.me[k],o=r.pe[k],P=esc(pname());if(!m||!o||m===o)return m===n?'<span class="pk">Ton choix</span>':'';
 return(m===n?'<span class="pk">Ton choix</span>':'')+(o===n?`<span class="pk o">Choix de ${P}</span>`:'')}
function lfState(r,k){const m=r.me[k],o=r.pe[k],P=esc(pname());
 if(!r.peer)return`<div class="info"><i></i><div><b>${P} n'a pas encore rejoint</b>Sur son téléphone, dans l'onglet Finale, il suffit de toucher « Rejoindre ». Tu peux déjà choisir.</div></div>`;
 if(!m)return o?`<div class="info"><i class="ok"></i><div><b>${P} a choisi</b>À toi : touche ton préféré.</div></div>`:`<div class="info"><i class="ok"></i><div><b>Vous êtes ensemble</b>Touchez chacun votre préféré. Le duel est gagné quand vous êtes d'accord.</div></div>`;
 if(!o)return`<div class="info"><i></i><div><b>En attente de ${P}…</b>Tu peux encore changer d'avis en touchant l'autre prénom.</div></div>`;
 return`<div class="info warn"><i></i><div><b>Vous n'êtes pas d'accord</b>Tu préfères ${esc(m)}, ${P} préfère ${esc(o)}. Parlez-en, puis l'un de vous change son choix.</div></div><button class="btn alt lfa" data-a="lfagree" data-n="${esc(o)}">Je choisis ${esc(o)}, comme ${P}</button>`}
function lfFoot(r){return`<div class="links"><button data-a="lfquit">Quitter la finale à deux</button><span></span></div>`}
function vLive(){const s=ses(),r=lfRun();return r.done?finWin(r,s,true):`<h1 class="h1">La finale à deux</h1>`+finDuel(r,s,true).replace(/^<h1 class="h1">La finale<\/h1>/,'')}

/* ---------- à deux ---------- */
function vDuo(){if(S.mode!=='duo')return`<h1 class="h1">À deux</h1><p style="color:var(--t2)">Chaque parent vote de son côté, sur son téléphone ou à tour de rôle sur celui-ci. Petit Nom ne montre que vos oui communs.</p><p class="note">Le mode à deux a sa propre session : tes votes solo restent à part.</p><button class="btn" data-a="duoon" style="margin-top:12px">Passer en mode à deux</button>`;
 const code=S.joined||S.code,others=Object.values(remote),s=ses();
 const st=dbState==='wait'?`<div class="info"><i></i><div><b>Connexion à la synchro…</b>Vous pouvez déjà voter à tour de rôle ici.</div></div>`:dbState==='off'?`<div class="info"><i></i><div><b>Synchro indisponible ici</b>Votez à tour de rôle sur ce téléphone.</div></div>`:others.length?`<div class="info"><i class="ok"></i><div><b>${esc(others.map(o=>o.name).join(', '))} ${others.length>1?'ont':'a'} rejoint</b>${pl(partnerSets().y.size,'oui reçu','oui reçus')} · ${pl(counts().m,'prénom','prénoms')} en commun</div></div>`:`<div class="info"><i></i><div><b>En attente de l'autre téléphone</b>${HOSTED?'Envoie le lien à l\'autre parent. Il suffit de l\'ouvrir sur son téléphone, sans compte à créer.':'Sur son téléphone, l\'autre parent ouvre ce même lien Petit Nom, connecté à son propre compte Claude, puis saisit le code.'} Vous pouvez aussi voter à tour de rôle ici.</div></div>`;
 const er=duoErr?`<div class="info"><i></i><div><b>Tes votes ne partent pas</b>${HOSTED?'Vérifie la connexion internet de ce téléphone. Tes oui partiront dès qu\'elle revient.':'Ce téléphone n\'a pas le droit d\'envoyer ses oui. La personne qui a créé Petit Nom doit te le partager depuis son menu Partager.'}</div></div>`:'';
 return`<h1 class="h1">À deux</h1>${ILL.duo(meName(),pname())}<p style="color:var(--t2);margin-top:0;text-align:center">${others.length?'Vous êtes reliés. Chacun vote de son côté, vos oui communs apparaissent tout seuls dans Liste, onglet Matchs.':'Envoie le lien à l\'autre parent. Dès qu\'il est ouvert sur l\'autre téléphone, vos oui communs apparaissent dans Liste, onglet Matchs.'}</p>
 <div class="lbl" style="text-align:center">${S.joined?'Code reçu':'Ton code'}</div>${codeBoxes(code)}
 <div style="display:flex;gap:10px"><button class="btn" data-a="sharecode" style="flex:1">${ic('share',18)} Envoyer le lien</button><button class="btn alt" data-a="qr" style="width:56px;flex:none" aria-label="Afficher le QR code">${ic('qr',22)}</button></div>${sendRow(code)}
 ${st}${er}
 ${others.length&&s.who==='A'?'':`<div class="gl">Qui vote sur ce téléphone ?</div>${seg('who',[['A',esc(meName())],['B',esc(pname())]],s.who)}`}
 <div class="grp"><div class="fld"><button class="go" data-a="join"><span>J'ai reçu un code</span>${ic('chev',18)}</button></div>
 <div class="fld"><label for="moi">Ton prénom</label><input id="moi" value="${esc(S.moi)}" placeholder="Toi" maxlength="30"></div>
 <div class="fld"><label for="partner">Prénom de ton partenaire</label><input id="partner" value="${esc(S.partner)}" placeholder="Partenaire" maxlength="30"></div></div>
 ${notifUI()}<div class="gl">Résultat</div><div class="grp"><div class="fld"><button class="go" data-tab="list" data-lt="m"><span>${pl(counts().m,'prénom')} en commun</span>${ic('chev',18)}</button></div>
 <div class="fld"><button class="go" data-a="duooff"><span>Revenir au mode solo</span>${ic('chev',18)}</button></div></div>
 ${HOSTED?'':'<p class="note">Pour voter sur deux téléphones, la personne qui a créé Petit Nom le partage avec l\'autre parent depuis le menu Partager, avec le droit d\'utiliser l\'app (pas besoin du droit de modifier). Chacun l\'ouvre avec son propre compte Claude.</p>'}`}
function tabs(){const c=counts(),t=S.tab;const T=[['swipe','Swiper','swipe'],['list','Liste','list'],['fin','Finale','cup'],['duo','À deux','duo']];
 $('#tb').style.display=S.started?'':'none';
 $('#tb').innerHTML=T.map(([k,l,i])=>`<button data-tab="${k}" ${t===k?'aria-current="page"':''}>${ic(i)}${k==='list'&&c.yes?`<span class="pill">${c.yes}</span>`:''}${l}</button>`).join('')+`<button data-a="menu">${ic('menu')}Menu</button>`}
let lastTab=null;
function patBg(k){document.body.classList.toggle('pat-line',k==='line');document.body.classList.toggle('pat-soft',k==='soft')}
function render(){document.documentElement.className=S.theme==='auto'?'':S.theme;
 if(UI.stage){renderStage();return}
 document.body.classList.remove('staged');header();tabs();
 const m=$('#mn'),ae=document.activeElement,fk=keepF||(ae&&ae!==m&&m.contains(ae)&&ae.dataset?(ae.dataset.vote?`[data-vote="${ae.dataset.vote}"]`:ae.dataset.a?`[data-a="${ae.dataset.a}"]`:null):null);keepF=null;
 m.innerHTML=!S.started?vHome():S.tab==='swipe'?vSwipe():S.tab==='list'?vList():S.tab==='fin'?vFin():vDuo();
 if(lastTab!==S.tab+S.started){m.scrollTop=0;lastTab=S.tab+S.started}
 const dk=S.started&&S.tab==='swipe'?deck():[];$('#live').textContent=dk[0]?`${dk[0].n}, ${dk[0].m||peakLabel(dk[0])}`:'';
 const mm=$('#mn');patBg(!S.started?'':mm.querySelector('.winwrap,.sum')?'soft':S.tab==='swipe'?'line':'');
 bindDrag();fitDeck();if(fk){const t=m.querySelector(fk);if(t&&!t.disabled)try{t.focus({preventScroll:true})}catch(e){}}}
/* les boutons de vote doivent rester visibles sans défiler : on allège la carte par paliers */
function fitDeck(){const m=$('#mn'),key=innerWidth+'x'+innerHeight+(S&&S.nom?'n':'');if(fitDeck.key!==key){fitDeck.key=key;fitDeck.lvl=0}
 m.classList.remove('fit1','fit2','fit3');{const c=m.querySelector('#top .card'),a=m.querySelector('.acts');if(c){c.style.minHeight='';c.classList.remove('grown')}if(a)a.style.marginTop=''}if(!S.started||S.tab!=='swipe')return;
 const L=['fit1','fit2','fit3'];for(let i=0;i<fitDeck.lvl;i++)m.classList.add(L[i]);
 const over=()=>{const a=m.querySelector('.acts');if(!a)return false;return a.getBoundingClientRect().bottom>m.getBoundingClientRect().bottom-6};
 while(fitDeck.lvl<3&&over()){m.classList.add(L[fitDeck.lvl]);fitDeck.lvl++}
 fillDeck(m)}
function fillDeck(m){const c=m.querySelector('#top .card'),a=m.querySelector('.acts');if(!c||!a)return;c.style.minHeight='';a.style.marginTop='';
 const free=m.getBoundingClientRect().bottom-8-a.getBoundingClientRect().bottom;if(free<12)return;
 const gc=Math.min(free*.75,170),ga=Math.min(free-gc,48);c.style.minHeight=(c.offsetHeight+gc)+'px';a.style.marginTop=(parseFloat(getComputedStyle(a).marginTop)+ga)+'px';c.classList.add('grown')}
addEventListener('resize',()=>{clearTimeout(fitDeck.t);fitDeck.t=setTimeout(()=>{if(S&&!UI.stage)fitDeck()},120)});
try{document.fonts.ready.then(()=>{if(S&&!UI.stage)fitDeck()})}catch(e){}

/* ---------- actions ---------- */
let lock=false;
function record(n,t,k){const s=ses(),v=cur(),prev=v.votes[n];v.votes[n]=t;const h={n,prev,k};if(k==='swipe')h.r=s.round.n;if(k==='tri'){h.pi=s.tri.i;s.tri.i=s.tri.q.indexOf(n)+1}v.hist.push(h);if(v.hist.length>300)v.hist.shift();
 if(k==='swipe')s.round.cnt++;
 if(S.mode==='duo'&&t!=='n'&&prev!=='y'&&prev!=='h'){const other=s.who==='A'?partnerSets().y:new Set(yesOf(s.V.A));if(other.has(n)){if(s.who==='A'&&lastM)lastM.add(n);setTimeout(()=>toast('C\'est un match : '+n),360)}}}
function undo(){if(lock)return;const s=ses(),v=cur(),h=v.hist.pop();if(!h)return;
 if(h.prev)v.votes[h.n]=h.prev;else delete v.votes[h.n];if(h.nv)nvDel(h.n);
 if(h.k==='swipe'&&s.round.n===h.r)s.round.cnt=Math.max(0,s.round.cnt-1);
 if(h.k==='tri'&&s.tri)s.tri.i=h.pi||0;
 toast('Annulé : '+h.n);save();render()}
let enterNext=false;
function vote(t){const dk=deck();if(lock||!dk.length)return;const s=ses();if(!s.tri&&s.round.cnt>=s.round.size)return;lock=true;
 {const f=document.activeElement;keepF=f&&f.dataset&&f.dataset.vote?`[data-vote="${f.dataset.vote}"]`:null} document.querySelectorAll('[data-vote],[data-a=undo]').forEach(b=>b.disabled=true);
 try{navigator.vibrate&&navigator.vibrate(10)}catch(e){}
 const n=dk[0].n,el=$('#top');enterNext=true;if(el){el.style.transform='';{const g=document.querySelector('.deck .ghost');if(g){g.style.transition='';g.style.transform='none';g.style.opacity='1'}}el.classList.add(t==='x'?'go-d':t==='n'?'go-l':t==='h'?'go-u':'go-r')}
 setTimeout(()=>{const tt=t==='x'?'n':t;if(s.tri)record(n,tt==='y'?(cur().votes[n]==='h'?'h':'y'):tt,'tri');else if(!cur().votes[n])record(n,tt,'swipe');
  if(t==='x'){nvAdd(n);const h=cur().hist[cur().hist.length-1];if(h&&h.n===n)h.nv=1;toastAct('Plus jamais proposé : '+n,'Annuler',()=>undo())}save();lock=false;render()},matchMedia('(prefers-reduced-motion:reduce)').matches?0:320)}
function setVote(n,t){const v=cur();if(t!=='n'&&NV().includes(n)){nvDel(n);if(v.votes[n]===t){save();render();return}}if(v.votes[n]===t)return;record(n,t,'edit');save();render()}
function setNever(n,on){if(on){nvAdd(n);const v=cur();if(v.votes[n]!=='n')record(n,'n','edit')}else nvDel(n);save();render()}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.remove('act');e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2000)}
/* Message avec un bouton (ex. Annuler), affiché un peu plus longtemps */
function toastAct(t,label,fn){const e=$('#toast');e.innerHTML=`<span>${esc(t)}</span><button type="button">${esc(label)}</button>`;e.classList.add('on','act');
 e.querySelector('button').onclick=()=>{e.classList.remove('on','act');clearTimeout(e._t);fn()};clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on','act'),4500)}
async function copy(t,msg){try{await navigator.clipboard.writeText(t);toast(msg)}catch(e){toast('Copie impossible : '+t)}}
async function shareText(t,msg){try{if(navigator.share){await navigator.share({text:t});return}}catch(e){if(e&&e.name==='AbortError')return}copy(t,msg)}

/* feuilles */
let opener=null;
function sheet(html,mount){const c=$('#shc');if(!$('#sh').classList.contains('open'))opener=document.activeElement;c.onclick=null;c.innerHTML=html;const s=$('#sh');s.classList.add('open');s.setAttribute('aria-hidden','false');$('.pane').style.transform='';$('.pane').scrollTop=0;mount&&mount(c);setTimeout(()=>$('.x').focus(),50)}
function closeSheet(){const s=$('#sh');if(!s.classList.contains('open'))return;s.classList.remove('open');s.setAttribute('aria-hidden','true');
 const o=opener;opener=null;if(o&&document.contains(o))o.focus();else{const k=o&&o.dataset&&o.dataset.a;const t=k&&document.querySelector(`[data-a="${k}"]`);t&&t.focus()}}
$('.scrim').onclick=closeSheet;$('.x').onclick=closeSheet;
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet();
 if($('#sh').classList.contains('open')||!S||UI.stage||!S.started||S.tab!=='swipe'||/INPUT/.test(document.activeElement.tagName))return;
 if(e.key==='ArrowLeft')vote('n');if(e.key==='ArrowRight')vote('y');if(e.key==='ArrowUp')vote('h');if(e.key==='ArrowDown')vote('x');if(e.key==='Backspace')undo()});
{let y0=null;const g=$('.grip'),p=$('.pane');g.addEventListener('pointerdown',e=>{y0=e.clientY;g.setPointerCapture(e.pointerId);p.style.transition='none'});
 g.addEventListener('pointermove',e=>{if(y0!==null)p.style.transform=`translateY(${Math.max(0,e.clientY-y0)}px)`});
 const up=e=>{if(y0===null)return;p.style.transition='';const d=e.clientY-y0;y0=null;if(d>80)closeSheet();else p.style.transform=''};g.addEventListener('pointerup',up);g.addEventListener('pointercancel',up)}
function harmony(x){if(!S.nom)return'';const nom=S.nom.trim(),out=[];const V=/[aeiouyàâäéèêëîïôöùûü]$/i,V0=/^[aeiouyàâäéèêëîïôöùûüh]/i;
 out.push(`<span>Initiales : <b>${esc(x.n[0].toUpperCase())}. ${esc(nom[0].toUpperCase())}.</b></span>`);
 if(V.test(x.n)&&V0.test(nom))out.push(`<span>Le prénom finit et le nom commence par une voyelle : dis-le à voix haute pour vérifier que ça ne se mélange pas.</span>`);
 if(norm(x.n[0])===norm(nom[0]))out.push(`<span>Même initiale que le nom : effet d'allitération (${esc(x.n[0].toUpperCase())}. ${esc(nom[0].toUpperCase())}.).</span>`);
 const syl=x.y+Math.max(1,Math.round(nom.length/3));if(x.y===1&&nom.length<=5)out.push(`<span>Prénom et nom très courts : un rythme sec, à aimer ou non.</span>`);
 if(norm(x.n).slice(-2)===norm(nom).slice(-2))out.push(`<span>Le prénom et le nom riment.</span>`);
 if(out.length===1)out.push(`<span>Pas de piège repéré à l'oral. Environ ${syl} syllabes en tout.</span>`);
 return`<div class="gl">Avec ton nom : ${esc(withNom(x.n))}</div><div class="harm">${out.join('')}</div>`}
let sq='';
let sqx='all';/* v2.9 : recherche filtrable (fille / garçon) */
function srRes(){const k=norm(sq.trim()),v=cur().votes;if(!k)return`<p class="note">Tape un prénom, avec ou sans accents : « eloise » trouve Éloïse.</p>`;
 const r=D.filter(x=>(sqx==='all'||x.s===sqx||x.x)&&(x.k.includes(k)||x.v.some(w=>norm(w).includes(k))));
 const sc=x=>x.k===k?0:x.k.startsWith(k)?1:x.k.includes(k)?2:3;r.sort((a,b)=>sc(a)-sc(b)||b.c25-a.c25||(a.rk||1e6)-(b.rk||1e6));
 if(!r.length)return`<p class="note">Aucun prénom trouvé pour « ${esc(sq.trim())} » parmi les ${fmt(D.length)}.</p>${addOffer(sq)}`;
 return`<div class="gl">${pl(r.length,'résultat')}${r.length>60?' · les 60 premiers':''}</div><div class="grp">${r.slice(0,60).map(x=>{const st=v[x.n],al=x.k.includes(k)?'':(x.v.find(w=>norm(w).includes(k))||'');
  return`<div class="li sr-li"><div class="in">${av(x)}<button class="tx" data-f="${esc(x.n)}"><div class="n">${esc(x.n)}</div><div class="d">${al?'Aussi écrit '+esc(al)+' · ':''}${esc(desc(x))}</div></button>
  <button class="svb y ${st==='y'||st==='h'?'on':''}" data-sv="y" data-n="${esc(x.n)}" aria-pressed="${st==='y'||st==='h'}" aria-label="Oui pour ${esc(x.n)}">${ic('yes',20,2.6)}</button><button class="svb h ${st==='h'?'on':''}" data-sv="h" data-n="${esc(x.n)}" aria-pressed="${st==='h'}" aria-label="Coup de cœur pour ${esc(x.n)}">${st==='h'?icf('heart',20):ic('heart',20)}</button></div></div>`}).join('')}</div>${addOffer(sq)}`}
function searchSheet(){sheet(`<h2 class="h1" style="margin-top:4px">Chercher un prénom</h2><label class="search">${ic('search',18)}<span class="sr">Chercher un prénom</span><input id="sq" type="search" placeholder="Parmi ${fmt(D.length)} prénoms" value="${esc(sq)}" autocomplete="off" autocapitalize="words" enterkeyhint="search"></label><div class="chips sqx">${[['all','Tous'],['f','Filles'],['m','Garçons']].map(([k,l])=>`<button data-sx="${k}" aria-pressed="${sqx===k}">${l}</button>`).join('')}</div><div id="srr">${srRes()}</div>`,el=>{
 const i=el.querySelector('#sq'),out=el.querySelector('#srr');i.oninput=()=>{sq=i.value;out.innerHTML=srRes()};setTimeout(()=>i.focus(),80);
 el.onclick=e=>{const ad=e.target.closest('[data-addn]');if(ad){addSheet(ad.dataset.addn);return}const sx=e.target.closest('[data-sx]');if(sx){sqx=sx.dataset.sx;el.querySelectorAll('[data-sx]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sx===sqx));out.innerHTML=srRes();return}const f=e.target.closest('[data-f]');if(f){fiche(f.dataset.f);return}const b=e.target.closest('[data-sv]');if(!b)return;const n=b.dataset.n,t=b.dataset.sv,cv=cur().votes[n];
  setVote(n,t==='h'&&cv==='h'?'y':t==='y'&&(cv==='y'||cv==='h')?'n':t);toast(t==='h'&&cv!=='h'?n+' : coup de cœur':t==='y'&&cv!=='y'&&cv!=='h'?n+' ajouté à ta liste':n+' retiré');out.innerHTML=srRes()}})}
function fiche(n){const x=BY[n];if(!x)return;const v=cur().votes[n];const sib=x.o?D.filter(y=>y.o===x.o&&(y.s===x.s||y.x)&&y!==x&&y.m).slice(0,6).map(y=>y.n):[];
 sheet(`<h2 class="h1" style="margin-top:4px">${esc(x.n)}${x.x?'<span class="tag">mixte</span>':''}</h2><p style="font:italic 19px/1.3 var(--serif);margin:-6px 0 12px">${x.m?'« '+esc(x.m)+' »':x.cu?'Ajouté par '+esc(cuBy(x)):'Sens non renseigné pour ce prénom.'}</p>
 <div class="says"><button class="btn alt" data-say="${esc(x.n)}">${ic('sound',20)} Écouter</button>${S.nom?`<button class="btn alt" data-say="${esc(withNom(x.n))}">${ic('sound',20)} Avec ${esc(S.nom)}</button>`:''}</div>
 ${x.cu?`<div class="info"><i></i><div><b>Prénom ajouté par ${esc(cuBy(x))}</b>Il n'est pas dans les 15 000 prénoms du fichier INSEE de Petit Nom : pas de chiffres, de sens ni de fête pour lui.</div></div>
 <div class="grp"><div class="fld"><span>Sexe</span><b>${x.x?'Mixte':x.s==='f'?'Fille':'Garçon'}</b></div><div class="fld"><span>Rythme</span><b>${pl(x.y,'syllabe')} (estimé) · ${[...x.n].length} lettres</b></div></div>`:`<div class="gl">Naissances en France</div>
 <div class="kpi"><div>${x.c25?`<b>${fmt(x.c25)}</b><small>${x.c25>1?'bébés':'bébé'} en 2025${x.r25?' · '+ord(x.r25)+' '+(x.s==='f'?'féminin':'masculin'):''}</small>`:`<small style="font-size:16px;font-weight:700">Aucune naissance recensée en 2025</small>`}</div>${x.t5!==null?tChip(x):''}</div>
 <div class="bars" id="chart"><div class="skel"></div></div>
 <div class="grp" id="facts"></div>
 <div class="grp"><div class="fld"><span>Fête</span><b>${feLabel(x,1)}</b></div><div class="fld"><span>Sexe</span><b>${x.x?'Mixte, surtout '+(x.s==='f'?'fille':'garçon'):x.s==='f'?'Fille':'Garçon'}</b></div><div class="fld"><span>Origine</span><b>${esc(x.o||'Non renseignée')}</b></div><div class="fld"><span>Rythme</span><b>${pl(x.y,'syllabe')} · ${x.n.length} lettres</b></div><div class="fld"><span>En France</span><b>${esc(x.pop)}</b></div></div>
 ${x.v.length?`<div class="gl">Autres orthographes</div><p style="margin:0 4px">${x.v.slice(0,6).map(esc).join(' · ')}</p>`:''}
 ${proches(x).length?`<div class="gl">Proches</div><p style="margin:0 4px">${proches(x).map(esc).join(' · ')}</p>`:''}
 ${sib.length?`<div class="gl">Même origine</div><p style="margin:0 4px">${sib.map(esc).join(' · ')}</p>`:''}`}
 ${harmony(x)}
 <div class="gl">Ta réponse${S.mode==='duo'?' ('+esc(whoName(ses().who))+')':''}</div>${seg('fv',[['x','Jamais'],['n','Non'],['y','Oui'],['h','Cœur']],nvSet().has(n)?'x':v||'')}${nvSet().has(n)&&!NV().includes(n)?`<p class="note">${esc(pname())} a mis « Jamais » sur ce prénom.</p>`:''}
 <div class="gl">Ma note</div><div class="notebox"><textarea id="fnote" maxlength="400" rows="3" placeholder="Un souvenir, une idée de second prénom…" aria-label="Ma note sur ${esc(n)}">${esc(noteOf(n))}</textarea><p class="note">${ic('lock',14)}<span>Visible seulement par toi. Elle reste sur ce téléphone et n'est jamais envoyée${S.mode==='duo'?', même à '+esc(pname()):''}.</span></p></div>
 ${x.cu==='me'?`<button class="more" data-cu="del" style="color:var(--t2)">Retirer ce prénom ajouté</button>`:''}
 ${x.cu?'':`<p class="note"><b>Officiel</b> : naissances et rangs du fichier des prénoms de l'INSEE (édition 2026, naissances de 1900 à 2025, nombres arrondis par l'INSEE). <b>Estimé</b> : sens, origine et syllabes, d'après les étymologies usuelles.</p>`}`,el=>{const c=el.querySelector('#chart'),f=el.querySelector('#facts');
  const ta=el.querySelector('#fnote');if(ta){ta.oninput=()=>{setNote(n,ta.value);save()};ta.onblur=()=>render()}
  if(c)loadYears().then(Y=>{const d=Y[x.i];if(!d||!c.isConnected)return;drawBars(c,d.slice(4),x);
   const [tot,pc,fy,gp]=d;f.innerHTML=`<div class="fld"><span>Nés depuis 1900</span><b>${fmt(tot)}</b></div>${x.py?`<div class="fld"><span>Année record</span><b>${x.py} · ${bb(pc)}</b></div>`:''}${fy>1900?`<div class="fld"><span>Premières naissances</span><b>${fy}</b></div>`:''}${x.x?`<div class="fld"><span>Répartition</span><b>${gp} % filles · ${100-gp} % garçons</b></div>`:''}`}).catch(()=>{c.innerHTML='<p class="note">Courbe indisponible hors connexion.</p>'});
  el.onclick=e=>{if(e.target.closest('[data-cu=del]')){delCustom(n);closeSheet();render();toast(n+' retiré de tes prénoms');return}const b=e.target.closest('[data-seg=fv]');if(!b)return;if(b.dataset.v==='x')setNever(n,true);else setVote(n,b.dataset.v);fiche(n)}})}
/* v4.2 A : ajouter un prénom absent de la liste */
function addOffer(t){const c=cleanName(t);return c&&!findName(c)?`<button class="btn alt addn" data-addn="${esc(c)}">${ic('plus',18)} Ajouter « ${esc(c)} » à mes prénoms</button>`:''}
function addSheet(pre){let sx='f';
 const chk=t=>{const c=cleanName(t);if(!t.trim())return'';if(!c)return'<p class="note">Seulement des lettres (accents compris), un tiret, une apostrophe ou un espace, de 2 à 30 caractères.</p>';const f=findName(c);return f?`<p class="note">${esc(f.n)} est déjà dans Petit Nom. <button class="lnk" data-f="${esc(f.n)}">Voir sa fiche</button></p>`:''};
 sheet(`<h2 class="h1" style="margin-top:4px">Ajouter un prénom</h2><p style="color:var(--t2)">Un prénom qui n'est pas dans la liste ? Ajoute-le : il entre dans ta liste${S.mode==='duo'?`, et ${esc(pname())} le verra sur sa prochaine carte`:''}.</p>
 <div class="grp"><div class="fld"><label for="an">Prénom</label><input id="an" value="${esc(pre||'')}" maxlength="30" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="Ex. Maëlya"></div></div><div id="aex"></div>
 <div class="gl">C'est un prénom de</div>${seg('asx',[['f','Fille'],['m','Garçon'],['x','Mixte']],sx)}
 <div class="two" style="margin-top:16px"><button class="btn alt" data-ad="h">${ic('heart',18)} En coup de cœur</button><button class="btn" data-ad="y">${ic('yes',18,2.6)} Ajouter en oui</button></div>`,el=>{
  const i=el.querySelector('#an'),ex=el.querySelector('#aex');const up=()=>{ex.innerHTML=chk(i.value);const c=cleanName(i.value),ok=!!c&&!findName(c);el.querySelectorAll('[data-ad]').forEach(b=>b.disabled=!ok)};i.oninput=up;up();setTimeout(()=>i.focus(),80);
  el.onclick=e=>{const g=e.target.closest('[data-seg=asx]');if(g){sx=g.dataset.v;el.querySelectorAll('[data-seg=asx]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===sx));return}
   const f=e.target.closest('[data-f]');if(f){fiche(f.dataset.f);return}const b=e.target.closest('[data-ad]');if(!b||b.disabled)return;
   const x=addCustom(cleanName(i.value),sx,b.dataset.ad);if(!x)return;closeSheet();render();toast(x.n+(b.dataset.ad==='h'?' ajouté en coup de cœur':' ajouté à tes oui'))}})}
function filters(){const s=ses(),f=s.filt;
 const cnt=()=>{const p=pool(),v=cur().votes;return[p.length,p.filter(x=>!v[x.n]).length]};
 const chips=(id,arr,val,lab)=>`<div class="chips">${arr.map(v=>`<button data-seg="${id}" data-v="${esc(v)}" aria-pressed="${val===v}">${lab?lab(v):esc(v)}</button>`).join('')}</div>`;
 const body=()=>{const[a,b]=cnt();return`<h2 class="h1" style="margin-top:4px">Filtres</h2>
 <div class="lbl">Sexe</div>${seg('sx',[['f','Fille'],['m','Garçon'],['all','Les deux']],f.sx)}
 <div class="lbl" style="display:flex;justify-content:space-between;align-items:center">Style<button class="any" data-seg="sty" data-v="all" aria-pressed="${f.sty==='all'}">Peu importe</button></div>${styBlock('data-seg',f)}

 <div class="lbl">Longueur</div>${seg('len',[['all','Toutes'],['c','≤ 4'],['m','5–6'],['l','7 +']],f.len)}
 <div class="lbl">Ordre des cartes</div>${seg('order',[['mix','Tes goûts'],['pop','Populaires'],['rand','Au hasard']],s.order)}<p class="note">${(()=>{const t=tasteInfo(cur());return s.order!=='mix'?'Les cartes ne tiennent pas compte de tes réponses.':t.on?'Les prénoms proches de tes oui et de tes coups de cœur (origine, style, époque, longueur) passent en premier.':`Après ${12} réponses dont 3 oui, Petit Nom met en avant les prénoms proches de tes goûts (encore ${Math.max(12-t.n,3-t.pos,0)}).`})()}</p>
 <div class="lbl">Taille des manches</div>${seg('size',[['20','20'],['50','50'],['100','100']],String(s.round.size))}
 <div class="lbl">Affiner par origine</div><p class="note" style="margin-top:0">Toutes les origines sont belles. Ce réglage sert seulement à accorder le prénom avec votre nom de famille, votre langue ou vos goûts.</p>${orGroups(f)}
 <div class="lbl">Origine (prénoms avec sens)</div>${chips('or',['all',...ORIG],f.or,v=>v==='all'?'Toutes':esc(v))}
 <div class="lbl">Initiale</div><div class="chips az"><button data-seg="ini" data-v="" aria-pressed="${!f.ini}" style="width:auto;padding:0 12px">Toutes</button>${INI.map(l=>`<button data-seg="ini" data-v="${l}" aria-pressed="${f.ini===l}">${l}</button>`).join('')}</div>
 ${swComp('data-seg',f)}
 <button class="btn" data-a="close">Voir ${fmt(a)} prénoms · ${fmt(b)} à découvrir</button>`};
 sheet(body(),el=>el.onclick=e=>{const b=e.target.closest('[data-seg]');if(b){const k=b.dataset.seg,v=b.dataset.v;
  if(k==='order')s.order=v;else if(k==='size'){s.round.size=+v}else if(k==='styT')togSty(f,v);else if(k==='sub')togSub(f,v);else if(k==='ogOpen'){UI.og=UI.og===+v?null:+v}else if(k==='norG'){const a=(ogList()[+v]||['',[]])[1],L=norL(f),all=a.every(o=>L.includes(o));f.nor=(all?L.filter(o=>!a.includes(o)):[...new Set(L.concat(a))]).join(',')}else if(k==='norT'){const L=norL(f),i=L.indexOf(v);if(!v)f.nor='';else{if(i>=0)L.splice(i,1);else L.push(v);f.nor=L.join(',')}}else if(k==='sty'&&v==='all'){f.sty='all';f.sub=''}else f[k]=v;poolCache.key='';
  save();const y=$('.pane').scrollTop;el.innerHTML=body();$('.pane').scrollTop=y;render()}if(e.target.closest('[data-a=close]'))closeSheet()})}
function menu(){const it=(k,i,l)=>`<div class="fld"><button class="go" data-m="${k}"><span style="display:flex;align-items:center;gap:12px">${ic(i,22)}${l}</span>${ic('chev',18)}</button></div>`;
 sheet(`<h2 class="h1" style="margin-top:4px">Menu</h2><div class="grp">${it('theme',isDark()?'sun':'moon',isDark()?'Passer en mode jour':'Passer en mode nuit')}${it('filters','filter','Filtres')}${it('settings','gear','Réglages')}</div>
 <div class="gl">Partie</div><div class="grp">${it('setup','redo','Régler une nouvelle partie')}${it('home','home',"Revenir à l'accueil")}</div>`,el=>{el.onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;const m=b.dataset.m;
  if(m==='theme'){S.theme=isDark()?'light':'dark';save();render();menu();return}
  if(m==='filters'){filters();return}if(m==='settings'){settings();return}
  closeSheet();UI.stage=m==='setup'?'setup1':'splash';render()}})}
function settings(){const body=()=>`<h2 class="h1" style="margin-top:4px">Réglages</h2>
 <div class="lbl">Apparence</div>${seg('th',[['auto','Auto'],['light','Clair'],['dark','Sombre']],S.theme)}
 <div class="lbl">Mode</div>${seg('mode',[['solo','Solo'],['duo','À deux']],S.mode)}
 <div class="grp"><div class="fld"><label for="nom">Nom de famille</label><input id="nom" value="${esc(S.nom)}" placeholder="Ex. Martin" maxlength="40"></div></div>
 <div class="grp"><div class="fld"><button class="go" data-a="resetup"><span>Régler la partie</span>${ic("chev",18)}</button></div></div>
 <div class="gl">Données</div><div class="grp"><div class="fld"><button class="go" data-a="reset" style="color:var(--red)"><span>Réinitialiser mes données</span></button></div></div>
 <div class="gl">À propos</div><div class="about"><p><b>Prénoms</b> · ${fmt(D.length)} prénoms classés d'après le fichier officiel des prénoms de l'INSEE (naissances de 1900 à 2025).</p><p><b>Sens et origine</b> · connus pour ${fmt(D.filter(x=>x.m).length)} prénoms, d'après les étymologies usuelles. C'est indicatif : « discuté » ou « incertain » signale les sens sur lesquels les sources ne s'accordent pas.</p><p><b>Fêtes</b> · ${fmt(D.filter(x=>x.fe).length)} prénoms, d'après le calendrier traditionnel français, les données Éphéméride et Nominis (licence MIT) ; les variantes prennent la fête de leur prénom d'origine. Quand un prénom n'a pas de saint en France mais figure, sous la même forme, dans un calendrier d'un autre pays européen (données Éphéméride et namedays, licence MIT), la fiche l'indique.</p><p><b>Confidentialité</b> · sans compte à créer. Tes votes sont gardés sur ce téléphone${dbState==='on'?(HOSTED?' et sauvegardés en ligne, de façon anonyme':' et dans ton espace Claude'):''}. À deux, seuls ton prénom, tes oui et tes coups de cœur sont envoyés à l'autre parent.</p><p><b>Version</b> · 2.9</p></div>`;
 const bindNom=el=>{const i=el.querySelector('#nom');if(i)i.oninput=()=>{S.nom=i.value.trim();save();render()}};
 sheet(body(),el=>{el.onclick=e=>{const b=e.target.closest('[data-seg]');if(b){if(b.dataset.seg==='th')S.theme=b.dataset.v;else{S.mode=b.dataset.v;poolCache.key='';startSync()}save();render();el.innerHTML=body();bindNom(el)}
  if(e.target.closest('[data-a=resetup]')){closeSheet();UI.stage='setup1';render();return}
  if(e.target.closest('[data-a=reset]'))sheet(`<h2 class="h1" style="margin-top:4px">Tout effacer ?</h2><p style="color:var(--t2)">Tes votes, tes finales et tes réglages seront supprimés de l'app${dbState==='on'?', ainsi que les votes envoyés à l\'autre parent':''}. Ton code à deux reste le même. Cette action est définitive.</p><div class="two"><button class="btn alt" data-a="close">Annuler</button><button class="btn" style="background:var(--red);color:#fff" data-a="doreset">Effacer</button></div>`,el2=>el2.onclick=async e2=>{if(e2.target.closest('[data-a=close]'))closeSheet();if(e2.target.closest('[data-a=doreset]')){await dropDuoDoc();const keep={theme:S.theme,code:S.code,joined:S.joined,dev:S.dev};S=Object.assign(blank(),keep);S.started=true;poolCache.key='';save();closeSheet();startSync();render();toast('Données effacées')}})};bindNom(el)})}
function veto(){const r=runFin();sheet(`<h2 class="h1" style="margin-top:4px">Écarter un prénom</h2><p style="color:var(--t2)">Le prénom quitte la finale. Les duels déjà joués entre les autres sont conservés.</p><div class="grp">${r.p.map(n=>`<div class="fld"><button class="go" data-n="${esc(n)}"><span style="font:600 20px var(--serif)">${esc(n)}</span><span style="color:var(--red);font-size:15px">Écarter</span></button></div>`).join('')}</div>`,
 el=>el.onclick=e=>{const b=e.target.closest('[data-n]');if(!b)return;const n=b.dataset.n;sheet(`<h2 class="h1" style="margin-top:4px">Écarter ${esc(n)} ?</h2><div class="two"><button class="btn alt" data-a="close">Garder</button><button class="btn" data-a="ok">Écarter</button></div>`,el2=>el2.onclick=e2=>{if(e2.target.closest('[data-a=close]'))closeSheet();if(e2.target.closest('[data-a=ok]')){ses().fin.veto.push(n);save();closeSheet();render()}})})}
function finStart(){const f=ses().fin;
 const go=()=>{const fp=finPool();if(fp.list.length<2){toast('Il faut au moins deux prénoms');return}f.pool=fp.list.slice();f.dec={};f.veto=[];S.tab='fin';save();closeSheet();render()};
 if(f.pool&&!runFin().done){sheet(`<h2 class="h1" style="margin-top:4px">Une finale est en cours</h2><p style="color:var(--t2)">Tu peux la reprendre là où tu l'as laissée, ou en relancer une nouvelle avec ta liste actuelle (les duels joués seront perdus).</p><div class="stack3"><button class="btn" data-a="resume">Reprendre la finale</button><button class="btn alt" data-a="restart">Recommencer</button></div>`,el=>el.onclick=e=>{if(e.target.closest('[data-a=resume]')){S.tab='fin';save();closeSheet();render()}if(e.target.closest('[data-a=restart]'))go()});return}
 go()}
const CODE_RE=new RegExp('^['+ABC+']{8}$');
const codeBoxes=(c,sm)=>`<div class="code c8${sm?' sm':''}" aria-label="Code ${esc(c)}">${c.split('').map((x,i)=>(i===4?'<i class="cs"></i>':'')+`<span>${esc(x)}</span>`).join('')}</div>`;
function join(pre){sheet(`<h2 class="h1" style="margin-top:4px">J'ai reçu un code</h2><p style="color:var(--t2)">Saisis les 8 caractères reçus, ou colle le lien ou le code entier.</p><div class="codein"><input id="cin" maxlength="60" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Code reçu (8 caractères)" placeholder="ABCD EFGH" value="${pre?esc(pre):''}"></div>
 <div class="err" id="cerr" role="alert"></div><button class="btn" data-a="ok">Rejoindre</button>${S.joined?'<button class="btn alt" data-a="mine" style="margin-top:10px">Revenir à mon propre code</button>':''}`,el=>{const inp=el.querySelector('#cin'),err=el.querySelector('#cerr');
 const clean=t=>{t=String(t||'').toUpperCase();const m=/#CODE-([A-Z0-9]+)/.exec(t);return(m?m[1]:t).replace(/[^A-Z0-9]/g,'').slice(0,8)};
 const show=c=>c.length>4?c.slice(0,4)+' '+c.slice(4):c;
 inp.oninput=()=>{err.textContent='';inp.value=show(clean(inp.value))};inp.onkeydown=e=>{if(e.key==='Enter')el.querySelector('[data-a=ok]').click()};
 if(pre)inp.value=show(clean(pre));setTimeout(()=>inp.focus(),60);
 el.onclick=e=>{if(e.target.closest('[data-a=ok]')){const c=clean(inp.value);
   if(c.length!==8){err.textContent='Le code fait 8 caractères'+(c.length===4?' (les anciens codes à 4 caractères ne marchent plus : demande le nouveau à l\'autre parent).':'.');return}
   if(!CODE_RE.test(c)){err.textContent='Ce code n\'existe pas : les codes n\'utilisent jamais O, I, L, 0 ni 1. Vérifie avec l\'autre parent.';return}
   if(c===S.code){S.joined='';save();closeSheet();startSync();render();toast('C\'est ton propre code');return}
   S.joined=c;S.mode='duo';poolCache.key='';save();closeSheet();startSync();render();toast('Code '+show(c)+' enregistré')}
  if(e.target.closest('[data-a=mine]')){S.joined='';save();closeSheet();startSync();render()}}})}
const APP_URL=/^https?:$/.test(location.protocol)&&!/claude\.ai$|claudeusercontent|claude\.site/.test(location.hostname)?location.origin+location.pathname:'https://claude.ai/artifact/Bghz5xmrjosAwKDPL1v2KM';
function qr(){const code=S.joined||S.code,url=APP_URL+'#code-'+code;let svg='';try{if(window.qrcode){const g=qrcode(0,'M');g.addData(url);g.make();svg=g.createSvgTag({cellSize:5,margin:0,scalable:true})}}catch(e){}
 sheet(`<h2 class="h1" style="margin-top:4px">QR code</h2><p style="color:var(--t2)">L'autre parent le scanne avec l'appareil photo : Petit Nom s'ouvre avec le code déjà saisi.</p>${svg?`<div class="qr" style="width:220px">${svg}</div>`:'<p class="note">QR indisponible pour le moment.</p>'}${codeBoxes(code,1)}`)}
const invText=c=>`Rejoins-moi sur Petit Nom pour choisir le prénom de notre bébé : ${APP_URL}#code-${c}`;
/* Envoyer le lien : menu de partage du téléphone (AirDrop, WhatsApp, Messages…) quand il existe, sinon WhatsApp ou copie */
const sendRow=c=>`<div class="two" style="margin-top:10px"><a class="btn alt" href="https://wa.me/?text=${encodeURIComponent(invText(c))}" target="_blank" rel="noopener">WhatsApp</a><button class="btn alt" data-a="copylink">Copier le lien</button></div>`;
function qrSvg(url){try{if(window.qrcode){const g=qrcode(0,'M');g.addData(url);g.make();return g.createSvgTag({cellSize:5,margin:0,scalable:true})}}catch(e){}return''}
/* Après le réglage d'une partie à deux : inviter tout de suite l'autre parent */
function invite(){const code=S.joined||S.code,svg=qrSvg(APP_URL+'#code-'+code),who=S.partner?esc(S.partner):'l\'autre parent';
 sheet(`<h2 class="h1" style="margin-top:4px">Invite ${who}</h2><p style="color:var(--t2)">Envoie-lui le lien, ou fais-lui scanner ce QR code. Il suffit de l'ouvrir sur l'autre téléphone${HOSTED?', sans compte à créer':''}. Ensuite, chacun vote de son côté et vos oui communs apparaissent tout seuls.</p>${svg?`<div class="qr" style="width:180px">${svg}</div>`:''}${codeBoxes(code,1)}<button class="btn" data-a="sharecode">${ic('share',18)} Envoyer le lien</button>${sendRow(code)}<button class="btn alt" data-a="close" style="margin-top:10px;background:none">Plus tard</button>`,el=>el.onclick=e=>{if(e.target.closest('[data-a=close]'))closeSheet();if(e.target.closest('[data-a=sharecode]'))shareText(invText(code),'Lien copié');if(e.target.closest('[data-a=copylink]'))copy(invText(code),'Lien copié')})}
/* Ouverture d'un lien d'invitation : un seul écran pour rejoindre */
function welcome(c){sheet(`<h2 class="h1" style="margin-top:4px">On choisit à deux&nbsp;?</h2><p style="color:var(--t2)">On t'invite à choisir un prénom à deux. Chacun vote de son côté sur son téléphone, et seuls vos oui communs ressortent.</p>${codeBoxes(c,1)}<div class="grp"><div class="fld"><label for="wmoi">Ton prénom</label><input id="wmoi" value="${esc(S.moi)}" placeholder="Facultatif" maxlength="30" autocomplete="given-name"></div></div><button class="btn" data-a="wjoin">Rejoindre la partie</button>`,el=>{
 el.onclick=e=>{if(!e.target.closest('[data-a=wjoin]'))return;const m=el.querySelector('#wmoi').value.trim().slice(0,30);if(m)S.moi=m;
  S.joined=c;S.mode='duo';S.started=true;S.tab='swipe';UI.stage=null;poolCache.key='';save();closeSheet();startSync();render();toast('C\'est parti ! Vos prénoms communs arriveront dans Liste')}})}
function checkHash(){const fv=/^#vote-([A-Z0-9]{8})$/.exec(location.hash||'');if(fv&&S&&D.length){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}UI.stage=null;render();famVote(fv[1]);return}
 const m=/^#code-([A-Z0-9]{8})$/.exec(location.hash||'');if(!m||!S||!D.length)return;const c=m[1];try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
 if(c===S.code||c===S.joined)return;if(!S.started){S.started=true;save()}UI.stage=null;render();welcome(c)}
window.addEventListener('hashchange',checkHash);

/* image du gagnant */
/* v3.0 : affiche du prénom gagnant (poster.js) : téléphone, A5 ou A4 à 300 dpi, image et PDF, toujours en couleurs papier */
function posterData(x){const yr=(typeof YRS!=='undefined'&&YRS&&YRS[x.n])||null,who=S.mode==='duo'?[S.moi,S.partner||pname()].filter(v=>v&&v!=='Partenaire'&&v!=='Parent'):[S.moi].filter(Boolean);
 return{name:x.n,sex:x.x?'x':x.s,meaning:x.m||'',origin:x.o||'',fete:x.fe?feLabel(x):'',births:x.c25?fmt(x.c25)+(x.c25>1?' naissances':' naissance'):'',total:yr&&yr[0]?fmt(yr[0])+' naissances':'',full:S.nom?withNom(x.n):'',by:who.join(' & '),duo:S.mode==='duo',date:new Date()}}
async function winnerImage(x,fk='phone'){const c=await PNPoster.draw(posterData(x),fk,S.psty);return PNPoster.blob(c,'image/png')}
let PPHOTO=null;/* photo du bébé pour l'affiche : gardée en mémoire seulement, jamais envoyée ni enregistrée */
async function loadPhoto(file){try{if(window.createImageBitmap)return await createImageBitmap(file,{imageOrientation:'from-image'})}catch(e){}
 return await new Promise((ok,ko)=>{const im=new Image(),u=URL.createObjectURL(file);im.onload=()=>ok(im);im.onerror=ko;im.src=u})}
async function shareImage(n){const x=BY[n];if(!x)return;try{await loadYears()}catch(e){}
 const text=`${S.mode==='duo'?'Notre':'Mon'} prénom préféré : ${withNom(x.n)}${x.m?', « '+x.m+' »':''}. Choisi avec Petit Nom.`,base='petit-nom-'+norm(x.n).replace(/[^a-z0-9]+/g,'-');
 if(typeof PNPoster==='undefined'){shareText(text,'Texte copié');return}
 let fk='phone',st=PNPoster.STY[S.psty]?S.psty:'mobile',cv=null,url='',tok=0;
 const dat=()=>Object.assign(posterData(x),{photo:PPHOTO});
 const STL=PNPoster.STY;
 const render=async el=>{const my=++tok,im=el.querySelector('.shareimg');im.style.opacity=.4;
  el.querySelectorAll('[data-f]').forEach(bt=>bt.setAttribute('aria-pressed',bt.dataset.f===fk));el.querySelectorAll('[data-st]').forEach(bt=>bt.setAttribute('aria-pressed',bt.dataset.st===st));
  el.querySelector('.pph').innerHTML=PPHOTO?`<button class="btn alt" data-a="phadd">Changer la photo</button><button class="btn alt" data-a="phdel">Retirer la photo</button>`:`<button class="btn alt" data-a="phadd" style="grid-column:1/-1">Ajouter une photo du bébé</button>`;
  const c=await PNPoster.draw(dat(),fk,st);if(my!==tok)return;cv=c;const b=await PNPoster.blob(cv,'image/jpeg',.9);if(my!==tok)return;if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(b);im.src=url;im.style.opacity=1;im.style.aspectRatio=cv.width+'/'+cv.height;
  const F=PNPoster.FMT[fk];el.querySelector('.pinfo').textContent=fk==='phone'?'Format téléphone, 4:5, idéal pour les messages':'Impression '+F.label+' ('+F.mm+'), 300 dpi, '+cv.width+' × '+cv.height+' px'};
 const give=async(blob,name,type)=>{const file=new File([blob],name,{type});
  try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],text});return}}catch(e){if(e&&e.name==='AbortError')return}
  const a=document.createElement('a'),u=URL.createObjectURL(blob);a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast('Fichier enregistré')};
 sheet(`<h2 class="h1" style="margin-top:4px">L'affiche de ${esc(x.n)}</h2>
  <p class="plab">Style</p><div class="seg pseg" role="group" aria-label="Style">${Object.keys(STL).map(k=>`<button data-st="${k}" aria-pressed="${k===st}">${STL[k]}</button>`).join('')}</div>
  <p class="plab">Format</p><div class="seg" role="group" aria-label="Format">${['phone','a5','a4'].map(k=>`<button data-f="${k}" aria-pressed="${k===fk}">${PNPoster.FMT[k].label}</button>`).join('')}</div>
  <img class="shareimg poster" alt="Affiche du prénom ${esc(x.n)}"><p class="note pinfo" style="text-align:center"></p>
  <div class="two pph"></div><input type="file" accept="image/*" class="phin" hidden><p class="note" style="text-align:center;margin-top:6px">La photo reste sur ton téléphone : elle n'est envoyée nulle part.</p>
  <button class="btn" data-a="pimg" style="margin-top:12px">${ic('share',18)} Partager l'image</button><div class="two" style="margin-top:10px"><button class="btn alt" data-a="ppdf">Télécharger le PDF</button><button class="btn alt" data-a="ctxt">Copier le texte</button></div><p class="note" style="text-align:center">Le PDF A5 ou A4 est prêt à imprimer chez soi ou chez un imprimeur, sans marges à régler.</p>`,
  el=>{render(el);const fin=el.querySelector('.phin');
   fin.onchange=async()=>{const f=fin.files&&fin.files[0];fin.value='';if(!f)return;try{PPHOTO=await loadPhoto(f);render(el)}catch(e){toast('Photo illisible, essaie une autre image')}};
   el.onclick=async e=>{const f=e.target.closest('[data-f]'),s=e.target.closest('[data-st]');if(f){fk=f.dataset.f;render(el);return}if(s){st=s.dataset.st;S.psty=st;save();render(el);return}
   if(e.target.closest('[data-a=phadd]')){fin.click();return}if(e.target.closest('[data-a=phdel]')){PPHOTO=null;render(el);return}
   if(e.target.closest('[data-a=ctxt]'))copy(text,'Texte copié');
   if(e.target.closest('[data-a=pimg]')&&cv){const b=await PNPoster.blob(cv,'image/png');give(b,base+'-'+st+(fk==='phone'?'':'-'+fk)+'.png','image/png')}
   if(e.target.closest('[data-a=ppdf]')&&cv){let c2=cv,k=fk;if(k==='phone'){k='a5';c2=await PNPoster.draw(dat(),k,st)}const b=await PNPoster.pdf(c2,k,'Petit Nom - '+x.n);give(b,base+'-'+st+'-'+k+'.pdf','application/pdf')}}})}

/* ---------- Accueil animé + réglage de la partie ---------- */
const UI={stage:null,ready:false,pct:0};
function vSplash(){
 return`<div class="splash">${ILL.mobile()}
 <span class="cl" style="left:-40px;bottom:70px;opacity:.7;transform:scaleX(-1)">${ILL.shape('cloud',130,'var(--m-soft)')}</span><span class="cl" style="right:-24px;bottom:34px;opacity:.8">${ILL.shape('cloud',100,'var(--f-soft)')}</span>
 <div class="sp-core"><h1 class="sp-brand">petit nom<i>.</i></h1>
 <p class="sp-tag">Deux oui. <em>Un prénom.</em></p>
 <p class="sp-sub">${D.length?fmt(D.length):'15 000'} prénoms, leur sens et leur histoire.</p>
 <div id="spact" class="sp-act">${spAct()}</div></div>
 <div class="lock sp-lock">${ic('lock',14)} Sans compte à créer · tes votes restent à toi</div></div>`}
function spAct(){if(UI.err)return`<p class="sp-msg">Les prénoms n'ont pas pu être chargés.</p><button class="btn" data-a="retry">Réessayer</button>`;
 if(!UI.ready)return`<div class="sp-bar"><i style="width:${UI.pct}%"></i></div><p class="sp-msg">${UI.slow?'Ça prend plus de temps que prévu… vérifie ta connexion.':'Chargement de 15 000 prénoms… '+Math.round(UI.pct)+' %'}</p>`;
 const st='';
 if(S.started){const c=counts();return`${st}<button class="btn alt" data-a="resume">Reprendre ma partie</button><p class="sp-msg">${c.yes?pl(c.yes,'oui','oui')+' déjà retenus · ':'Partie en cours · '}${S.mode==='duo'?'À deux':'Solo'}</p><button class="btn" data-a="newgame" style="margin-top:6px">Commencer une nouvelle partie</button>`}
 return`${st}<button class="btn" data-a="setup">Commencer</button>`}
function spProgress(){const a=$('#spact');if(a)a.innerHTML=spAct();const b=document.querySelector('#intro .in-bar b');if(b)b.style.width=Math.max(6,UI.pct)+'%'}
function hideIntro(){const el=$('#intro');if(!el||el.dataset.bye)return;el.dataset.bye=1;const rm=matchMedia('(prefers-reduced-motion:reduce)').matches,w=rm?0:Math.max(0,2900-(Date.now()-(window.PN_T0||0)));
 setTimeout(()=>{el.classList.add('leave');setTimeout(()=>{el.classList.add('out');try{if(UI.stage==='splash')render()}catch(e){}setTimeout(()=>el.remove(),650)},rm?0:380)},w)}
function suHead(n,title,sub){return`<div class="su-top"><button class="rb" data-a="suback" aria-label="Retour">${ic('chev',22)}</button><div class="su-dots"><i class="${n>=1?'on':''}"></i><i class="${n>=2?'on':''}"></i></div><span class="su-step">Étape ${n} sur 2</span></div><h1 class="su-h">${title}</h1><p class="su-sub">${sub}</p>`}
function vSetup1(){const duo=S.mode==='duo';
 return`<div class="setup">${suHead(1,'Comment jouez-vous&nbsp;?','Tu pourras changer plus tard dans les réglages.')}
 
 <div class="opts">
  <button class="opt" data-su="mode" data-v="solo" aria-pressed="${!duo}"><span class="oi" style="background:var(--f-bg);color:var(--f-nm)">${ic('swipe',26)}</span><span><b>Solo</b><small>Je fais ma propre sélection de prénoms.</small></span></button>
  <button class="opt" data-su="mode" data-v="duo" aria-pressed="${duo}"><span class="oi" style="background:var(--m-bg);color:var(--m-nm)">${ic('duo',26)}</span><span><b>À deux</b><small>Chacun vote de son côté. Seuls vos oui communs ressortent.</small></span></button>
 </div>
 <div class="grp su-f"><div class="fld"><label for="su-moi">Ton prénom</label><input id="su-moi" data-in="moi" value="${esc(S.moi)}" placeholder="Facultatif" maxlength="30" autocomplete="given-name"></div>
 ${duo?`<div class="fld"><label for="su-pa">L'autre parent</label><input id="su-pa" data-in="partner" value="${esc(S.partner)}" placeholder="Facultatif" maxlength="30"></div>`:''}
 <div class="fld"><label for="su-nom">Nom de famille</label><input id="su-nom" data-in="nom" value="${esc(S.nom)}" placeholder="Pour tester l'harmonie" maxlength="40" autocomplete="family-name"></div></div>
 <button class="btn su-go" data-a="sunext">Continuer</button></div>`}
const SICON={era:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3a9 9 0 0 1 7 3.4"/>',modern:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7z"/>',roots:'<path d="M12 3v10"/><path d="M12 13c-3 0-5 2-6 6"/><path d="M12 13c3 0 5 2 6 6"/><path d="M12 13v8"/><path d="M8 6c1.5-2 6.5-2 8 0"/>',classic:'<path d="M7 9c-2.2 0-4 1.3-4 3s1.8 3 4 3c3.5 0 6.5-6 10-6 2.2 0 4 1.3 4 3s-1.8 3-4 3c-3.5 0-6.5-6-10-6z"/>',retro:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/>',nature:'<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="M5 19 13 11"/>',myth:'<path d="M4 18h16l-1.5-9-4.5 4-2-6-2 6-4.5-4z"/>',reg:'<path d="M12 21s-6.5-5.8-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5.2-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',world:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.7 3.8 5.7 3.8 9s-1.2 6.3-3.8 9c-2.6-2.7-3.8-5.7-3.8-9S9.4 5.7 12 3z"/>'};
const STY_S={classic:'Classiques',retro:'Rétro',era:'Vintage',modern:'Modernes',roots:'Racines',world:'Du monde',reg:'Régionaux',nature:'Nature',myth:'Légendes'};
const POP_K=['Rare','Peu courant','Courant','Très courant'],POP_S={'Rare':'Rares','Peu courant':'Peu courants','Courant':'Courants','Très courant':'Très courants'};
function styBlock(attr,f){normF(f);const L=styL(f),sub=subL(f),base={...f,sty:'all',sub:''};
 const n=g=>D.filter(x=>passes(x,{...base,...g})).length;
 const tiles=Object.keys(STY_S).map(k=>{const on=L.includes(k);return`<button class="stt st-${k}" ${attr}="styT" data-v="${k}" aria-pressed="${on}"><span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true">${SICON[k]}</svg></span><b>${STY_S[k]}</b><small>${fmt(n({sty:k}))} prénoms</small>${on?`<span class="ck">${ic('yes',14,3)}</span>`:''}</button>`}).join('');
 const subs=L.filter(g=>SUBS[g]).map(g=>`<div class="subg"><div class="subh"><b>Affiner ${STY_S[g]}</b><small>${sub.some(z=>z.startsWith(g+':'))?'':'tout est inclus'}</small></div><div class="chips">${SUBS[g].map(([k,l])=>{const z=g+':'+k,c=n({sty:g,sub:z});return c?`<button ${attr}="sub" data-v="${z}" aria-pressed="${sub.includes(z)}">${l} <span class="cc">${fmt(c)}</span></button>`:''}).join('')}</div></div>`).join('');
 const desc=!L.length?`<b>Tous les styles.</b> Touche un ou plusieurs styles pour resserrer la sélection. Tu peux en combiner plusieurs.`:L.length===1?(()=>{const o=STY_O.find(o=>o[0]===L[0]);return`<b>${o[1]}</b> : ${o[2].charAt(0).toLowerCase()+o[2].slice(1)}.`})():`<b>${L.map(k=>STY_S[k]).join(' + ')}</b> : les prénoms d’au moins un de ces styles.`;
 const ex=L.length?D.filter(x=>passes(x,{...base,sty:f.sty,sub:f.sub})).sort((a,b)=>b.c25-a.c25).slice(0,3).map(x=>esc(x.n)):[];
 return`<div class="stg">${tiles}</div>${subs}<p class="sd">${desc}${ex.length?` <span class="exs">${ex.join(', ')}…</span>`:''}</p>`}
function vSetup2(){const s=ses(),f=s.filt,p=pool(),v=UI.newGame?{}:cur().votes,z=nvSet(),left=p.filter(x=>!v[x.n]&&!z.has(x.n)).length;normF(f);
 /* v3.5 : filtres réglés ailleurs (initiale, longueur, origine, « seulement composés ») rappelés ici, sinon on peut arriver à 0 sans comprendre pourquoi */
 const hid=[f.ini?'Initiale '+esc(f.ini):'',f.len==='c'?'Courts':f.len==='m'?'Moyens':f.len==='l'?'Longs':'',f.or!=='all'?'Origine '+esc(f.or):'',norL(f).length?'Origines mises de côté : '+norL(f).map(esc).join(', '):'',f.comp==='only'?'Seulement composés':''].filter(Boolean);
 const tile=(k,l,cl,pic)=>`<button class="sx ${cl}" data-su="sx" data-v="${k}" aria-pressed="${f.sx===k}">${pic}<b>${l}</b></button>`;
 const cnt=(id,k)=>{const g={...f,[id]:k};return D.filter(x=>passes(x,g))};
 const ex=arr=>arr.slice().sort((a,b)=>b.c25-a.c25).slice(0,3).map(x=>esc(x.n)).join(', ');
 const hd=(n,t,id)=>`<div class="sh2"><span class="num">${n}</span><h2>${t}</h2>${id?`<button class="any" data-su="${id}" data-v="all" aria-pressed="${f[id]==='all'}">Peu importe</button>`:''}</div>`;
 const prev=p.filter(x=>!v[x.n]).slice(0,4).map(x=>esc(x.n));
 return`<div class="setup su2">${suHead(2,'Quels prénoms&nbsp;?','Affine ta sélection, tu pourras tout changer ensuite.')}${hid.length?`<p class="su-hid">Aussi filtré : ${hid.join(' · ')} <button class="lnk" data-a="suhid">Retirer</button></p>`:''}
 <section class="sb">${hd(1,'Pour')}<div class="sxs">${tile('f','Une fille','f',ILL.shape('heart',30,'currentColor'))}${tile('m','Un garçon','m',ILL.shape('cloud',38,'currentColor'))}${tile('all','Les deux','b',ILL.shape('star',30,'var(--star)'))}</div></section>
 <section class="sb">${hd(2,'Style','sty')}${styBlock('data-su',f)}</section>
 <section class="sb">${hd(3,'Options')}<div class="opt2"><div class="row"><span><b>Prénoms par manche</b><small>Un bilan à la fin de chacune</small></span>${seg2('size',[['20','20'],['50','50'],['100','100']],String(s.round.size))}</div>${swComp('data-su',f)}</div></section>
  <div class="su-foot"><div class="su-count"><b>${fmt(left)}</b> prénoms à découvrir${prev.length?`<small>${prev.join(' · ')}…</small>`:''}</div>
 ${left?`<button class="btn su-go" data-a="sudone">C'est parti !</button>`:D.length?`<button class="btn su-go" data-a="suall">Aucun prénom : tout remettre</button>`:`<button class="btn su-go" data-a="hardreload">Recharger l'app</button>`}</div></div>`}
function seg2(id,opts,val){return`<div class="seg" role="group">${opts.map(([k,l])=>`<button data-su="${id}" data-v="${k}" aria-pressed="${val===k}">${l}</button>`).join('')}</div>`}
function renderStage(){document.body.classList.add('staged');patBg(UI.stage==='splash'?'soft':'');const hd=$('#hd'),tb=$('#tb'),m=$('#mn');hd.style.display='none';hd.innerHTML='';tb.style.display='none';
 m.innerHTML=UI.stage==='splash'?vSplash():UI.stage==='setup1'?vSetup1():vSetup2();if(UI.last===UI.stage&&UI.stage!=='splash')m.firstElementChild&&m.firstElementChild.classList.add('still');UI.last=UI.stage;m.scrollTop=0;$('#live').textContent='';
 m.querySelectorAll('[data-in]').forEach(i=>i.oninput=()=>{S[i.dataset.in]=i.value.trim();save()})}
function stageClick(t){const a=t.dataset.a;
 if(t.dataset.su){const k=t.dataset.su,v=t.dataset.v;
  if(k==='mode'){if(S.mode!==v){S.mode=v;poolCache.key='';startSync()}}
  else{const s=ses();if(k==='size')s.round.size=+v;else if(k==='styT')togSty(s.filt,v);else if(k==='sub')togSub(s.filt,v);else if(k==='sty'&&v==='all'){s.filt.sty='all';s.filt.sub=''}else s.filt[k]=v;poolCache.key=''}
  save();const y=$('#mn').scrollTop;renderStage();$('#mn').scrollTop=y;return true}
 if(a==='retry'){UI.err=false;boot();return true}
 if(a==='setup'){UI.newGame=false;UI.stage='setup1';render();return true}
 if(a==='newgame'){const go=()=>{UI.newGame=true;UI.stage='setup1';render()};const c=counts(),fin=!!ses().fin.pool;
  if(!c.yes&&!c.hearts&&!fin){go();return true}
  sheet(`<h2 class="h1" style="margin-top:4px">Nouvelle partie&nbsp;?</h2><p style="color:var(--t2)">Ta partie en cours${c.yes?` (${pl(c.yes,'oui','oui')}${c.hearts?', dont '+pl(c.hearts,'coup de cœur','coups de cœur'):''})`:''} sera effacée, finale comprise. Tu repars de zéro avec de nouveaux réglages.</p><div class="two"><button class="btn alt" data-a="close">Garder ma partie</button><button class="btn" data-a="ok">Nouvelle partie</button></div>`,
   el=>el.onclick=e=>{if(e.target.closest('[data-a=close]'))closeSheet();if(e.target.closest('[data-a=ok]')){closeSheet();go()}});return true}
 if(a==='resume'){UI.newGame=false;UI.stage=null;render();return true}
 if(a==='suhid'||a==='suall'){const s=ses(),f=s.filt;f.ini='';f.len='all';f.or='all';f.nor='';if(f.comp==='only')f.comp='all';if(a==='suall'){const k=f.comp;s.filt=Object.assign(FILT(),{comp:k==='no'?'no':'all'})}poolCache.key='';save();renderStage();return true}
 if(a==='hardreload'){hardReload();return true}
 if(a==='sunext'){UI.stage='setup2';render();return true}
 if(a==='suback'){UI.stage=UI.stage==='setup2'?'setup1':'splash';render();return true}
 if(a==='sudone'){if(UI.newGame){const o=ses(),n=newSess();n.filt=o.filt;n.order=o.order;n.round.size=o.round.size;S.sess[S.mode]=n;poolCache.key='';UI.newGame=false;if(S.mode==='duo'){lastDuo='';famSync()}}UI.stage=null;S.started=true;S.tab='swipe';save();render();if(S.mode==='duo'&&!S.joined&&!Object.keys(remote).length)setTimeout(invite,350);return true}
 return false}
document.addEventListener('click',e=>{const t=e.target.closest('[data-tab],[data-a],[data-vote],[data-seg],[data-su]');if(!t||t.closest('#sh'))return;
 if(UI.stage){if(S||t.dataset.a==='retry')stageClick(t);return}if(!S)return;
 if(t.dataset.tab){S.tab=t.dataset.tab;if(t.dataset.lt)S.lt=t.dataset.lt;q='';qMax=40;save();render();return}
 if(t.dataset.vote){vote(t.dataset.vote);return}
 if(t.dataset.seg){const v=t.dataset.v;if(t.dataset.seg==='lt')S.lt=v;if(t.dataset.seg==='who'){ses().who=v;poolCache.key=''}save();render();return}
 const a=t.dataset.a,n=t.dataset.n;
 if(a==='start'){UI.stage='setup1';render()}
 else if(a==='fiche')fiche(n);else if(a==='search')searchSheet();else if(a==='addname')addSheet(n||'');else if(a==='lfstart')lfStart();else if(a==='lfjoin')lfJoin();else if(a==='lfquit')lfQuit();
 else if(a==='lpick'||a==='lfagree'){const me=lfMine(),r=lfRun();if(!me||!r.cur)return;const k=dkey(r.cur[0],r.cur[1]);me.p[k]=n;save();pushNow();if(r.pe[k]===n&&a==='lpick'){lock=true;pickFx(t,()=>{lock=false;render()})}else render()}else if(a==='filters')filters();else if(a==='fltall'){const s=ses();s.filt=Object.assign(FILT(),{comp:s.filt.comp==='no'?'no':'all'});poolCache.key='';save();render();toast('Filtres remis à zéro')}else if(a==='hardreload')hardReload();else if(a==='settings')settings();else if(a==='menu'){closeSheet();UI.stage='splash';render()}else if(a==='theme'){S.theme=isDark()?'light':'dark';save();render()}
 else if(a==='undo')undo();
 else if(a==='star'){const v=cur();setVote(n,v.votes[n]==='h'?'y':'h')}
 else if(a==='remove'){const prev=cur().votes[n],li=t.closest('.li');const done=()=>{setVote(n,'n');toastAct(n+' supprimé','Annuler',()=>{setVote(n,prev||'y')})};
  if(li&&!matchMedia('(prefers-reduced-motion:reduce)').matches){li.style.height=li.offsetHeight+'px';li.classList.add('gone');requestAnimationFrame(()=>{li.style.height='0px'});setTimeout(done,260)}else done()}
 else if(a==='unnever'){setNever(n,false);toastAct(n+' pourra revenir','Annuler',()=>setNever(n,true))}
 else if(a==='qmore'){qMax+=40;render()}
 else if(a==='nextround'){const s=ses();s.round={n:s.round.n+1,size:s.round.size,cnt:0};save();render()}
 else if(a==='tri'){const s=ses(),v=cur();s.tri={q:yesOf(v).sort((x,y)=>(v.votes[x]==='h')-(v.votes[y]==='h')),i:0};S.tab='swipe';save();render()}
 else if(a==='tristop'){ses().tri=null;save();render()}
 else if(a==='finstart')finStart();
 else if(a==='rescue'){const w=t.dataset.w,f=ses().fin;f.res[w]=f.res[w]===n?'':n;save();render()}
 else if(a==='pick'){if(lock)return;lock=true;const r=runFin();if(r.cur)ses().fin.dec[dkey(r.cur[0],r.cur[1])]=n;save();pickFx(t,()=>{lock=false;render()})}
 else if(a==='finundo'){const r=runFin(),k=r.played[r.played.length-1];if(k)delete ses().fin.dec[k];save();render()}
 else if(a==='finreset'){const f=ses().fin;ses().fin={pool:null,dec:{},veto:[],res:f.res||{A:'',B:''}};save();render()}
 else if(a==='veto')veto();
 else if(a==='shareimg')shareImage(n);
 else if(a==='choose'){ses().chosen=n;save();render();toast(n+(S.mode==='duo'?' est votre choix':' est ton choix'))}
 else if(a==='lnon')lnEnable();
 else if(a==='duoon'){S.mode='duo';poolCache.key='';save();startSync();render()}
 else if(a==='duooff'){S.mode='solo';poolCache.key='';save();render()}
 else if(a==='sharecode'){const c=S.joined||S.code;shareText(invText(c),'Lien copié')}
 else if(a==='famnew'){const r=runFin();if(r.done&&r.champ)famNew(r.rank)}
 else if(a==='famsend')famInvite();
 else if(a==='notifon')notifOn();
 else if(a==='copylink'){copy(invText(S.joined||S.code),'Lien copié')}
 else if(a==='qr')qr();else if(a==='join')join()});
document.addEventListener('input',e=>{const t=e.target;if(t.closest('#sh')||!S)return;
 if(t.id==='q'){q=t.value;qMax=40;const p=t.selectionStart;render();const i=$('#q');i.focus();i.setSelectionRange(p,p)}
 if(t.id==='moi'){S.moi=t.value.trim();save()}
 if(t.id==='partner'){S.partner=t.value.trim();save()}});
document.addEventListener('change',e=>{if(e.target.id==='moi'||e.target.id==='partner')render()});

/* glisser : carte (gauche, droite, haut) et lignes */
function bindDrag(){const el=$('#top');if(el){let x0=null,y0=0,dx=0,dy=0,t0=0,cap=false;const gh=document.querySelector('.deck .ghost');
 if(enterNext){enterNext=false;if(!matchMedia('(prefers-reduced-motion:reduce)').matches){el.classList.add('enter');setTimeout(()=>el.classList.remove('enter'),340)}}
 const ghost=p=>{if(gh){gh.style.transition=p===null?'':'none';gh.style.transform=p===null?'':`translateY(${10-10*p}px) scale(${.94+.06*p})`;gh.style.opacity=p===null?'':.6+.4*p}};
 el.onpointerdown=e=>{if(e.target.closest('button')||lock)return;x0=e.clientX;y0=e.clientY;dx=0;dy=0;t0=performance.now();cap=false;el.style.transition='none';el.classList.remove('enter')};
 el.onpointermove=e=>{if(x0===null)return;dx=e.clientX-x0;dy=e.clientY-y0;if(!cap&&(Math.abs(dx)>6||dy<-10)){cap=true;try{el.setPointerCapture(e.pointerId)}catch(_){}}if(e.cancelable)e.preventDefault();el.style.transform=`translate(${dx}px,${Math.min(0,dy)}px) rotate(${dx/18}deg)`;ghost(Math.min(1,Math.max(Math.abs(dx),-Math.min(0,dy))/140))};
 const end=e=>{if(x0===null)return;x0=null;el.style.transition='';const dt=Math.max(1,performance.now()-t0),fast=dt<260,lim=fast?45:95;
  if(e&&e.type==='pointercancel'&&Math.abs(dx)<lim&&dy>-lim){el.style.transform='';ghost(null);return}
  if(dx>lim)vote('y');else if(dx<-lim)vote('n');else if(dy<-(fast?55:110)&&Math.abs(dx)<90)vote('h');else{el.style.transform='';ghost(null)}};
 el.onpointerup=end;el.onpointercancel=end}
 /* Liste : glisser une ligne vers la gauche fait apparaître « Supprimer » (comme Mail sur iPhone). Toucher ailleurs referme. */
 const W=96,closeAll=ex=>document.querySelectorAll('.li .in.open').forEach(o=>{if(o!==ex){o.classList.remove('open');o.style.transform='';o._o=0;const d=o.previousElementSibling;if(d)d.tabIndex=-1}});
 document.querySelectorAll('.li .del').forEach(d=>{const inn=d.nextElementSibling;let x0=null,y0=0,dx=0,base=0,dir=0;
  const start=(x,y)=>{x0=x;y0=y;dx=0;dir=0;base=inn._o||0;inn.style.transition='none'};
  const move=(x,y,e)=>{if(x0===null)return;const ddx=x-x0,ddy=y-y0;if(!dir){if(Math.abs(ddx)<8&&Math.abs(ddy)<8)return;dir=Math.abs(ddx)>Math.abs(ddy)?1:2;if(dir===1)closeAll(inn)}
   if(dir!==1)return;if(e&&e.cancelable)e.preventDefault();dx=ddx;const v=base+dx;inn.style.transform=`translateX(${v>0?v/4:Math.max(-W-40,v)}px)`};
  const end=()=>{if(x0===null)return;x0=null;inn.style.transition='';if(dir!==1){inn.style.transform=inn._o?`translateX(${inn._o}px)`:'';return}
   const open=base+dx<-W/2;inn._o=open?-W:0;inn.classList.toggle('open',open);inn.style.transform=open?`translateX(${-W}px)`:'';d.tabIndex=open?0:-1;inn._block=true;setTimeout(()=>inn._block=false,60)};
  inn.addEventListener('touchstart',e=>{const t=e.touches[0];start(t.clientX,t.clientY)},{passive:true});
  inn.addEventListener('touchmove',e=>{const t=e.touches[0];move(t.clientX,t.clientY,e)},{passive:false});
  inn.addEventListener('touchend',end);inn.addEventListener('touchcancel',end);
  inn.addEventListener('mousedown',e=>{start(e.clientX,e.clientY);const mm=ev=>move(ev.clientX,ev.clientY,ev),mu=()=>{end();removeEventListener('mousemove',mm);removeEventListener('mouseup',mu)};addEventListener('mousemove',mm);addEventListener('mouseup',mu)});
  inn.addEventListener('click',e=>{if(inn._block){e.stopPropagation();e.preventDefault();return}if(inn._o){e.stopPropagation();e.preventDefault();closeAll()}},true)});
 if(!document._liClose){document._liClose=1;document.addEventListener('touchstart',e=>{if(!e.target.closest('.li .in.open,.li .del'))closeAll()},{passive:true});document.addEventListener('mousedown',e=>{if(!e.target.closest('.li .in.open,.li .del'))closeAll()})}}

/* ---------- synchro (db) : un document par compte, duo/{uid} (règles : chacun n'écrit que le sien) ---------- */
const duoCode=()=>S.joined||S.code;
async function dropDuoDoc(){if(!db||!uid)return;try{await db.doc('duo/'+uid).delete()}catch(e){}}
let lastDuo='',duoErr=false;
async function pushDb(){if(!db||!uid)return;
 try{await db.collection('data/users/'+uid).doc('state-'+S.dev).set({json:JSON.stringify(Object.assign({},S,{nom:'',notes:{}})),at:S.at})/* v4.1 : le nom de famille reste sur le téléphone, jamais envoyé */}catch(e){}
 if(S.mode==='duo'){const a=S.sess.duo.V.A,o={code:duoCode(),name:(S.moi||'Parent').slice(0,30),yes:yesOf(a),hearts:heartsOf(a),never:NV().slice(-3000),host:!S.joined,filt:JSON.stringify(S.sess.duo.filt),fam:S.sess.duo.fin.fam||'',added:CU().slice(0,200),lf:S.sess.duo.lf?JSON.stringify(S.sess.duo.lf):''},k=JSON.stringify(o);
  if(k===lastDuo)return;try{await db.doc('duo/'+uid).set(Object.assign(o,{at:Date.now()}));lastDuo=k;if(duoErr){duoErr=false;render()}}catch(e){console.warn('duo',e);if(!duoErr){duoErr=true;render()}}}}
let lastM=null;
function startSync(){if(unsub){try{unsub()}catch(e){}unsub=null}remote={};lastDuo='';lastM=null;famSync();if(!db||!uid||S.mode!=='duo')return;
 /* v2.8 : les règles n'autorisent la lecture qu'aux téléphones déjà inscrits sur ce code : on écrit d'abord le sien, puis on écoute */
 const tok=++syncTok;pushDb().then(()=>{if(tok===syncTok)listen(tok)})}
let syncTok=0;
function listen(tok){if(unsub){try{unsub()}catch(e){}unsub=null}
 try{unsub=(q=>q.limit?q.limit(8):q)(db.collection('duo').where('code','==',duoCode())).onSnapshot(sn=>{remote={};sn.docs.forEach(d=>{if(d.id!==uid){const o=d.data()||{};const by=String(o.name||'Partenaire').slice(0,30);
    if(Array.isArray(o.added))o.added.slice(0,200).forEach(c=>{const x=regCustom(c,by);if(x&&x.cu!=='me'){if(!Array.isArray(S.cuR))S.cuR=[];if(!S.cuR.some(z=>z.n===x.n)){S.cuR.push({n:x.n,s:x.x?'x':x.s,by});S.cuR=S.cuR.slice(-300);save()}}});
    const L=a=>Array.isArray(a)?a.filter(n=>typeof n==='string'&&BY[n]):[];let lf=null;
    try{if(typeof o.lf==='string'&&o.lf){const j=JSON.parse(o.lf);if(j&&typeof j.id==='string'&&Array.isArray(j.pool)){const pp={};if(j.p&&typeof j.p==='object')for(const [k,v] of Object.entries(j.p).slice(0,3000))if(typeof v==='string'&&k.length<130)pp[k]=v;lf={id:j.id.slice(0,12),t:+j.t||0,pool:L(j.pool).slice(0,200),p:pp}}}}catch(e){}
    remote[d.id]={name:by,yes:L(o.yes),hearts:L(o.hearts),never:L(o.never),lf};
    if(!Array.isArray(S.linked))S.linked=[];if(!S.linked.includes(d.id)){S.linked.push(d.id);S.linked=S.linked.slice(-10);save();const nm=remote[d.id].name;setTimeout(()=>{try{const sh=$('#sh');if(sh&&sh.classList.contains('open')&&/Invite /.test(sh.textContent))closeSheet()}catch(e){}toast(`Vous êtes reliés : ${nm} est sur la même partie`)},400)}
   if(S.joined&&o.host&&!S.sess.duo.adopted&&typeof o.filt==='string'){try{const f=JSON.parse(o.filt);if(f&&typeof f==='object'){S.sess.duo.filt=Object.assign(FILT(),f);S.sess.duo.adopted=true;poolCache.key='';save()}}catch(e){}}}});
  {const r=lfPeer(),me=S.sess.duo.lf;if(r&&(!me||me.id!==r.lf.id)){
    if(me&&!Object.keys(me.p).length&&(r.lf.t<me.t||(r.lf.t===me.t&&r.lf.id<me.id))){S.sess.duo.lf={id:r.lf.id,t:r.lf.t,pool:r.lf.pool.slice(),p:{}};S.lfSeen=r.lf.id;save()}/* lancées en même temps : on garde la première */
    else if(S.lfSeen!==r.lf.id&&(!me||r.lf.t>me.t)){S.lfSeen=r.lf.id;save();setTimeout(()=>toastAct(nmOf(r.name)+' lance la finale à deux','Rejoindre',lfJoin),700)}}}
  const now=matches();if(!lastM){const seen=new Set(S.seenM||[]),nw=now.filter(n=>!seen.has(n));if(S.seenM&&nw.length)setTimeout(()=>toast(nw.length===1?'Pendant ton absence, un nouveau match : '+nw[0]:'Pendant ton absence, '+nw.length+' nouveaux matchs : '+nw.slice(0,3).join(', ')+(nw.length>3?'…':'')),900)}
  if(lastM){const nw=now.filter(n=>!lastM.has(n));if(nw.length){const msg=nw.length===1?'C\'est un match : '+nw[0]:nw.length+' nouveaux prénoms en commun';toast(msg);bumpTitle(nw.length);localNotif('Petit Nom',nw.length===1?pname()+' a aussi dit oui à '+nw[0]:msg+' : '+nw.slice(0,3).join(', '))}}lastM=new Set(now);if(remote&&Object.keys(remote).length){S.seenM=now;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}try{navigator.setAppBadge&&(now.length?navigator.setAppBadge(now.length):navigator.clearAppBadge())}catch(e){}
  {for(const d of sn.docs){const o=d.data()||{};if(d.id!==uid&&typeof o.fam==='string'&&/^[A-Z0-9]{8}$/.test(o.fam)&&!S.sess.duo.fin.fam){S.sess.duo.fin.fam=o.fam;save();famSync()}}}
  render()},err=>{console.warn('duo',err);if(tok===syncTok)setTimeout(()=>{if(tok===syncTok){lastDuo='';pushDb().then(()=>{if(tok===syncTok)listen(tok)})}},5000)})}catch(e){}
 pushDb()}
/* Version hébergée hors de Claude : Firebase (Firestore + connexion anonyme), même interface que la base de l'artifact */
function fbScript(u){return new Promise((ok,ko)=>{const t=document.createElement('script');t.src=u;t.onload=ok;t.onerror=ko;document.head.appendChild(t)})}
async function fbConnect(){const V='https://www.gstatic.com/firebasejs/10.14.1/';
 if(!window.firebase)await fbScript(V+'firebase-app-compat.js');await fbScript(V+'firebase-auth-compat.js');await fbScript(V+'firebase-firestore-compat.js');
 const app=firebase.apps.length?firebase.app():firebase.initializeApp(window.PN_FB);const auth=app.auth();
 const user=auth.currentUser||await new Promise((ok,ko)=>{const off=auth.onAuthStateChanged(u=>{if(u){off();ok(u)}});auth.signInAnonymously().catch(ko)});
 return{db:app.firestore(),uid:user.uid}}
/* ---------- vote de la famille : les proches départagent les finalistes par un lien, sans compte ----------
   famille/{id} = {owner, names, who, at} ; famille/{id}/v/{uid} = {pick, name, at} */
let dbOk;const dbReady=new Promise(r=>dbOk=r);
let famUnsub=null,famV={},famDoc=null;
const famId=()=>ses().fin.fam||'';
function famSync(){if(famUnsub){try{famUnsub()}catch(e){}famUnsub=null}famV={};famDoc=null;const id=famId();if(!db||!id)return;
 db.doc('famille/'+id).get().then(sn=>{famDoc=sn.exists?sn.data():null;render()}).catch(()=>{});
 try{famUnsub=db.collection('famille/'+id+'/v').onSnapshot(sn=>{const before=Object.keys(famV).length;famV={};sn.docs.forEach(d=>{const o=d.data()||{};if(typeof o.pick==='string')famV[d.id]={pick:o.pick,name:String(o.name||'').slice(0,30)}});
  const n=Object.keys(famV).length;if(before&&n>before)toast('Nouveau vote de la famille');render()},()=>{})}catch(e){}}
function famCount(names){const c={};names.forEach(n=>c[n]=0);Object.values(famV).forEach(v=>{if(v.pick in c)c[v.pick]++});return c}
const famBars=(names,c,tot)=>`<div class="fam-bars">${names.slice().sort((a,b)=>c[b]-c[a]).map(n=>`<div class="fam-row"><span class="n">${esc(n)}</span><span class="v">${c[n]}</span><div class="bar"><i style="width:${tot?c[n]/tot*100:0}%"></i></div></div>`).join('')}</div>`;
const famText=id=>`Aide-nous à choisir le prénom de notre bébé ! Vote pour ton préféré sur Petit Nom : ${APP_URL}#vote-${id}`;
function famUI(rank){const id=famId();
 if(!db&&!id)return`<div class="gl">Vote de la famille</div><div class="fam"><p>Vous hésitez encore&nbsp;? Envoyez vos ${Math.min(4,rank.length)} finalistes à vos proches par message, ils vous répondent avec leur préféré.</p><button class="btn" data-a="famnew">${ic('duo',20)} Faire voter la famille</button></div>`;
 if(!id)return`<div class="gl">Vote de la famille</div><div class="fam"><p>Vous hésitez encore&nbsp;? Envoyez vos ${Math.min(4,rank.length)} finalistes à vos proches. Ils votent sans compte, et vous voyez leurs choix ici.</p><button class="btn" data-a="famnew">${ic('duo',20)} Faire voter la famille</button></div>`;
 const names=(famDoc&&Array.isArray(famDoc.names)?famDoc.names:rank.slice(0,4)).filter(n=>BY[n]),c=famCount(names),tot=Object.keys(famV).length,who=Object.values(famV).map(v=>v.name).filter(Boolean);
 return`<div class="gl">Vote de la famille</div><div class="fam"><p><b>${tot?pl(tot,'vote','votes'):'Aucun vote pour l\'instant'}</b>${who.length?' · '+esc(who.slice(0,6).join(', '))+(who.length>6?'…':''):''}</p>${famBars(names,c,tot)}
 <button class="btn alt" data-a="famsend">${ic('share',18)} Envoyer le lien à la famille</button></div>${S.mode==='duo'?'':notifUI()}`}
async function famNew(rank){const id=rid(8),names=rank.slice(0,4);if(!db||!uid){famFallback(names,'off');return}
 try{await db.doc('famille/'+id).set({owner:uid,names,who:S.mode==='duo'?[meName(),pname()].join(' et '):(S.moi||''),at:Date.now()})}catch(e){console.warn('famille',e);famFallback(names,e&&e.code==='permission-denied'?'rules':'net');return}
 ses().fin.fam=id;lastDuo='';save();famSync();famInvite()}
/* v2.9 : si le vote en ligne est impossible (règles pas encore publiées, pas de réseau), on propose de demander l'avis par message */
const famMsg=names=>`On hésite pour le prénom de notre bébé ! Lequel tu préfères ?\n${names.map((n,i)=>`${i+1}. ${withNom(n)}${BY[n]&&BY[n].m?' (« '+BY[n].m+' »)':''}`).join('\n')}\nRéponds juste avec le numéro 🙂`;
function famFallback(names,why){const t=famMsg(names);
 sheet(`<h2 class="h1" style="margin-top:4px">Demandez l'avis par message</h2><p style="color:var(--t2)">${why==='rules'?'Le vote en ligne de la famille n\'est pas encore ouvert sur Petit Nom.':why==='off'?'Le vote en ligne a besoin d\'internet, et ce téléphone n\'est pas connecté.':'Le vote en ligne ne répond pas pour le moment.'} En attendant, envoie tes finalistes à tes proches : ils répondent avec le numéro de leur préféré.</p>
 <div class="fam-msg">${esc(t).replace(/\n/g,'<br>')}</div><button class="btn" data-a="fmshare">${ic('share',18)} Envoyer le message</button><div class="two" style="margin-top:10px"><a class="btn alt" href="https://wa.me/?text=${encodeURIComponent(t)}" target="_blank" rel="noopener">WhatsApp</a><button class="btn alt" data-a="fmcopy">Copier</button></div>`,
 el=>el.onclick=e=>{if(e.target.closest('[data-a=fmshare]'))shareText(t,'Message copié');if(e.target.closest('[data-a=fmcopy]'))copy(t,'Message copié')})}
function famInvite(){const id=famId();if(!id)return;const svg=qrSvg(APP_URL+'#vote-'+id);
 sheet(`<h2 class="h1" style="margin-top:4px">Faites voter la famille</h2><p style="color:var(--t2)">Envoie ce lien à tes proches, par WhatsApp ou par message. Ils choisissent leur préféré parmi vos finalistes, sans rien installer ni créer de compte.</p>${svg?`<div class="qr" style="width:170px">${svg}</div>`:''}<button class="btn" data-a="famshare">${ic('share',18)} Envoyer le lien</button><div class="two" style="margin-top:10px"><a class="btn alt" href="https://wa.me/?text=${encodeURIComponent(famText(id))}" target="_blank" rel="noopener">WhatsApp</a><button class="btn alt" data-a="famcopy">Copier le lien</button></div>`,
 el=>el.onclick=e=>{if(e.target.closest('[data-a=famshare]'))shareText(famText(id),'Lien copié');if(e.target.closest('[data-a=famcopy]'))copy(famText(id),'Lien copié')})}
/* Ouverture d'un lien #vote- : l'écran de vote d'un proche */
async function famVote(id){sheet(`<h2 class="h1" style="margin-top:4px">Un instant…</h2><p style="color:var(--t2)">On prépare le vote.</p>`);
 const ok=await dbReady;let d=null;if(ok){try{const sn=await db.doc('famille/'+id).get();d=sn.exists?sn.data():null}catch(e){}}
 if(!d||!Array.isArray(d.names)){sheet(ok?`<h2 class="h1" style="margin-top:4px">Vote introuvable</h2><p style="color:var(--t2)">Ce lien ne marche pas ou plus. Demande aux parents de te le renvoyer.</p>`:`<h2 class="h1" style="margin-top:4px">Pas de connexion</h2><p style="color:var(--t2)">Pour voter, il faut être connecté à internet. Rouvre ce lien dès que ton téléphone capte.</p>`);return}
 const names=d.names.filter(n=>BY[n]),who=String(d.who||'').slice(0,60);let mine=null;try{const v=await db.doc('famille/'+id+'/v/'+uid).get();if(v.exists)mine=v.data()}catch(e){}
 let pick=mine&&mine.pick||'';
 const hero=`<div class="fv-hero" aria-hidden="true">${ILL.shape('cloud',96,'var(--m-soft)','transform:scaleX(-1)')}${ILL.shape('heart',40,'var(--yes)')}${ILL.shape('star',26,'var(--star)')}${ILL.shape('cloud',76,'var(--f-soft)')}</div>`;
 const body=()=>`${hero}<p class="fv-kick">Un bébé arrive${who?' chez '+esc(who):''} !</p><h2 class="h1" style="margin-top:4px">Quel prénom préfères-tu&nbsp;?</h2><p style="color:var(--t2)">${who?esc(who)+(/ et /.test(who)?' hésitent':' hésite'):'Les parents hésitent'} entre ces ${names.length} prénoms. Touche ton préféré.</p>
  <div class="fam-pick">${names.map(n=>{const x=BY[n];return`<button class="card ${x.s}${pick===n?' on':''}" data-fp="${esc(n)}"><span class="badge">${sexLabel(x)}</span><span class="nm">${esc(n)}</span><span class="sens">${x.m?'« '+esc(x.m)+' »':''}</span></button>`}).join('')}</div>
  <div class="grp"><div class="fld"><label for="fvn">Ton prénom</label><input id="fvn" value="${esc(mine&&mine.name||S.moi||'')}" placeholder="Pour que les parents sachent" maxlength="30"></div></div>
  <button class="btn" data-a="fvsend" ${pick?'':'disabled'}>${mine?'Changer mon vote':'Envoyer mon vote'}</button>`;
 const done=()=>{sheet(`<h2 class="h1" style="margin-top:4px">Merci&nbsp;!</h2><p style="color:var(--t2)">Ton vote pour <b>${esc(pick)}</b> est envoyé aux parents. Tu peux le changer en rouvrant ce lien.</p><div id="fvres"></div><p class="note">Petit Nom aide les futurs parents à choisir un prénom, seuls ou à deux, gratuitement et sans compte.</p><button class="btn alt" data-a="fvdisc">Découvrir Petit Nom</button>`,el2=>el2.onclick=e2=>{if(e2.target.closest('[data-a=fvdisc]'))closeSheet()});
  try{const off=db.collection('famille/'+id+'/v').onSnapshot(sn=>{const el=$('#fvres');if(!el){off();return}const c={};names.forEach(n=>c[n]=0);sn.docs.forEach(x=>{const p=(x.data()||{}).pick;if(p in c)c[p]++});el.innerHTML=`<div class="gl">Les votes jusqu'ici</div>`+famBars(names,c,sn.docs.length)},()=>{})}catch(e){}};
 sheet(body(),el=>el.onclick=async e=>{const b=e.target.closest('[data-fp]');if(b){pick=b.dataset.fp;const nm=el.querySelector('#fvn').value;el.innerHTML=body();el.querySelector('#fvn').value=nm;return}
  if(e.target.closest('[data-a=fvsend]')&&pick){const nm=el.querySelector('#fvn').value.trim().slice(0,30);if(nm&&!S.moi){S.moi=nm;save()}
   try{await db.doc('famille/'+id+'/v/'+uid).set({pick,name:nm,at:Date.now()});done()}catch(e2){console.warn(e2);toast('Le vote n\'est pas parti, réessaie')}}})}
/* ---------- notifications (version hébergée, push.js + sw.js + functions/) ---------- */
/* v2.9 : en attendant les vraies notifications (serveur), alertes locales : le téléphone prévient tant que Petit Nom tourne en arrière-plan */
const LN='petitnom.alerte';
const lnOn=()=>'Notification' in window&&Notification.permission==='granted'&&localStorage.getItem(LN)==='1';
function localNotif(title,body){try{if(!lnOn()||document.visibilityState==='visible')return;navigator.serviceWorker&&navigator.serviceWorker.getRegistration().then(r=>{if(r)r.showNotification(title,{body,icon:'icons/icon-192.png',tag:'pn-match',renotify:true});else new Notification(title,{body})}).catch(()=>{})}catch(e){}}
let titleN=0;document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&titleN){titleN=0;document.title='Petit Nom'}});
function bumpTitle(n){if(document.visibilityState==='visible')return;titleN+=n;document.title='('+titleN+') Petit Nom'}
function localUI(){if(!HOSTED||S.mode!=='duo')return'';if(!('Notification' in window))return`<div class="gl">Alertes</div><div class="fam"><p><b>Être prévenu des prénoms communs</b><br>Sur iPhone, ajoute d'abord Petit Nom à l'écran d'accueil (Partager, puis « Sur l'écran d'accueil »), puis ouvre-le depuis son icône.</p></div>`;
 if(lnOn())return`<div class="gl">Alertes</div><div class="fam"><p><b>Alertes activées</b><br>Ce téléphone te prévient d'un nouveau prénom en commun tant que Petit Nom reste ouvert en arrière-plan. À ton retour, l'appli te dit aussi ce que tu as manqué.</p></div>`;
 if(Notification.permission==='denied')return`<div class="gl">Alertes</div><div class="fam"><p><b>Alertes refusées</b><br>Tu peux les autoriser dans les réglages du téléphone, rubrique Petit Nom.</p></div>`;
 return`<div class="gl">Alertes</div><div class="fam"><p><b>Être prévenu des prénoms communs</b><br>Quand l'autre parent dit oui au même prénom que toi, ton téléphone te prévient.</p><button class="btn" data-a="lnon">Activer les alertes</button></div>`}
async function lnEnable(){try{const p=await Notification.requestPermission();if(p==='granted'){localStorage.setItem(LN,'1');toast('Alertes activées')}else toast('Alertes non activées')}catch(e){toast('Alertes indisponibles ici')}render()}
function notifUI(){const P=window.PNPush;if(!P||!db||!HOSTED)return'';const st=P.state();if(st==='off')return localUI();
 const t={on:['Notifications activées','Tu seras prévenu à chaque nouveau match et à chaque vote de la famille.'],install:['Notifications','Sur iPhone, ajoute d\'abord Petit Nom à l\'écran d\'accueil (Partager, puis « Sur l\'écran d\'accueil »), puis ouvre-le depuis son icône.'],no:['Notifications','Ce navigateur ne sait pas recevoir de notifications.'],denied:['Notifications refusées','Tu peux les autoriser dans les réglages du téléphone, rubrique Petit Nom.'],ask:['Être prévenu des matchs','Reçois une notification quand l\'autre parent dit oui au même prénom, ou quand un proche vote.']}[st];
 return`<div class="gl">Notifications</div><div class="fam"><p><b>${t[0]}</b><br>${t[1]}</p>${st==='ask'?`<button class="btn" data-a="notifon">Activer les notifications</button>`:''}</div>`}
async function notifOn(){try{const ok=await window.PNPush.enable(db,uid,duoCode());toast(ok?'Notifications activées':'Notifications non activées')}catch(e){console.warn('push',e);toast('Impossible d\'activer les notifications ici')}render()}
async function connect(){const tm=setTimeout(()=>{if(dbState==='wait'){dbState='off';render()}},10000);
 try{if(window.claude?.use){db=await window.claude.use('db');const u=await window.claude.use('user');uid=u?await u.id():null}else if(window.PN_FB){const r=await fbConnect();db=r.db;uid=r.uid}}catch(e){console.warn('synchro',e);db=null}
 clearTimeout(tm);if(!db||!uid){db=null;dbState='off';dbOk(false);render();return}
 dbState='on';
 try{const sn=await db.collection('data/users/'+uid).doc('state-'+S.dev).get();if(sn.exists){const o=sn.data();const r=valid(JSON.parse(o.json));if(r&&(o.at||0)>(S.at||0)&&r.dev===S.dev){r.nom=S.nom||'';r.notes=S.notes||{};S=r;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}}}catch(e){}
 dbOk(true);startSync();famSync();try{window.PNPush&&window.PNPush.sync(db,uid,duoCode())}catch(e){}render()}

/* ---------- démarrage ---------- */
/* v2.9 : service worker pour tout le monde sur la version hébergée (hors ligne + notifications) ; jamais dans claude.ai */
/* v3.5 : secours si l'app semble vide : on oublie les copies gardées pour le hors-ligne et on recharge (la partie, elle, est gardée) */
async function hardReload(){try{if(window.caches)for(const k of await caches.keys())if(k.startsWith('petit-nom-'))await caches.delete(k)}catch(e){}
 try{if(navigator.serviceWorker)for(const r of await navigator.serviceWorker.getRegistrations())await r.update().catch(()=>{})}catch(e){}
 location.replace(location.pathname+'?r='+Date.now()+location.hash)}
function regSW(){try{if(HOSTED&&'serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(r=>{const L=[location.href.split('#')[0],...performance.getEntriesByType('resource').map(e=>e.name)].filter(u=>u.startsWith(location.origin)&&!/[?&]__/.test(u));r.active&&r.active.postMessage({cache:[...new Set(L),new URL('years.json',location.href).href]})}).catch(()=>{})}catch(e){}}
async function boot(){regSW();
 UI.stage='splash';UI.ready=false;UI.pct=4;UI.t0=Date.now();
 try{document.documentElement.className=(JSON.parse(localStorage.getItem(KEY))||{}).theme||''}catch(e){}
 if(document.documentElement.className==='auto')document.documentElement.className='';
 renderStage();
 const slow=setTimeout(()=>{UI.slow=true;spProgress()},12000);
 try{let res=null;try{res=await fetch('names.json?v=8')}catch(e){}if(!res||!res.ok)res=await fetch('names.json');if(!res.ok)throw new Error(res.status);
  const total=+res.headers.get('Content-Length')||990000;let txt;
  if(res.body&&res.body.getReader&&window.TextDecoder){const rd=res.body.getReader();const parts=[];let got=0;
  for(;;){const{done,value}=await rd.read();if(done)break;parts.push(value);got+=value.length;UI.pct=Math.min(96,got/total*100);spProgress()}
  const buf=new Uint8Array(got);let o=0;parts.forEach(p=>{buf.set(p,o);o+=p.length});txt=new TextDecoder().decode(buf)}
  else txt=await res.text();
  clearTimeout(slow);prep(JSON.parse(txt))}
 catch(e){clearTimeout(slow);console.error('names.json',e);UI.err=true;spProgress();hideIntro();return}
 let st=null;try{st=valid(JSON.parse(localStorage.getItem(KEY)))}catch(e){}
 try{S=st||blank();save()}catch(e){S=blank()}
 UI.pct=100;spProgress();
 const wait=Math.max(0,500-(Date.now()-UI.t0));
 setTimeout(()=>{UI.ready=true;hideIntro();
  if(/^#(code|vote)-/.test(location.hash)){UI.stage=null}
  try{render()}catch(e){console.error('render',e);try{S=blank();save();UI.stage='splash';render()}catch(e2){return crash(e2)}toast('Ta sauvegarde était abîmée, on repart de zéro.')}
  try{checkHash()}catch(e){console.error(e)}try{connect()}catch(e){console.error('connect',e)}},wait)}
function crash(e){console.error(e);try{document.getElementById('intro').remove()}catch(_){}const m=$('#mn');if(!m)return;m.innerHTML=`<div class="load"><div><div class="brand">Petit Nom</div><p>Oups, un souci empêche l'affichage.</p><button class="btn" id="rst" style="width:240px;margin:0 auto">Réinitialiser et relancer</button><p style="font-size:12px;opacity:.6;margin-top:12px">${esc(String(e&&e.message||e)).slice(0,160)}</p></div></div>`;$('#rst').onclick=()=>{try{localStorage.removeItem(KEY)}catch(_){}location.reload()}}
window.addEventListener('error',ev=>{if(!S)crash(ev.error||ev.message)});
boot();
}
