/* Обложки «ТОП 5»: общий рендер для оверлея и панели */
(function(){
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var MRU=['ЯНВАРЯ','ФЕВРАЛЯ','МАРТА','АПРЕЛЯ','МАЯ','ИЮНЯ','ИЮЛЯ','АВГУСТА','СЕНТЯБРЯ','ОКТЯБРЯ','НОЯБРЯ','ДЕКАБРЯ'];
var MRU1=['ЯНВАРЬ','ФЕВРАЛЬ','МАРТ','АПРЕЛЬ','МАЙ','ИЮНЬ','ИЮЛЬ','АВГУСТ','СЕНТЯБРЬ','ОКТЯБРЬ','НОЯБРЬ','ДЕКАБРЬ'];
var MEN=['JANUARY','FEBRUARY','MARCH','APRIL','MAY','JUNE','JULY','AUGUST','SEPTEMBER','OCTOBER','NOVEMBER','DECEMBER'];
var T={ru:{d:'ТОП ДНЯ',a:'ТОП СТРИМА',l:'ЛИДЕР',n:'ещё {n} — до ТОП-5',e:'Пока пусто'},en:{d:'TOP OF THE DAY',a:'TOP OF STREAM',l:'LEADER',n:'{n} more to enter TOP-5',e:'Nothing yet'},kk:{d:'КҮН ТОБЫ',a:'СТРИМ ТОПЫ',l:'КӨШБАСШЫ',n:'ТОП-5 үшін тағы {n}',e:'Әзірге бос'}};
function stars(n,t){var h='';for(var i=1;i<=t;i++)h+=i<=n?'★':'☆';return h}
function money(n,c){return Number(n).toLocaleString('ru-RU')+' '+c}
var LG={list:0,league:1,neonbar:1,pixel:0,emerald:1},POD={podium:1,sakura:1};
function title(per,lang,custom){if(custom)return custom;var L=T[lang]||T.ru,m=new Date(Date.now()+5*3600000).getUTCMonth();
 if(per==='day')return L.d;if(per==='month')return lang==='en'?'TOP '+MEN[m]:lang==='kk'?'АЙ ТОБЫ':'ТОП '+MRU[m];return L.a}
window.TopCover={tick:function(cover,list,cur,ttl,pv){var h='<div class="w tick tk-'+cover+'"><div class="ktr'+(pv?' kpv':'')+'"><span class="ktt">'+esc(ttl)+'</span>';(list||[]).forEach(function(d){h+='<span class="kti">'+esc(d.name)+' <b>'+money(d.total,cur||'₸')+'</b></span>'});return h+'</div></div>'},title:title,render:function(cover,top,need,cur,lang,ttl){
 var L=T[lang]||T.ru;top=top||[];cur=cur||'₸';ttl=ttl||L.a;
 var cls='w tp cv-'+cover;
 if(!top.length)return '<div class="'+cls+'"><div class="tph"><b>'+esc(ttl)+'</b></div><div class="tpf">'+L.e+'</div></div>';
 var max=top[0].total||1,st=function(d){return Math.max(1,Math.min(5,Math.round(d.total/max*5)))};
 var foot=need?'<div class="tpf">'+L.n.replace('{n}',money(need,cur))+'</div>':'';
 var h='<div class="'+cls+'"><div class="tph"><b>'+esc(ttl)+'</b><i>★★★★★</i></div>';
 function row(d,n,s){return '<div class="tpi"><span class="tpb">'+n+'</span><span class="tn2">'+esc(d.name)+'</span><span class="tst">'+stars(s,5)+'</span><b>'+money(d.total,cur)+'</b></div>'}
 if(POD[cover]){var order=[1,0,2];h+='<div class="pod">';
  order.forEach(function(i){var d=top[i];if(!d)return;h+='<div class="pdc q'+(i+1)+'"><div class="pdn">'+esc(d.name)+'</div><div class="pds">'+money(d.total,cur)+'</div><div class="pdb"><span>'+(i+1)+'</span></div></div>'});
  h+='</div>';top.slice(3).forEach(function(d,k){h+=row(d,k+4,st(d))});return h+foot+'</div>'}
 if(cover in LG){top.forEach(function(d,i){h+='<div class="tpi lg"><span class="tpb">'+(i+1)+'</span><div class="lm"><div class="tn2">'+esc(d.name)+'</div>'+(LG[cover]?'<div class="lb"><i style="width:'+Math.max(6,Math.round(d.total/max*100))+'%"></i></div>':'')+'</div><b>'+money(d.total,cur)+'</b></div>'});return h+foot+'</div>'}
 h+='<div class="tpl"><div class="tpr">'+L.l+' <span>'+stars(5,5)+'</span></div><div class="tpn">'+esc(top[0].name)+'</div><div class="tps">'+money(top[0].total,cur)+'</div></div>';
 top.slice(1).forEach(function(d,k){h+=row(d,k+2,st(d))});
 return h+foot+'</div>'}}})();
