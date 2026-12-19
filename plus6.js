/* ================= iOS 16: Face ID, уведомления, Wi-Fi, Bluetooth, Аккумулятор ================= */
(function(){
'use strict';
const q=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const FACE='<svg viewBox="0 0 64 64"><path d="M8 22V14a6 6 0 0 1 6-6h8M42 8h8a6 6 0 0 1 6 6v8M56 42v8a6 6 0 0 1-6 6h-8M22 56h-8a6 6 0 0 1-6-6v-8"/><path d="M23 25v6M41 25v6M32 25v11h-3"/><path d="M23 44c5 4 13 4 18 0"/></svg>';
const CHECK='<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="23"/><path d="M21 33l8 8 15-17"/></svg>';
const phEl=q('#ph'),lockEl=q('#lock');

/* ---------- Face ID ---------- */
let fidBusy=false,fidAuthed=false;
function showFid(done){
  q('.fid-hud')?.remove();
  const h=document.createElement('div');h.className='fid-hud';
  h.innerHTML=`<div class="fid-face">${FACE}<i class="fid-scan"></i></div><div class="fid-label">Face ID</div>`;
  phEl.append(h);void h.offsetWidth;h.classList.add('on');
  setTimeout(()=>{
    if(!h.isConnected)return;
    h.querySelector('.fid-face').innerHTML=CHECK;
    h.classList.add('ok');h.querySelector('.fid-label').textContent='Face ID распознан';
    if(typeof hap==='function')hap(14);
    setTimeout(()=>{h.classList.remove('on');setTimeout(()=>h.remove(),220);done&&done()},340);
  },780);
}
const prevAdd=lockEl.classList.add;
lockEl.classList.add=function(...a){
  if(a.includes('off')&&!fidAuthed){
    const useFace=!!(S.fid&&!S.safeFace);
    if(useFace){
      if(S.pass&&!authed&&fidBusy)return;
      if(fidBusy)return;
      fidBusy=true;
      showFid(()=>{
        fidBusy=false;
        if(S.pass&&!authed){
          fidAuthed=true;authed=true;
          prevAdd.call(this,'off');
          authed=false;fidAuthed=false;
          if(typeof snd!=='undefined'&&snd.unl)snd.unl();
        }else{
          fidAuthed=true;prevAdd.call(this,'off');fidAuthed=false;
        }
      });
      return;
    }
  }
  return prevAdd.apply(this,a);
};

/* ---------- Центр уведомлений ---------- */
const ntsEl=q('#nts');
let ncRendering=false;
function appIcon(name){
  try{
    if(S.info&&S.info[name]&&S.info[name].icon)return `<img src="${S.info[name].icon}" alt="">`;
    if(/TrollStore/i.test(name)){const m=/src="([^"]+)"/.exec(APPS.ame[1]||'');if(m)return `<img src="${m[1]}" alt="">`}
    if(/Силео|Sileo/i.test(name))return APPS.store[1]||'С';
    if(/TikTok/i.test(name))return '♪';
  }catch(e){}
  return esc((name||'?').trim().charAt(0).toUpperCase());
}
function renderNC(){
  if(ncRendering||!ntsEl||ntsEl.style.display==='none')return;
  ncRendering=true;
  const d=new Date();
  const date=d.toLocaleDateString('ru',{weekday:'long',day:'numeric',month:'long'});
  const time=d.toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'});
  const items=(typeof log!=='undefined'&&Array.isArray(log))?log:[];
  let h=`<div class="nc-head"><small>${esc(date)}</small><b>${time}</b></div><div class="nc-bar"><span>Центр уведомлений</span>${items.length?'<button data-nclr="1">Очистить</button>':''}</div>`;
  if(!items.length)h+=`<div class="nc-empty"><svg viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2.2 2.2 0 0 0 4 0"/></svg>Новых уведомлений нет</div>`;
  else items.forEach(([a,b],i)=>{h+=`<div class="nc-card" style="animation-delay:${Math.min(i,6)*35}ms"><span class="nc-ico">${appIcon(a)}</span><div class="nc-main"><b>${esc(a)}<small>сейчас</small></b><p>${esc(b)}</p></div></div>`});
  h+='<div class="nc-hint">Смахните вверх, чтобы закрыть</div>';
  try{q('#nt')?.classList.remove('on')}catch(e){}
  ntsEl.innerHTML=h;
  ntsEl.querySelector('[data-nclr]')?.addEventListener('click',()=>{if(typeof log!=='undefined'&&Array.isArray(log))log.length=0;ncRendering=false;renderNC()});
  ncRendering=false;
}
if(ntsEl){
  new MutationObserver(()=>{
    const open=ntsEl.style.display!=='none';
    lockEl.classList.toggle('nc-open',open);
    if(open&&!ntsEl.querySelector('.nc-head'))renderNC();
  }).observe(ntsEl,{childList:true,attributes:true,attributeFilter:['style','class']});
  let ny=null;
  ntsEl.addEventListener('pointerdown',e=>{ny=e.clientY},{passive:true});
  ntsEl.addEventListener('pointerup',e=>{if(ny!=null&&ny-e.clientY>60){ntsEl.style.display='none';lockEl.classList.remove('nc-open')}ny=null},{passive:true});
}
})();

