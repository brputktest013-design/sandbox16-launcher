/* ================= Силео 2.0 ================= */
(function(){
'use strict';
const q=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const PM={};const AU=['Havoc Team','Sileo Team','Сообщество Sileo'];
TW.forEach(([k,n,d])=>{const h=k.split('').reduce((a,c)=>a+c.charCodeAt(0),0);PM[k]={id:'com.sandbox.'+k,ver:'1.'+(1+h%8)+'.'+(h%7),author:AU[h%3],repo:'Havoc',size:14+h%96,long:d+'. Твик для iOS 16 (arm64e). Меняет интерфейс в этой имитации и никак не затрагивает настоящий iPhone.'}});window.__PM=PM;
if(!Array.isArray(S.srcs)||!S.srcs.length)S.srcs=[{n:'Havoc',u:'repo.havoc.local',c:TW.length},{n:'Сообщество Sileo',u:'community.sileo.local',c:0}];
S.srcs.forEach((s,i)=>{if(/\u041f\u0435\u0441\u043e\u0447\u043d\u0438\u0446/.test(s.n||''))s.n='Сообщество Sileo';if(s.u==='sandbox.community')s.u='community.sileo.local';if(s.u==='repo.ametist.local'||s.n==='Репозиторий Аметиста'||s.n==='Репозиторий TrollStore'){s.n='Havoc';s.u='repo.havoc.local'}else if(s.n==='TrollStore')s.n='Havoc';if(s.n==='Сообщество \u041f\u0435\u0441\u043e\u0447\u043d\u0438\u0446ы')s.n='Сообщество Sileo';if(typeof s.builtin!=='boolean')s.builtin=i===0;if(s.builtin)s.c=TW.length});
if(S.dn&&String(S.dn).indexOf('\u041f\u0435\u0441\u043e\u0447\u043d\u0438\u0446')>=0){S.dn='iPhone';save()}
if(!Array.isArray(S.q))S.q=[];
S.ccx=S.ccx||{};
const qItem=k=>S.q.find(x=>x.k==k);
const plural=(n,a,b,c)=>n%10==1&&n%100!=11?a:n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?b:c;
const ic={
home:'<svg viewBox="0 0 24 24"><path d="M3.5 11.2 12 3.6l8.5 7.6M5.8 9.8V20h12.4V9.8M9.8 20v-5.6h4.4V20"/></svg>',
src:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.6"/><path d="M3.4 12h17.2M12 3.4c-5.6 5.2-5.6 12 0 17.2M12 3.4c5.6 5.2 5.6 12 0 17.2"/></svg>',
pkg:'<svg viewBox="0 0 24 24"><path d="M4 7.4 12 3.2l8 4.2v9.2L12 20.8 4 16.6zM4 7.4l8 4.3 8-4.3M12 11.7v9.1M8.2 5.4l7.9 4.3"/></svg>',
search:'<svg viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.8"/><path d="M15.8 15.8 20.6 20.6"/></svg>',
refresh:'<svg viewBox="0 0 24 24"><path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3M19.5 4.2v4h-4"/></svg>',
check:'<svg viewBox="0 0 24 24"><path d="M5 12.6l4.4 4.4L19 7.4"/></svg>'
};
const tabs=[['home','Главная'],['src','Источники'],['pkg','Пакеты'],['search','Поиск']];
let root=null,view={t:'home'},hist=[],addSrc=false,srcBusy=false,srcErr='',toastT=0,job=0,detailScroll=0;
let consoleHTML=()=>'',doneHTML=()=>'',startInstall=()=>{};

function pkgRow(k){
  const t=TW.find(a=>a[0]==k),m=PM[k],inq=!!qItem(k),ins=!!S.t[k];
  const lab=inq?'В очереди':ins?'Убрать':'Получить';
  return `<div class="sil-pkg" data-k="${k}">${av(k,52)}<div class="sil-pt"><b>${esc(t[1])}</b><small>${esc(m.author)} · ${esc(m.repo)}</small><p>${esc(t[2])}</p></div><button class="sil-get${inq?' q':ins?' ins':''}" data-q="${k}">${lab}</button></div>`;
}
function headerHTML(){
  const v=view;
  if(v.t=='detail')return `<div><h1 style="font-size:22px">Пакет</h1></div><button class="sil-hbtn" data-back="1">‹ Назад</button>`;
  if(v.t=='cat')return `<div><h1>${esc(v.c||'Все пакеты')}</h1><div class="sil-sub">${(v.c?TW.filter(t=>CAT[t[0]]==v.c):TW).length} ${plural((v.c?TW.filter(t=>CAT[t[0]]==v.c):TW).length,'пакет','пакета','пакетов')}</div></div><button class="sil-hbtn" data-back="1">‹ Назад</button>`;
  if(v.t=='src')return `<div><h1>Источники</h1><div class="sil-sub">${S.srcs.length} ${plural(S.srcs.length,'репозиторий','репозитория','репозиториев')}</div></div><button class="sil-hbtn${srcBusy?' spin':''}" data-refresh="1">${ic.refresh}Обновить</button>`;
  if(v.t=='pkg')return `<div><h1>Пакеты</h1><div class="sil-sub">Установлено: ${TW.filter(t=>S.t[t[0]]).length}</div></div>`;
  if(v.t=='search')return `<div><h1>Поиск</h1></div>`;
  if(v.t=='console')return `<div><h1 style="font-size:22px">Установка</h1></div>`;
  if(v.t=='done')return `<div><h1 style="font-size:22px">Готово</h1></div>`;
  return `<div><h1><span class="sil-brand">Силео</span></h1><div class="sil-sub">Менеджер пакетов · iOS 16</div></div>`;
}
function homeHTML(){
  const feat=TW.slice(-3).reverse();
  let h='<div class="sil-feat">';
  feat.forEach(([k,n,d])=>{const c=AVC[k]||['#8b5cf6','#4c1d95'];h+=`<button class="sil-hero" data-k="${k}" style="background:linear-gradient(140deg,${c[0]},${c[1]})"><small>РЕКОМЕНДУЕМ</small><span>${esc(n)}</span><p>${esc(d)}</p><em>Открыть ›</em></button>`});
  h+='</div><div class="sil-dots"><i class="on"></i><i></i><i></i></div>';
  h+='<div class="sil-sec"><h4>Недавно обновлено</h4><button data-all="1">Все ›</button></div><div class="sil-list">';
  TW.slice(-8).reverse().forEach(t=>h+=pkgRow(t[0]));
  h+='</div><div class="sil-sec"><h4>Категории</h4></div><div class="sil-card">';
  const cols=['#7c3aed','#0a84ff','#34c759','#ff9f0a','#ff375f','#5e5ce6','#30b0c7','#af52de'];
  [...new Set(TW.map(t=>CAT[t[0]]))].forEach((c,i)=>{const n=TW.filter(t=>CAT[t[0]]==c).length;h+=`<button class="sil-cat" data-cat="${esc(c)}"><span class="sil-catico" style="background:${cols[i%cols.length]}">${esc(c[0])}</span><span class="sil-catn">${esc(c)}<small>${n} ${plural(n,'пакет','пакета','пакетов')}</small></span><i>›</i></button>`});
  h+='</div>';
  return h;
}
function sourcesHTML(){
  let h=`<div class="sil-card">`;
  if(S.srcs[1]&&/\u041f\u0435\u0441\u043e\u0447\u043d\u0438\u0446/.test(S.srcs[1].n||''))S.srcs[1].n='Сообщество Sileo';
  S.srcs.forEach((s,i)=>{const m=[['#8b5cf6','#4c1d95','◆'],['#38bdf8','#1d4ed8','☁']][i%2];const up=srcBusy?'Обновление…':(s.builtin?(s.c?`${s.c} ${plural(s.c,'пакет','пакета','пакетов')} · обновлён сейчас`:'0 пакетов · обновлён сейчас'):`${s.c} ${plural(s.c,'пакет','пакета','пакетов')} · только что добавлен`);
    h+=`<div class="sil-repo">${i>0?`<button class="sil-del" data-delrepo="${i}">Удалить</button>`:''}<span class="sil-repoic" style="background:linear-gradient(140deg,${m[0]},${m[1]})">${m[2]}</span><div class="sil-rpt"><b>${esc(s.n)}</b><small>${esc(s.u)}</small><small>${up}</small></div>${i==0?`<button class="sil-del" data-delrepo="${i}" hidden></button>`:''}</div>`});
  h+=`</div>`;
  h+=`<button class="sil-add" data-addsrc="1">＋ Добавить источник</button>`;
  if(addSrc){
    h+=`<div class="sil-addform"><input id="silSrcInput" placeholder="https://repo.example.com" autocomplete="off" spellcheck="false"><div class="sil-err">${esc(srcErr)}</div><div class="sil-formbtns"><button data-cancelsrc="1">Отмена</button><button class="pri" data-savesrc="1">Добавить</button></div></div>`;
  }
  h+=`<p style="font-size:12px;color:#8e8e93;line-height:1.45;padding:14px 4px 0">Силео берёт пакеты из подключённых репозиториев. В этой имитации репозитории работают локально: настоящие .deb-файлы не загружаются и не устанавливаются.</p>`;
  return h;
}
function unpackagesHTML(){
  const ins=TW.filter(t=>S.t[t[0]]);
  if(!ins.length)return `<div class="sil-empty"><i>▣</i><b>Нет установленных пакетов</b>Откройте «Главную» или «Поиск» и возьмите первый твик.</div>`;
  let h='<div class="sil-sec"><h4>Установленные</h4></div><div class="sil-list">';
  ins.forEach(t=>h+=pkgRow(t[0]));
  h+='</div>';
  h+=`<p style="font-size:12px;color:#8e8e93;padding:14px 4px 0">Пакеты установлены в /var/jb (имитация). После изменений перезапустите SpringBoard в TrollStore или в очереди.</p>`;
  return h;
}
function catHTML(){
  const list=view.c?TW.filter(t=>CAT[t[0]]==view.c):[...TW].reverse();
  let h='<div class="sil-list">';list.forEach(t=>h+=pkgRow(t[0]));h+='</div>';
  if(!list.length)h='<div class="sil-empty"><i>▢</i><b>Пока пусто</b></div>';
  return h;
}
function searchHTML(){
  return `<input id="silSearch" class="sil-search" placeholder="Пакеты, твики, категории" autocomplete="off" spellcheck="false"><div id="silRes"></div>`;
}
function searchUpdate(){
  const inpEl=q('#silSearch'),w=q('#silRes');if(!inpEl||!w)return;
  const v=inpEl.value.trim().toLowerCase();
  const list=TW.filter(t=>!v||(t[1]+' '+t[2]+' '+CAT[t[0]]+' '+PM[t[0]].author).toLowerCase().includes(v));
  if(!list.length){w.innerHTML=`<div class="sil-empty"><i>⌕</i><b>Ничего не найдено</b>Попробуйте другое название или категорию.</div>`;return}
  let h=`<div class="sil-hd">${v?`Найдено: ${list.length}`:'Все пакеты'}</div><div class="sil-list">`;
  list.slice(0,60).forEach(t=>h+=pkgRow(t[0]));
  h+='</div>';w.innerHTML=h;
}
function detailHTML(k){
  const t=TW.find(a=>a[0]==k),m=PM[k],inq=qItem(k),ins=!!S.t[k],c=AVC[k]||['#8b5cf6','#4c1d95'];
  let h=`<div class="sil-dhead">${av(k,88)}<div><h2>${esc(t[1])}</h2><small>${esc(m.author)}</small><small>${esc(m.repo)} · v${m.ver}</small></div></div>`;
  h+=`<button class="sil-mainbtn${inq?' q':ins?' rm':''}" data-q="${k}">${inq?'✓ В очереди':ins?'Убрать пакет':'Получить'}</button>`;
  h+=`<div class="sil-shots"><div class="sil-shot" style="background:linear-gradient(150deg,${c[0]},${c[1]})">${av(k,44)}<b>${esc(t[1])}</b><small>установлен в iOS 16</small></div><div class="sil-shot alt"><u></u><u></u><u></u><b>${esc(t[2])}</b><small>${esc(CAT[k])} · ${m.size} КБ</small></div></div>`;
  h+=`<p class="sil-desc">${esc(m.long)}</p>`;
  h+=`<div class="sil-hd">Сведения</div><div class="sil-card">`;
  [['Пакет',m.id],['Версия',m.ver],['Размер',m.size+' КБ'],['Раздел',CAT[k]],['Автор',m.author],['Репозиторий',m.repo],['Совместимость','iOS 16 · arm64e']].forEach(([a,b])=>h+=`<div class="sil-rowv"><span>${esc(a)}</span><b>${esc(b)}</b></div>`);
  h+=`</div>`;
  if(TS[k]?.length){
    h+=`<div class="sil-hd">Настройки</div><div class="sil-cs" id="silSet"></div>`;
  }
  h+=`<div class="sil-hd">Что нового</div><div class="sil-card sil-chg"><span class="sil-ver">Версия ${m.ver}</span><b>Плановое обновление</b><p>Обновлены ресурсы пакета, улучшена совместимость с iOS 16 и исправлены мелкие ошибки в настройках.</p></div>`;
  return h;
}
function ensureRoot(){const B=q('#body');if(!root||!root.isConnected){B.innerHTML='';root=el('div',B,{className:'sil'});bindRoot()}}
function render(keepScroll){
  ensureRoot();
  const old=root.querySelector('.sil-scroll');const prev=keepScroll&&old?old.scrollTop:0;
  root.innerHTML='';
  el('div',root,{className:'sil-head',innerHTML:headerHTML()});
  const dark=['console','done'].includes(view.t);
  const scroll=el('div',root,{className:'sil-scroll'+(view.t=='console'?' dark':view.t=='done'?' nopad':'')});
  if(view.t=='console'){scroll.innerHTML=consoleHTML()}
  else if(view.t=='done'){scroll.innerHTML=doneHTML()}
  else{scroll.innerHTML=view.t=='home'?homeHTML():view.t=='src'?sourcesHTML():view.t=='pkg'?unpackagesHTML():view.t=='search'?searchHTML():view.t=='cat'?catHTML():view.t=='detail'?detailHTML(view.k):'';}
  if(view.t=='detail')fillDetail(scroll);
  if(view.t=='search'){const si=q('#silSearch');searchUpdate();si&&si.focus({preventScroll:true})}
  if(view.t=='src'&&addSrc){const si=q('#silSrcInput');si&&setTimeout(()=>si.focus(),30)}
  if(S.q.length&&!dark){el('button',root,{className:'sil-qbar',innerHTML:`<span>Очередь<small>${S.q.length} ${plural(S.q.length,'пакет','пакета','пакетов')}</small></span><span>Подтвердить ›</span>`,'data-openq':'1'})}
  if(['home','src','pkg','search','cat'].includes(view.t)){
    const tb=el('div',root,{className:'sil-tabbar'});
    tabs.forEach(([id,n])=>{el('button',tb,{className:(view.t==id||(view.t=='cat'&&id=='home'))?'on':'',innerHTML:ic[id]+`<span>${n}</span>`,'data-tab':id})});
  }
  el('div',root,{className:'sil-toast'});
  scroll.scrollTop=view.t=='detail'?detailScroll:prev;
}
function fillDetail(scroll){
  const k=view.k,box=scroll.querySelector('#silSet');
  if(box&&TS[k]?.length){
    const redo=()=>{detailScroll=scroll.scrollTop;const b2=scroll.querySelector('#silSet');if(!b2)return;render(true)};
    TS[k].forEach(x=>box.append(ctl(k,x,redo)));
  }
}
function silToast(msg){
  if(!root)return;const t=root.querySelector('.sil-toast');if(!t)return;t.textContent=msg;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),1900);
}
function openQueue(){
  if(!S.q.length||!root)return;
  const ov=el('div',root,{className:'sil-ov'}),sheet=el('div',ov,{className:'sil-sheet'});
  let h='<div class="sil-grab"></div><h3>Очередь</h3>';
  S.q.forEach((x,i)=>{const t=TW.find(a=>a[0]==x.k);h+=`<div class="sil-qi">${av(x.k,44)}<div><b>${esc(t[1])}</b><small>${x.a=='i'?'Будет установлен':'Будет удалён'} · ${esc(PM[x.k].repo)}</small></div><button class="sil-qrm" data-qrm="${i}" aria-label="Убрать из очереди">✕</button></div>`});
  h+=`<button class="sil-mainbtn" data-qconfirm="1">Подтвердить</button><button class="sil-cancel" data-qclose="1">Отмена</button>`;
  sheet.innerHTML=h;
  ov.addEventListener('click',e=>{if(e.target===ov)ov.remove()});
  setTimeout(()=>ov.classList.add('show'),20);
}
function bindRoot(){
  root.addEventListener('click',e=>{
    const t=e.target.closest('[data-q],[data-tab],[data-back],[data-k],[data-cat],[data-all],[data-refresh],[data-openq],[data-delrepo],[data-addsrc],[data-savesrc],[data-cancelsrc],[data-qrm],[data-qclose],[data-qconfirm],[data-restr],[data-later]');
    if(!t)return;
    const d=t.dataset;
    if(d.q!=null){const k=d.q,q=qItem(k);if(q)S.q=S.q.filter(x=>x!=q);else S.q.push({k,a:S.t[k]?'r':'i'});save();detailScroll=view.t=='detail'?root.querySelector('.sil-scroll').scrollTop:0;render(true);return}
    if(d.tab){hist=[];view={t:d.tab};addSrc=false;srcErr='';render();return}
    if(d.back){view=hist.length?hist.pop():{t:'home'};render();return}
    if(d.k){if(view.t!='detail')hist.push({...view});view={t:'detail',k:d.k};detailScroll=0;render();return}
    if(d.cat){hist.push({...view});view={t:'cat',c:d.cat};render();return}
    if(d.all){hist.push({...view});view={t:'cat',c:null};render();return}
    if(d.refresh){if(srcBusy)return;srcBusy=true;render(true);setTimeout(()=>{srcBusy=false;S.srcs[0].c=TW.length;save();silToast('Источники обновлены');render(true)},1100);return}
    if(d.openq){openQueue();return}
    if(d.delrepo!=null){const i=+d.delrepo;if(i>0&&i<S.srcs.length){S.srcs.splice(i,1);save();render(true)}return}
    if(d.addsrc){addSrc=true;srcErr='';render(true);return}
    if(d.cancelsrc){addSrc=false;srcErr='';render(true);return}
    if(d.savesrc){const i=q('#silSrcInput'),v=(i?.value||'').trim().replace(/^https?:\/\//,'').replace(/\/$/,'');if(!/^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(v)){srcErr='Введите адрес репозитория, например repo.example.com';const er=root.querySelector('.sil-err');if(er)er.textContent=srcErr;return}if(S.srcs.some(s=>s.u==v)){srcErr='Этот источник уже подключён';const er=root.querySelector('.sil-err');if(er)er.textContent=srcErr;return}S.srcs.push({n:v.split('/')[0],u:v,c:0,builtin:false});save();addSrc=false;srcErr='';render(true);silToast('Источник добавлен');return}
    if(d.qrm!=null){S.q.splice(+d.qrm,1);save();root.querySelector('.sil-ov')?.remove();render(true);return}
    if(d.qclose){root.querySelector('.sil-ov')?.remove();return}
    if(d.qconfirm){startInstall();return}
    if(d.restr){root.querySelector('.sil-ov')?.remove();respring(()=>{});return}
    if(d.later){hist=[];view={t:'pkg'};render();return}
  });
  root.addEventListener('input',e=>{if(e.target.id=='silSearch')searchUpdate()});
}
shop=()=>{ensureRoot();const same=root.dataset.shop=='1';root.dataset.shop='1';if(!same){hist=[];view={t:'home'};addSrc=false;srcErr=''}render()};
window.__sil={
  render:()=>render(),
  toast:silToast,
  PM,qItem,plural,
  get root(){return root},get view(){return view},get job(){return job},set job(v){job=v},
  setConsole:f=>{consoleHTML=f},setDone:f=>{doneHTML=f},setStart:f=>{startInstall=f},
  setView:(v,keep)=>{view=v;if(keep)render(true);else render()},
  getHist:()=>hist,clearHist:()=>{hist=[]},
  closeOverlay:()=>{root&&root.querySelector('.sil-ov')?.remove()}
};
})();
