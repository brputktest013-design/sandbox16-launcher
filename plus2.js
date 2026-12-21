/* ================= Силео 2.0 ================= */
(function(){
'use strict';
const q=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const PM={};const AU=['Havoc Team','Sileo Team','Сообщество Sileo'];
TW.forEach(([k,n,d])=>{const h=k.split('').reduce((a,c)=>a+c.charCodeAt(0),0);PM[k]={id:'com.sandbox.'+k,ver:'1.'+(1+h%8)+'.'+(h%7),author:AU[h%3],repo:'Havoc',size:14+h%96,long:d+'. Твик для iOS 18 (arm64e). Меняет интерфейс в этой имитации и никак не затрагивает настоящий iPhone.'}});window.__PM=PM;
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
const curOSLabel=()=>{try{const v=window.__tsVersion?window.__tsVersion().v:'iOS 16.0';return v.replace('iOS ','iOS ')}catch(e){return 'iOS 16'}};
const CAT_ICONS={
 'Шрифты':'<text x="12" y="17" text-anchor="middle" font-size="14" font-weight="800" font-family="Inter,Arial,sans-serif" fill="#fff">Aa</text>',
 'Экран блокировки':'<rect x="7" y="3" width="10" height="18" rx="2.6"/><path d="M12 7v5l3 2"/>',
 'Строка состояния':'<path d="M4 8h16M4 12h11M4 16h14"/><circle cx="18" cy="12" r="2" fill="currentColor" stroke="none"/>',
 'Рабочий стол':'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2" fill="currentColor" stroke="none"/>',
 'Пункт управления':'<rect x="3" y="4" width="18" height="6" rx="3"/><rect x="3" y="14" width="18" height="6" rx="3"/><circle cx="17" cy="7" r="1.8" fill="currentColor" stroke="none"/><circle cx="7" cy="17" r="1.8" fill="currentColor" stroke="none"/>',
 'Уведомления':'<path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
 'Клавиатура':'<rect x="2" y="6" width="20" height="12" rx="3"/><path d="M6 10h.1M10 10h.1M14 10h.1M18 10h.1M7 14h10"/>',
 'Система':'<circle cx="12" cy="12" r="3.4"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/>',
 'Приложения':'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 'Обои':'<rect x="2.5" y="4.5" width="19" height="15" rx="3"/><circle cx="8" cy="9.5" r="2"/><path d="M4 18l5.5-5.5 4 4 3-3 4.5 4.5"/>',
 'Темы':'<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-.5-1.5-.5-2.5 1-2 2.5-2h1.5c1.5 0 2.5-1 2.5-2.5C20 7 16 3 12 3z"/><circle cx="7.5" cy="10" r="1" fill="currentColor" stroke="none"/><circle cx="11" cy="6.5" r="1" fill="currentColor" stroke="none"/><circle cx="15.5" cy="8" r="1" fill="currentColor" stroke="none"/>',
 'Док':'<rect x="3" y="13" width="18" height="8" rx="3"/><rect x="6" y="15.5" width="4" height="3" rx="1" fill="currentColor" stroke="none"/><path d="M7.5 5v5M12 3.5v6.5M16.5 5v5"/>',
 'Значки':'<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.4" fill="currentColor" stroke="none"/>',
 'Анимации':'<path d="M5 17c4-1 6-4 7-8M19 7c-4 1-6 4-7 8"/><path d="M17 4l3 3-4 1M7 20l-3-3 4-1"/>'
};
const catIcon=c=>`<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${CAT_ICONS[c]||CAT_ICONS['Система']}</svg>`;
function headerHTML(){
  const v=view;
  if(v.t=='detail')return `<div><h1 style="font-size:22px">Пакет</h1></div><button class="sil-hbtn" data-back="1">‹ Назад</button>`;
  if(v.t=='cat')return `<div><h1>${esc(v.c||'Все пакеты')}</h1><div class="sil-sub">${(v.c?TW.filter(t=>CAT[t[0]]==v.c):TW).length} ${plural((v.c?TW.filter(t=>CAT[t[0]]==v.c):TW).length,'пакет','пакета','пакетов')}</div></div><button class="sil-hbtn" data-back="1">‹ Назад</button>`;
  if(v.t=='src')return `<div><h1>Источники</h1><div class="sil-sub">${S.srcs.length} ${plural(S.srcs.length,'репозиторий','репозитория','репозиториев')}</div></div><button class="sil-hbtn${srcBusy?' spin':''}" data-refresh="1">${ic.refresh}Обновить</button>`;
  if(v.t=='pkg')return `<div><h1>Пакеты</h1><div class="sil-sub">Установлено: ${TW.filter(t=>S.t[t[0]]).length}</div></div>`;
  if(v.t=='search')return `<div><h1>Поиск</h1></div>`;
  if(v.t=='console')return `<div><h1 style="font-size:22px">Установка</h1></div>`;
  if(v.t=='done')return `<div><h1 style="font-size:22px">Готово</h1></div>`;
  return `<div><div class="sil-htitle"><img class="sil-logo" src="data:image/png;base64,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" alt=""><h1><span class="sil-brand">Силео</span></h1></div><div class="sil-sub">Менеджер пакетов · ${curOSLabel()}</div></div>`;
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
  [...new Set(TW.map(t=>CAT[t[0]]))].forEach((c,i)=>{const n=TW.filter(t=>CAT[t[0]]==c).length;h+=`<button class="sil-cat" data-cat="${esc(c)}"><span class="sil-catico" style="background:${cols[i%cols.length]}">${catIcon(c)}</span><span class="sil-catn">${esc(c)}<small>${n} ${plural(n,'пакет','пакета','пакетов')}</small></span><i>›</i></button>`});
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
  h+=`<div class="sil-shots"><div class="sil-shot" style="background:linear-gradient(150deg,${c[0]},${c[1]})">${av(k,44)}<b>${esc(t[1])}</b><small>установлен в ${curOSLabel()}</small></div><div class="sil-shot alt"><u></u><u></u><u></u><b>${esc(t[2])}</b><small>${esc(CAT[k])} · ${m.size} КБ</small></div></div>`;
  h+=`<p class="sil-desc">${esc(m.long)}</p>`;
  if(k==='gravitation')h+=`<div class="gv-head">${'GRAVITATION'.split('').map((c,i)=>`<span style="--i:${i}">${c}</span>`).join('')}</div><div class="gv-notes"><p class="gv-warn"><b>Finger Gravity will disable page scrolling while icons are unhinged.</b><small>Finger Gravity отключит прокрутку страниц, пока значки отцеплены.</small></p><p class="gv-hint"><b>SHAKE YOUR DEVICE TO UNHINGE YOUR ICONS!</b><small>Встряхните устройство, чтобы отцепить значки. Без датчика используйте кнопку «Встряхнуть значки» в настройках твика или в меню рабочего стола (долгое нажатие).</small></p></div>`;
  h+=`<div class="sil-hd">Сведения</div><div class="sil-card">`;
  [['Пакет',m.id],['Версия',m.ver],['Размер',m.size+' КБ'],['Раздел',CAT[k]],['Автор',m.author],['Репозиторий',m.repo],['Совместимость',curOSLabel()+' · arm64e']].forEach(([a,b])=>h+=`<div class="sil-rowv"><span>${esc(a)}</span><b>${esc(b)}</b></div>`);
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