/* ================= iOS 16: Wi-Fi, Bluetooth, Аккумулятор ================= */
(function(){
'use strict';
const q=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const I={
 wifi:'<svg viewBox="0 0 24 24"><path d="M2.8 9.2a14.2 14.2 0 0 1 18.4 0M6 12.7a9.5 9.5 0 0 1 12 0M9.3 16.1a4.8 4.8 0 0 1 5.4 0"/><circle cx="12" cy="19.2" r="1.1" fill="currentColor" stroke="none"/></svg>',
 lock:'<svg class="lock" viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7"/></svg>',
 chk:'<span class="chk">✓</span>',
 chev:'<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',
 bt:'<svg viewBox="0 0 24 24"><path d="M7 7.5l10 9-5 4.5V3l5 4.5-10 9"/></svg>'
};
function wf(){S.wif=S.wif||{};if(S.wif.on===undefined)S.wif.on=true;if(!S.wif.net)S.wif.net='Дома';return S.wif}
function bt(){S.bt=S.bt||{};if(S.bt.on===undefined)S.bt.on=true;if(S.bt.dev===undefined)S.bt.dev='AirPods Pro';return S.bt}
function group(B,title){
  const g=document.createElement('div');g.className='setg';
  if(title){const h=document.createElement('div');h.className='setg-h';h.textContent=title;g.append(h)}
  const c=document.createElement('div');c.className='setg-card';g.append(c);B.append(g);return c;
}
function wrow(o){
  const r=document.createElement(o.onclick?'button':'div');r.className='wrow';
  r.innerHTML=(o.ico?`<span class="wrow-ico" style="background:${o.bg||'#8e8e93'}">${o.ico}</span>`:'')+
    `<span class="wrow-main"><b>${esc(o.title)}</b>${o.sub?`<small>${esc(o.sub)}</small>`:''}</span>`+
    (o.onToggle?`<i class="sw${o.on?' on':''}"></i>`:(o.right?`<span class="wrow-r">${o.right}</span>`:''));
  if(o.onclick)r.onclick=o.onclick;
  if(o.onToggle)r.onclick=()=>{o.change();const sw=r.querySelector('.sw');if(sw)sw.classList.toggle('on',!!o.get())};
  return r;
}
function foot(B,text){const p=document.createElement('div');p.className='wrow-note';p.style.marginTop='-10px';p.textContent=text;B.append(p)}

/* ---------- Wi-Fi ---------- */
const NETS=['Дома','MTS_5G','Beeline_WiFi','MGTS_Guest','KFC_Free'];
const WF_SVG='<svg class="wf" viewBox="0 0 24 24"><path d="M2.8 9.2a14.2 14.2 0 0 1 18.4 0M6 12.7a9.5 9.5 0 0 1 12 0M9.3 16.1a4.8 4.8 0 0 1 5.4 0"/><circle cx="12" cy="19.2" r="1.1" fill="currentColor" stroke="none"/></svg>';
function netRow(B,name,sel){
  const sec=(name!=='KFC_Free'&&name!=='MGTS_Guest');
  const right=(sec?I.lock:'')+`<span class="wfr">${WF_SVG.replace('class="wf"','class="wf'+(sel?'':' dim')+'"')}</span>`+(sel?I.chk:'');
  return wrow({title:name,right,onclick:()=>{const st=wf();st.net=name;st.on=true;save();renderWifi(B);if(typeof note==='function')note('Wi-Fi','Подключено к сети «'+name+'»')}});
}
function buildWifi(B){
  const st=wf();
  group(B,null).append(wrow({ico:I.wifi,bg:'#007aff',title:'Wi-Fi',onToggle:true,on:st.on,get:()=>st.on,change:()=>{st.on=!st.on;save();renderWifi(B)}}));
  if(!st.on){const p=document.createElement('div');p.className='wrow-note';p.style.marginTop='0';p.textContent='Wi-Fi выключен. Включите переключатель, чтобы увидеть доступные сети.';B.append(p);foot(B,'Список сетей и подключение — имитация внутри лаунчера.');return}
  if(!NETS.includes(st.net))st.net='Дома';
  group(B,'Моя сеть').append(netRow(B,st.net,true));
  const o=group(B,'Другие сети');NETS.filter(n=>n!==st.net).forEach(n=>o.append(netRow(B,n,false)));
  const p=group(B,'Параметры сети');
  const auto=wrow({title:'Автоподключение',right:'<i class="sw on"></i>'});
  auto.onclick=function(){this.querySelector('.sw').classList.toggle('on')};
  const priv=wrow({title:'Частный адрес Wi-Fi',right:'<i class="sw on"></i>'});
  priv.onclick=function(){this.querySelector('.sw').classList.toggle('on')};
  p.append(auto,priv);
  foot(B,'Список сетей и подключение — имитация внутри лаунчера.');
}
function renderWifi(B){[...B.children].slice(1).forEach(c=>c.remove());buildWifi(B)}

/* ---------- Bluetooth ---------- */
const DEVS=[{n:'AirPods Pro',d:'Наушники',s:'13:37:AB:CD:EF:01'},{n:'Apple Watch Series 8',d:'Часы',s:'13:37:AB:CD:EF:02'},{n:'JBL Flip 6',d:'Колонка',s:'13:37:AB:CD:EF:03'},{n:'Mi Band 7',d:'Фитнес-браслет',s:'13:37:AB:CD:EF:04'},{n:'Xbox Wireless Controller',d:'Геймпад',s:'13:37:AB:CD:EF:05'}];
function devRow(B,d,sel){
  const right=sel?'<span class="ok">Подключено</span>'+I.chk:I.chev;
  return wrow({title:d.n,sub:d.d,right,onclick:()=>{const st=bt();st.dev=d.n;st.on=true;save();renderBt(B);if(typeof note==='function')note('Bluetooth','Подключено: '+d.n)}});
}
function buildBt(B){
  const st=bt();if(!st.on)st.dev=st.dev||null;
  group(B,null).append(wrow({ico:I.bt,bg:'#007aff',title:'Bluetooth',onToggle:true,on:st.on,get:()=>st.on,change:()=>{st.on=!st.on;save();renderBt(B)}}));
  if(!st.on){const p=document.createElement('div');p.className='wrow-note';p.style.marginTop='0';p.textContent='Bluetooth выключен. Включите переключатель, чтобы увидеть устройства.';B.append(p);foot(B,'Список устройств и подключение — имитация внутри лаунчера.');return}
  const cur=DEVS.find(d=>d.n===st.dev)||DEVS[0];
  group(B,'Мои устройства').append(devRow(B,cur,true));
  const o=group(B,'Другие устройства');DEVS.filter(d=>d!==cur).forEach(d=>o.append(devRow(B,d,false)));
  foot(B,'Список устройств и подключение — имитация внутри лаунчера.');
}
function renderBt(B){[...B.children].slice(1).forEach(c=>c.remove());buildBt(B)}

/* ---------- подменяем страницы ---------- */
SP['Wi-Fi']=B=>buildWifi(B);
SP['Bluetooth']=B=>buildBt(B);

/* ---------- Аккумулятор: график ---------- */
const origBat=SP['Аккумулятор'];
SP['Аккумулятор']=B=>{
  origBat(B);
  const cur=Math.max(5,Math.min(100,(typeof bl!=='undefined'?bl:47)));
  const top=Math.min(100,cur+38),vals=Array.from({length:28},(_,i)=>Math.round(top-(top-cur)*Math.pow(i/27,1.7)));
  const wrap=document.createElement('div');wrap.className='batg';
  wrap.innerHTML=`<div class="batg-h"><b>Уровень заряда</b><small>Последние 24 часа</small></div><div class="batg-bars">${vals.map(v=>`<i class="${v<=20?'low':v<=40?'mid':''}" style="height:${Math.max(5,v)}%"></i>`).join('')}</div><div class="batg-x"><span>00</span><span>06</span><span>12</span><span>18</span><span>Сейчас</span></div>`;
  B.append(wrap);foot(B,'График активности — имитация для наглядности.');
};

/* ---------- подписи в главном списке настроек ---------- */
const setPrev=settings;
settings=p=>{
  setPrev(p);
  if(p==='Об устройстве'&&window.__tsVersion){
    const tv=window.__tsVersion(),B=q('#body');
    B&&B.querySelectorAll('.row').forEach(r=>{const e=r.lastChild;if(e&&e.tagName==='EM'&&/^iOS 16\.0/.test(e.textContent))e.textContent=tv.v+(tv.rolled?' (откат)':'')});
    return;
  }
  if(p)return;
  const B=q('#body');if(!B)return;
  const st=wf(),bs=bt();
  B.querySelectorAll('.row.nav').forEach(r=>{
    const n=r.querySelector('span')?.textContent?.trim(),v=r.querySelector('.val');if(!v)return;
    if(n==='Wi-Fi')v.textContent=st.on?st.net:'Выкл.';
    else if(n==='Bluetooth')v.textContent=bs.on?(bs.dev||'Вкл.'):'Выкл.';
  });
};
})();