(function(){
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var T={ru:{s:'За сессию',w:'Победы',l:'Пор.',kd:'K/D',e:'Нет данных'},en:{s:'Session',w:'Wins',l:'Loss',kd:'K/D',e:'No data'},kk:{s:'Сессия',w:'Жеңіс',l:'Жеңіліс',kd:'K/D',e:'Дерек жоқ'}};
window.Faceit={render:function(d,lang,theme,opt){opt=opt||(d&&d.opt)||{};var L=T[lang]||T.ru,sk=opt.skin&&opt.skin!=='plate'?opt.skin:'',cls='w fc-w'+(sk?' fs-'+sk:(theme?' t-'+theme:'')),z=opt.z&&opt.z!==100?' style="zoom:'+(opt.z/100)+'"':'';
 var no=function(k){return opt[k]===false};
 if(!d||!d.on||d.error||d.locked)return '<div class="'+cls+'"'+z+'><div class="fc-n">FACEIT</div><div class="fc-s">'+esc(d&&d.error?d.error:L.e)+'</div></div>';
 var lv=Math.max(1,Math.min(10,Math.round(d.level)||1)),dl=Math.round(d.delta||0),sg=dl>0?'+'+dl:String(dl);
 var f=(d.form||[]).map(function(x){return '<i class="fc-d '+(x?'win':'loss')+'"></i>'}).join('');
 var mid=(no('n')?'':'<div class="fc-n">'+esc(d.nick)+'</div>')+(no('e')?'':'<div class="fc-e">'+Number(d.elo||0).toLocaleString('ru-RU')+' ELO <b class="'+(dl>0?'up':dl<0?'dn':'')+'">'+sg+'</b></div>');
 var row=(no('s')?'':'<div><small>'+L.s+'</small><b>'+d.wins+' / '+d.losses+'</b></div>')+(no('k')?'':'<div><small>'+L.kd+'</small><b>'+Number(d.kd||0).toFixed(2)+'</b></div>')+(no('f')?'':'<div class="fc-f">'+f+'</div>');
 return '<div class="'+cls+'"'+z+'><div class="fc-top"><span class="fc-b lv'+lv+'">'+lv+'</span>'+(mid?'<div class="fc-m">'+mid+'</div>':'')+'</div>'
 +(row?'<div class="fc-row">'+row+'</div>':'')+'</div>'}}})();

/* ===== Анимированные плашки: rain, pig, vault, van, atm. Общий код для оверлея и предпросмотра в панели ===== */
(function(){
var IDS={rain:1,pig:1,vault:1,van:1,atm:1},OUT=720;
var TX={ru:{h:'Донат получен',s:'Принято'},en:{h:'Donation received',s:'Received'},kk:{h:'Донат түсті',s:'Қабылданды'}};
function mk(cls,html,css){var e=document.createElement('div');e.className=cls;if(html)e.innerHTML=html;if(css)e.style.cssText=css;return e}
function rnd(seed){var s=seed;return function(){s=(s*16807)%2147483647;return (s-1)/2147483646}}
function note(c,css,cls){return '<i class="fn '+(cls||'')+'" style="'+css+'"><u><b>'+c+'</b></u></i>'}
function coin(c,css,cls){return '<i class="fc '+(cls||'')+'" style="'+css+'"><u><b>'+c+'</b></u></i>'}
var PIG='<svg class="pigs" viewBox="0 0 210 150" width="210" height="150"><g class="pg-tail"><path d="M30 78c-16-2-20-18-9-21 9-2 11 10 3 11-9 1-15-8-12-17" fill="none" stroke="#e0567f" stroke-width="6" stroke-linecap="round"/></g>'
+'<path d="M58 112v30h24v-24zM128 118v24h24v-32z" fill="#e0567f"/><path d="M76 114v30h24v-26zM112 118v26h24v-30z" fill="#f77fa3"/>'
+'<ellipse cx="102" cy="80" rx="76" ry="52" fill="#ff9dbb"/><path d="M34 98a76 52 0 0 0 138 0c-30 22-104 24-138 0z" fill="#f77fa3"/><ellipse cx="74" cy="50" rx="26" ry="10" fill="#ffc6d8" transform="rotate(-18 74 50)"/>'
+'<rect x="80" y="26" width="46" height="9" rx="4.5" fill="#7a1f43"/>'
+'<path d="M128 40c2-18 16-26 28-24 0 14-6 26-18 32z" fill="#e0567f"/>'
+'<rect x="158" y="64" width="34" height="38" rx="15" fill="#ffb9ce"/><ellipse cx="170" cy="83" rx="3.4" ry="6" fill="#b93763"/><ellipse cx="182" cy="83" rx="3.4" ry="6" fill="#b93763"/>'
+'<circle class="pg-eye" cx="146" cy="66" r="6" fill="#5b1533"/><path class="pg-joy" d="M137 69q9-13 18 0" fill="none" stroke="#5b1533" stroke-width="5" stroke-linecap="round"/><ellipse cx="136" cy="88" rx="10" ry="6" fill="#ff7299" opacity=".7"/></svg>';
var CAB='<svg class="cab" viewBox="0 0 134 168" width="134" height="168"><path d="M0 22h62c10 0 17 5 21 14l19 45 22 10c6 3 10 8 10 15v62H0z" fill="#262a33"/><path d="M0 22h62c10 0 17 5 21 14l2 5H0z" fill="#3a404d"/><path d="M18 42h42c5 0 8 2 10 7l14 34H18z" fill="#9fd8f2"/><path d="M34 42h14L36 83H22z" fill="#d8f2fd"/><path d="M8 98h100" stroke="#14161b" stroke-width="3"/><rect x="20" y="106" width="20" height="6" rx="3" fill="#8e96a6"/><rect x="0" y="128" width="134" height="10" fill="#ffc21a"/><path d="M6 138l10-10h12l-10 10zM34 138l10-10h12l-10 10zM62 138l10-10h12l-10 10zM90 138l10-10h12l-10 10z" fill="#14161b"/><rect x="118" y="100" width="16" height="20" rx="5" fill="#fff3bf"/><rect x="112" y="148" width="22" height="14" rx="4" fill="#6c7484"/></svg>';
var WHEEL='<svg viewBox="0 0 64 64" width="64" height="64"><circle cx="32" cy="32" r="31" fill="#111318"/><circle cx="32" cy="32" r="18" fill="#c9cfda"/><circle cx="32" cy="32" r="6" fill="#4a505d"/><g fill="#4a505d"><circle cx="32" cy="20" r="3"/><circle cx="43.4" cy="28.3" r="3"/><circle cx="39" cy="41.7" r="3"/><circle cx="25" cy="41.7" r="3"/><circle cx="20.6" cy="28.3" r="3"/></g></svg>';
var HELM=(function(){var s='';for(var i=0;i<5;i++)s+='<g transform="rotate('+i*72+' 70 70)"><rect x="65" y="8" width="10" height="56" rx="5" fill="#d7a83a"/><circle cx="70" cy="11" r="10" fill="#ffe08a" stroke="#8a5d12" stroke-width="2"/></g>';
 return '<svg viewBox="0 0 140 140" width="140" height="140"><circle cx="70" cy="70" r="44" fill="none" stroke="#b98a25" stroke-width="9"/>'+s+'<circle cx="70" cy="70" r="20" fill="#f6d365" stroke="#8a5d12" stroke-width="3"/><circle cx="70" cy="70" r="7" fill="#8a5d12"/></svg>'})();
var B={
 rain:function(m,c){var r=rnd(77),b='',f='',i;
  for(i=0;i<20;i++){var d=(i<12?r()*.9:1+r()*3.2);b+=note(c,'left:'+(-6+i*37%108)+'%;--d:'+d.toFixed(2)+'s;--t:'+(1.9+r()*1.3).toFixed(2)+'s;--s:'+(.6+r()*.5).toFixed(2)+';--sw:'+Math.round(-70+r()*140)+'px;--q:'+(.7+r()*.8).toFixed(2)+'s','fall'+(i<12?'':' loop'))}
  for(i=0;i<7;i++)f+=note(c,'left:'+(2+i*15)+'%;--d:'+(.1+r()*.7).toFixed(2)+'s;--t:'+(1.2+r()*.5).toFixed(2)+'s;--s:'+(1+r()*.35).toFixed(2)+';--sw:'+Math.round(-60+r()*120)+'px;--q:'+(.6+r()*.5).toFixed(2)+'s','fall');
  var pile=[[7,-9,.95],[20,6,1.1],[35,-4,1.0],[50,8,1.25],[64,-7,1.15],[79,5,1.35],[28,3,1.55],[57,-3,1.65]];
  pile.forEach(function(p,k){f+=note(c,'left:'+p[0]+'%;top:'+(k>5?-6:8)+'px;--rt:'+p[1]+'deg;--d:'+p[2]+'s','pile')});
  m.insertBefore(mk('fx-b',b),m.firstChild);m.appendChild(mk('fx-f',f));
  var x=m.querySelector('.in-box');['a','b'].forEach(function(k){x.insertBefore(mk('cr c'+k,c),x.firstChild)})},
 pig:function(m,c,o){var f='',i;for(i=0;i<5;i++)f+=coin(c,'--d:'+(.45+i*.26).toFixed(2)+'s;--x:'+[-90,70,-50,100,0][i]+'px','dropc');
  m.insertBefore(mk('fx-b','<div class="pig">'+PIG+'</div>'+f),m.firstChild);
  var s=m.querySelector('.sum'),full=s.textContent,n=Number(o.amount)||0;
  if(n>=5){s.textContent=(0).toLocaleString('ru-RU')+' '+c;for(i=1;i<=5;i++)(function(k){setTimeout(function(){s.textContent=k===5?full:Math.round(n*k/5).toLocaleString('ru-RU')+' '+c;s.classList.remove('tk');void s.offsetWidth;s.classList.add('tk')},450+(k-1)*260+330)})(i)}},
 vault:function(m,c){var f='',r=rnd(31),i,rv='<s></s><s></s><s></s><s></s><s></s><s></s>';
  for(i=0;i<12;i++){var a=-1+i*2/11;f+=coin(c,'--d:'+(1.22+r()*.25).toFixed(2)+'s;--x:'+Math.round(a*300)+'px;--h:'+Math.round(-70-r()*90)+'px;--e:'+Math.round(170+r()*60)+'px;--s:'+(.6+r()*.4).toFixed(2),'burst')}
  m.querySelector('.in-box').insertBefore(mk('rays'),m.querySelector('.in-box').firstChild);
  m.appendChild(mk('fx-f','<div class="dr r">'+rv+'</div><div class="dr l">'+rv+'<div class="helm">'+HELM+'</div></div><div class="seam"></div>'+f))},
 van:function(m,c){var f='',r=rnd(9),i;for(i=0;i<8;i++)f+=note(c,'--d:'+(.62+i*.07).toFixed(2)+'s;--x:'+Math.round(60+r()*260)+'px;--h:'+Math.round(-110-r()*80)+'px;--e:'+Math.round(140+r()*60)+'px;--s:'+(.55+r()*.3).toFixed(2)+';--q:'+(.5+r()*.4).toFixed(2)+'s','toss');
  m.insertBefore(mk('fx-b','<div class="beam"></div><div class="chas"></div>'+f),m.firstChild);
  m.appendChild(mk('fx-f',CAB+'<div class="bcn"></div><div class="whl w1">'+WHEEL+'</div><div class="whl w2">'+WHEEL+'</div><div class="whl w3">'+WHEEL+'</div><em class="pf p1"></em><em class="pf p2"></em><em class="pf p3"></em>'))},
 atm:function(m,c,o){var t=TX[o.lang]||TX.ru,x=m.querySelector('.in-box'),k=mk('clip');m.insertBefore(k,x);k.appendChild(x);
  x.insertBefore(mk('rh',t.h),x.firstChild);var am=x.querySelector('.amsg');x.insertBefore(mk('bcd'),am.nextSibling);
  m.insertBefore(mk('slot','<i></i>'),m.firstChild);m.appendChild(mk('stmp',t.s))}
};
window.AlertFX={has:function(t){return !!IDS[t]},out:function(t){return IDS[t]?OUT:450},
 dress:function(el,t,o){if(!IDS[t]||el.querySelector('.fx-m'))return;o=o||{};var c=o.cur||'₸',x=el.querySelector('.in-box'),m=mk('fx-m');el.classList.add('fx');if(c.length>1)el.classList.add('lc');
  var L=el.querySelector('.sum').textContent.length;if(L>11)el.style.setProperty('--fs',(11/L).toFixed(2));
  if(o.fit&&o.fit<620){el.style.width='620px';el.style.flex='none';el.style.zoom=(o.fit/620).toFixed(3)}
  el.insertBefore(m,x);m.appendChild(x);B[t](m,c,o)}};
})();
