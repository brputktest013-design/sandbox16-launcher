/* ================= приложения-джейлбрейки на экране «Домой» ================= */
(function(){
'use strict';
const q=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const A=__DOP_ASSETS__;
const SVP=p=>`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const I={
 gear:SVP('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>'),
 respring:SVP('<path d="M20 12a8 8 0 1 1-2.4-5.7M20 4.5v4h-4"/>'),
 userspace:SVP('<circle cx="12" cy="12" r="9"/><path d="M12 7.2a4.8 4.8 0 1 0 4.8 4.8M12 4.6v2.9h2.9"/>'),
 info:SVP('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.4"/>'),
 chev:'<svg class="jbd-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>',
 chevL:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>',
 chev2:'<svg class="jbd-chev2" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>',
 check2:'<svg class="jbd-check2" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.6 4.6L19 6.8"/></svg>',
 lockOpen:SVP('<rect x="4.5" y="10.5" width="15" height="10" rx="2.6"/><path d="M8 10.5V7.6a4 4 0 0 1 7.5-1.9"/>'),
 lockSlash:SVP('<path d="M8 10.5V7.8a4 4 0 0 1 6.9-2.7M3.5 3.5l17 17"/><rect x="5" y="10.5" width="14" height="10" rx="2.5"/>'),
 arrowRight:SVP('<path d="M4.5 12h15M13.5 6l6 6-6 6"/>'),
 check:SVP('<path d="m5 12.5 4.6 4.6L19 6.8"/>'),
 ex:SVP('<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.3M12 16.2v.3"/>'),
 shield:SVP('<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6z"/><path d="m8.7 12.2 2.3 2.3 4.3-4.6"/>'),
 rb:SVP('<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4.5v4h4"/><path d="M12 8v5l3 2"/>'),
 warn:SVP('<path d="M12 3.5 22 20H2z"/><path d="M12 9.5v5M12 17.2v.3"/>'),
 bolt:SVP('<path d="M13 2.5 4.5 13.5H11l-1 8L19.5 10H13z"/>'),
 share:SVP('<path d="M12 15V3.5M8 7l4-3.5L16 7"/><path d="M6.5 11H6a1.8 1.8 0 0 0-1.8 1.8v6A1.8 1.8 0 0 0 6 20.6h12a1.8 1.8 0 0 0 1.8-1.8v-6A1.8 1.8 0 0 0 18 11h-.5"/>'),
 code:SVP('<path d="M8.5 4.5h8l2.5 3v12h-13v-12z"/><path d="M9.5 12.5 8 14l1.5 1.5M14.5 12.5 16 14l-1.5 1.5M12.8 11.8l-1.6 4.4"/>'),
 chat:SVP('<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h8A2.5 2.5 0 0 1 17 6.5v4a2.5 2.5 0 0 1-2.5 2.5H10l-4 3v-3.2A2.5 2.5 0 0 1 4 10.5z"/><path d="M19 9.5a2 2 0 0 1 1 1.7v3.3a2 2 0 0 1-1.8 2l-.2 2-2.5-2"/>'),
 news:SVP('<path d="M5 5h12v14H6a1 1 0 0 1-1-1z"/><path d="M17 8h2v9.5a1.5 1.5 0 0 1-3 0V17H5"/><path d="M8 8.5h6M8 11.5h6M8 14.5h4"/>'),
 selOff:'<svg class="off" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
 selOn:'<svg class="on" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="m7.3 12.4 3.1 3.1 6.3-6.7" fill="none" stroke="#3a3a3c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};
const helixHTML=Array.from({length:10},(_,i)=>`<i class="t" style="left:${i*3}px;animation-delay:${(i*0.1).toFixed(1)}s"></i><i class="b" style="left:${i*3}px;animation-delay:${(i*0.1).toFixed(1)}s"></i>`).join('');
const JB_NAMES={'Dopamine 3':'dopamine3',SparseBox:'sparsebox','Аметист':'amethyst',Dopamine:'dopamine',Fugu15:'fugu15',palera1n:'palera1n',Serotonin:'serotonin',Bootstrap:'bootstrap',unc0ver:'unc0ver',Taurine:'taurine',checkra1n:'checkra1n'};
const jbName=n=>String(n||'').slice(0,12);
let curJbName='';
const toast=m=>note(curJbName||'Джейлбрейк',m);
const appIcon=name=>{const info=S.info&&S.info[name];return info&&info.icon?`<img src="${info.icon}" alt="">`:''};
let appJob=0;

/* темы и цвета взяты из оригинального Dopamine (Themes.plist) */
const DOP_THEMES=[['green','Dopamine'],['ellekit','ElleKit'],['blue','Deep Blue Sky'],['red','Blood Sky'],['purple','Desert Dusk']];
const MENU_COL={green:'rgba(63,63,63,.447)',ellekit:'rgba(97,12,113,.247)',blue:'rgba(12,37,113,.247)',red:'rgba(86,8,8,.373)',purple:'rgba(21,12,113,.31)'};
const WIN_COL={green:'rgba(76,76,76,.6)',ellekit:'rgba(9,4,10,.376)',blue:'rgba(5,5,10,.376)',red:'rgba(10,4,4,.376)',purple:'rgba(8,4,10,.376)'};
const APPCFG={
 dopamine3:{bg:'radial-gradient(90% 55% at 50% 0%,#0ea5e966,transparent 68%),linear-gradient(180deg,#071528,#02060d)',go:'linear-gradient(135deg,#0ea5e9,#6366f1)',goInk:'#fff',btn:'Джейлбрейк'},
 sparsebox:{bg:'radial-gradient(90% 50% at 50% 0%,#f9731666,transparent 66%),linear-gradient(180deg,#1a0b06,#000)',go:'linear-gradient(135deg,#f97316,#db2777)',goInk:'#fff',btn:'Запустить'},
 amethyst:{bg:'radial-gradient(90% 55% at 50% 0%,#7c3aed66,transparent 68%),linear-gradient(180deg,#12081f,#05020a)',go:'linear-gradient(135deg,#7c3aed,#a855f7)',goInk:'#fff',btn:'Джейлбрейк'},
 fugu15:{bg:'radial-gradient(95% 55% at 82% 0%,#3b82f666,transparent 64%),linear-gradient(180deg,#0a1026,#04060f)',go:'linear-gradient(135deg,#2563eb,#4338ca)',goInk:'#fff',btn:'Джейлбрейк'},
 palera1n:{light:true,bg:'linear-gradient(180deg,#f7f7fb 0%,#e9e9f0 100%)',go:'#0a84ff',goInk:'#fff',btn:'Запустить'},
 serotonin:{bg:'radial-gradient(85% 50% at 50% 0%,#4b556366,transparent 70%),linear-gradient(180deg,#12151c,#050608)',go:'linear-gradient(135deg,#374151,#111827)',goInk:'#fff',btn:'Джейлбрейк'},
 bootstrap:{light:true,bg:'linear-gradient(180deg,#f2f2f7,#e3e3eb)',go:'#007aff',goInk:'#fff',btn:'Установить'},
 unc0ver:{bg:'radial-gradient(90% 50% at 50% 0%,#1d4ed855,transparent 66%),linear-gradient(180deg,#0b0b0e,#000)',go:'linear-gradient(135deg,#2563eb,#1d4ed8)',goInk:'#fff',btn:'Джейлбрейк'},
 taurine:{bg:'radial-gradient(90% 50% at 50% 0%,#38bdf855,transparent 66%),linear-gradient(180deg,#0b2545,#04101d)',go:'linear-gradient(135deg,#38bdf8,#0284c7)',goInk:'#04202f',btn:'Джейлбрейк'},
 checkra1n:{bg:'#000',go:'linear-gradient(135deg,#4b5563,#111827)',goInk:'#fff',btn:'Запустить'}
};
const dopPrefs=()=>{S.dop=Object.assign({theme:'green',verbose:false,pkgs:null,jit:true,idl:false},S.dop||{});if(!A.bg[S.dop.theme])S.dop.theme='green';return S.dop};
const dopThemeName=k=>{const t=DOP_THEMES.find(x=>x[0]===k);return t?t[1]:'Dopamine'};
const dopRootStyle=p=>{const k=A.bg[p.theme]?p.theme:'green';return `background-image:url(${A.bg[k]});--jbd-menu:${MENU_COL[k]};--jbd-window:${WIN_COL[k]}`};
const dopHead=d=>`<div class="jbd-head"><img src="${A.logo}" alt="Dopamine"><div class="jbd-s1">${esc(d.support)} (arm64e)</div><div class="jbd-s2">Сделано opa334, évelyne</div></div>`;
const exploitName=d=>d.cur.k==='18.0'?'DarkSword':d.cur.k==='16.0'?'kfd':d.cur.k==='15.4.1'?'Smith':d.cur.k.indexOf('15')===0?'PhysPuppet':'Landa';
const REAL_DEL_MSG='Удаление джейлбрейка приведёт к удалению всех файлов, связанных с джейлбрейком, но все обычные приложения, файлы и данные будут сохранены. Вы уверены, что хотите продолжить? Вы не сможете отменить это действие.';
const REAL_HIDE_MSG='Нажимая "Удаление джейлбрейка", все файлы, связанные с джейлбрейком, будут удалены до следующего джейлбрейка. Все обычные приложения, файлы и данные будут сохранены. Вы уверены, что хотите продолжить? Вы не сможете отменить это действие.';
const CREDITS={
 dev:[['opa334','https://infosec.exchange/@opa334'],['kok3shidoll','https://github.com/kok3shidoll'],['Alfie','https://x.com/alfiecg_dev'],['Clarity','https://x.com/imnotclarity'],['staturnz','https://x.com/staturnzdev'],['wh1te4ever','https://x.com/wh1te4ever']],
 ui:[['tomt000','https://twitter.com/tomt000'],['sourcelocation','https://twitter.com/sourceloc'],['xerus','https://twitter.com/xerusdesign']],
 thanks:['Fugu15','Fugu15_Rootful','Pinauten GmbH','tihmstar','oct0xor','kucher1n','bzvr_','Op. Triangulation','GTIG/Coruna','htimesnine','felix-pb','John Aakerblom','potmdehex','_simo36','0x7ff','évelyne','sk8ingDuck','Dhinak G','Capt Inc','Nick Chan','Sam Bingner','Procursus','roothideDev','Amy While','Adam Demasi','Trenchant /s']
};

function goRollback(){open_('ame','TrollStore');setTimeout(()=>{if(window.__tsTab)window.__tsTab('rb')},40)}

function showAlert(o){
  const app=q('#app');if(!app)return;
  const old=app.querySelector('.jbal');if(old)old.remove();
  const w=document.createElement('div');w.className='jbal';
  w.innerHTML=`<div class="jbal-box"><h4>${esc(o.title)}</h4><p>${esc(o.msg)}</p><div class="jbal-btns"><button data-cancel="1">${esc(o.cancel||'Отмена')}</button><button class="${o.danger?'danger':''}" data-ok="1">${esc(o.ok||'ОК')}</button></div></div>`;
  app.append(w);
  const close=()=>w.remove();
  w.querySelector('[data-cancel]').onclick=()=>{close();if(o.onCancel)o.onCancel()};
  w.querySelector('[data-ok]').onclick=()=>{close();if(o.onOk)o.onOk()};
}
function confirmDelete(title,msg,onCancel){showAlert({title:title,msg:msg,cancel:'Отмена',ok:'Продолжить',danger:true,onOk:()=>deleteActiveJb(),onCancel:onCancel})}
function deleteActiveJb(){
  respring(()=>{S.jb=false;S.jbn=null;S.t={};S.safe=false;S.tsave=null;save();setTimeout(()=>toast('Джейлбрейк удалён · Sileo и твики убраны'),700)});
}
function respringWithFade(msg){
  const f=q('#body .jbd-fade');if(f)f.classList.add('on');
  setTimeout(()=>{respring(()=>setTimeout(()=>{if(msg)toast(msg)},700))},520);
}

/* ---------- открытие приложения-джейлбрейка ---------- */
function renderMain(name,keepRetry){
  const id=JB_NAMES[name],d=window.__tsAppData(id);if(!d)return;
  const app=q('#app'),B=q('#body');if(!B)return;
  ++appJob;curJbName=name;
  if(!keepRetry)window.__jbRetry=false;
  app.dataset.a='ame';app.classList.add('jbapp-on');
  const bar=q('#bar');if(bar)bar.classList.remove('noind');
  if(id==='dopamine'||id==='dopamine3')renderDopMain(name,d);
  else if(id==='checkra1n')renderCrMain(name,d);
  else renderGenMain(name,d,APPCFG[id]||{});
}

/* ---------- Dopamine: главный экран ---------- */
function renderDopMain(name,d){
  const p=dopPrefs(),B=q('#body');if(!B)return;
  const ok=d.compat,isJb=d.jb,other=isJb&&d.active!==d.id;
  let label='Джейлбрейк',icon=I.lockOpen,disabled=false;
  if(!ok){label='Не поддерживается';icon=I.lockSlash;disabled=true}
  else if(isJb){label='Джейлбрейк выполнен';icon=I.lockOpen;disabled=true}
  let extra='';
  if(other)extra=`<div class="jbd-rbwrap"><button class="jbd-rb" data-dop="delother">${I.warn}<span>Удалить активный джейлбрейк</span></button></div>`;
  else if(!ok&&!isJb)extra=`<div class="jbd-rbwrap"><button class="jbd-rb" data-rbgo="1">${I.rb}<span>Доступ через откат iOS</span></button></div>`;
  B.innerHTML=`<div class="jbd" style="${dopRootStyle(p)}">
   <div class="jbd-main">
    ${dopHead(d)}
    <div class="jbd-menu">
     <button class="jbd-mi" data-dop="settings">${I.gear}<span>Настройки</span>${I.chev}</button>
     <button class="jbd-mi" data-dop="respring"${isJb?'':' disabled'}>${I.respring}<span>Перезапустить SpringBoard</span></button>
     <button class="jbd-mi" data-dop="reboot"${isJb?'':' disabled'}>${I.userspace}<span>Перезагрузить Userspace</span></button>
     <button class="jbd-mi" data-dop="credits">${I.info}<span>Благодарности</span>${I.chev}</button>
    </div>
    <div class="jbd-bottom">${extra}<button class="jbd-go" data-dop="jail"${disabled?' disabled':''}>${icon}<span>${label}</span></button></div>
   </div>
   <div class="jbd-fade"></div>
  </div>`;
  B.scrollTop=0;
  const on=(k,fn)=>{const b=B.querySelector(`[data-dop="${k}"]`);if(b)b.onclick=()=>fn(b)};
  on('settings',()=>renderDopSettings(name));
  on('credits',()=>renderDopCredits(name));
  on('respring',()=>respringWithFade('SpringBoard перезапущен'));
  on('reboot',()=>respringWithFade('Userspace перезагружен'));
  on('jail',()=>{const r=window.__jbRetry;window.__jbRetry=false;renderRun(name,r)});
  on('delother',()=>confirmDelete('Удалить активный джейлбрейк?',`Сейчас активен джейлбрейк «${d.activeName}». Он будет удалён вместе с Sileo и твиками.`));
  const rb=B.querySelector('[data-rbgo]');if(rb)rb.onclick=goRollback;
}

/* ---------- модальная карточка как в DONavigationController ---------- */
function modalHTML(p,title,back,body){
  return `<div class="jbd" style="${dopRootStyle(p)}">
   <div class="jbd-dim"></div>
   <div class="jbd-modal">
    <div class="jbd-mhead"><button class="jbd-back" data-back="1" aria-label="Назад">${I.chevL}</button><b>${esc(title)}</b></div>
    <div class="jbd-mbody">${body}</div>
   </div>
   <div class="jbd-fade"></div>
  </div>`;
}

function renderDopSettings(name){
  const d=window.__tsAppData(JB_NAMES[name]);if(!d)return;
  const p=dopPrefs(),act=d.active===d.id&&d.jb,other=d.jb&&!act,B=q('#body');if(!B)return;
  ++appJob;
  const exp=exploitName(d),inj=!(S.opt&&S.opt.inj===false);
  const sw=(k,on)=>`<button class="jbd-sw2${on?' on':''}" data-k="${k}" aria-label="Переключатель"></button>`;
  let html=`<div class="jbd-sec">Эксплоиты</div>
   <div class="jbd-grp">
    <div class="jbd-row"><span>Эксплоит Ядра</span><em>${esc(exp)}</em></div>
    <div class="jbd-row"><span>Обход PPL</span><em>${esc(exp)}</em></div>
   </div>
   <div class="jbd-sec">Настройки джейлбрейка</div>
   <div class="jbd-grp">
    <div class="jbd-row"><span>Внедрение твиков</span>${sw('inj',inj)}</div>
    <div class="jbd-row"><span>Расширенные логи</span>${sw('verbose',p.verbose)}</div>
    <div class="jbd-row"><span>iDownload (Терминал разработчика)</span>${sw('idl',p.idl)}</div>
    <div class="jbd-row"><span>Разрешить JIT в приложениях</span>${sw('jit',p.jit)}</div>
   </div>
   <div class="jbd-sec">Действия</div>
   <div class="jbd-grp">
    ${act?`<div class="jbd-row"><span>Безопасный режим<small>${d.safe?'Включён — твики отключены':'Отключает твики без удаления джейлбрейка'}</small></span>${sw('safe',d.safe)}</div>`:''}
    <div class="jbd-row tap" data-a="refresh"><span>Обновить приложения джейлбрейка</span>${I.chev2}</div>
    <div class="jbd-row tap" data-a="reinst"><span>Переустановить менеджеры пакетов</span>${I.chev2}</div>
    ${(act||other)?`<div class="jbd-row tap danger" data-a="del"><span>Удалить джейлбрейк</span></div>`:''}
   </div>
   <div class="jbd-sec">Кастомизация</div>
   <div class="jbd-grp">
    <div class="jbd-row tap" data-a="themes"><span>Темы</span><em>${esc(dopThemeName(p.theme))}</em>${I.chev2}</div>
   </div>
   <div class="jbd-note">Джейлбрейк, Sileo и твики работают только внутри этого лаунчера. Реальный iPhone не изменяется.</div>`;
  B.innerHTML=modalHTML(p,'Настройки',null,html);B.scrollTop=0;
  B.querySelector('[data-back]').onclick=()=>renderMain(name);
  B.querySelectorAll('[data-k]').forEach(btn=>btn.onclick=()=>{
    const k=btn.dataset.k;
    if(k==='inj'){
      S.opt=Object.assign({inj:true,log:true},S.opt||{});S.opt.inj=!inj;save();
      renderDopSettings(name);
      showAlert({title:'Перезагрузите Userspace',msg:'Чтобы изменения вступили в силу, нужно перезагрузить Userspace. Перезагрузить сейчас?',cancel:'Потом',ok:'Сейчас',onOk:()=>respringWithFade()});
    }else if(k==='verbose'){p.verbose=!p.verbose;save();renderDopSettings(name)}
    else if(k==='idl'){p.idl=!p.idl;save();renderDopSettings(name)}
    else if(k==='jit'){p.jit=!p.jit;save();renderDopSettings(name)}
    else if(k==='safe'){
      renderMain(name);
      if(d.safe)respring(()=>{S.t=S.tsave||{};S.safe=false;S.tsave=null;save();setTimeout(()=>toast('Безопасный режим выключен. Твики снова активны.'),700)});
      else respring(()=>{S.tsave={...S.t};S.t={};S.safe=true;save();setTimeout(()=>toast('Включён безопасный режим. Твики отключены.'),700)});
    }
  });
  B.querySelectorAll('[data-a]').forEach(r=>r.onclick=()=>{
    const a=r.dataset.a;
    if(a==='themes')renderDopThemes(name);
    else if(a==='refresh')toast('Приложения джейлбрейка обновлены · имитация');
    else if(a==='reinst'){p.pkgs=null;save();toast('Менеджеры пакетов будут выбраны при следующем запуске')}
    else if(a==='del'){
      const cancel=()=>renderDopSettings(name);
      if(act)confirmDelete('Удаление джейлбрейка',REAL_DEL_MSG,cancel);
      else confirmDelete('Удаление джейлбрейка',`Сейчас активен джейлбрейк «${d.activeName}». Он будет удалён вместе с Sileo и твиками.`,cancel);
    }
  });
}

function renderDopThemes(name){
  const d=window.__tsAppData(JB_NAMES[name]);if(!d)return;
  const p=dopPrefs(),B=q('#body');if(!B)return;
  ++appJob;
  const html=DOP_THEMES.map(([k,n])=>`<div class="jbd-grp" style="margin-bottom:8px"><div class="jbd-row tap" data-theme="${k}"><span>${esc(n)}</span>${p.theme===k?I.check2:''}</div></div>`).join('');
  B.innerHTML=modalHTML(p,'Темы',null,`<div style="height:6px"></div>${html}`);B.scrollTop=0;
  B.querySelector('[data-back]').onclick=()=>renderDopSettings(name);
  B.querySelectorAll('[data-theme]').forEach(r=>r.onclick=()=>{p.theme=r.dataset.theme;save();renderDopSettings(name)});
}

function renderDopCredits(name){
  const d=window.__tsAppData(JB_NAMES[name]),p=dopPrefs(),B=q('#body');if(!B||!d)return;
  ++appJob;
  const crItem=(n)=>`<button class="jbd-cr" data-cr="${esc(n)}"><span>${esc(n)}</span>${I.chev2}</button>`;
  let html=`<div style="height:6px"></div>
   <button class="jbd-link" data-link="src">${I.code}<span>Исходный код</span></button>
   <button class="jbd-link" data-link="discord">${I.chat}<span>Discord</span></button>
   <button class="jbd-link" data-link="lic">${I.news}<span>Лицензия</span></button>
   <div class="jbd-sec">Разработчики</div>
   <div class="jbd-crgrid">${CREDITS.dev.map(x=>crItem(x[0])).join('')}</div>
   <div class="jbd-sec">Интерфейс и дизайн</div>
   <div class="jbd-crgrid">${CREDITS.ui.map(x=>crItem(x[0])).join('')}</div>
   <div class="jbd-sec">Благодарности</div>
   <div class="jbd-crgrid">${CREDITS.thanks.map(crItem).join('')}</div>
   <div class="jbd-note">В реальном приложении ссылки открываются в браузере. Здесь это имитация.</div>`;
  B.innerHTML=modalHTML(p,`Dopamine ${d.ver} — Благодарности`,null,html);B.scrollTop=0;
  B.querySelector('[data-back]').onclick=()=>renderMain(name);
  B.querySelectorAll('[data-link],[data-cr]').forEach(b=>b.onclick=()=>toast('В реальном приложении откроется ссылка · имитация'));
}

/* ---------- остальные приложения-джейлбрейки ---------- */
function renderGenMain(name,d,cfg){
  const B=q('#body');if(!B)return;
  ++appJob;
  const img=appIcon(name),isAct=d.active===d.id&&d.jb,other=d.jb&&!isAct,ok=d.compat;
  const state=isAct?(d.safe?'Безопасный режим':'Джейлбрейк активен'):!ok?'Недоступно на '+d.cur.v:other?'Активен другой джейлбрейк':'Не выполнен';
  const stCls=isAct&&!d.safe?'ok':(!ok||other||(isAct&&d.safe))?'warn':'';
  let h=`<div class="jbg${cfg.light?' light':''}" style="background:${cfg.bg};--go:${cfg.go};--goInk:${cfg.goInk}">`+
    `<div class="jbg-head">${img?`<div class="jbg-ava">${img}</div>`:''}<h1>${esc(d.name)}</h1><p>v${esc(d.ver)} · ${esc(d.kind)}</p></div>`+
    `<div class="jbg-card">`+
      `<div class="jbg-row"><span>Устройство</span><em>${(d.id==='palera1n'||d.id==='checkra1n')?'iPhone 8 (имитация)':'iPhone 14 Pro'}</em></div>`+
      `<div class="jbg-row"><span>Система</span><em>${esc(d.cur.v)} (${esc(d.cur.b)})${d.rolled?' · откат':''}</em></div>`+
      `<div class="jbg-row"><span>Эксплойт</span><em>${esc(d.exploits.join(' · '))}</em></div>`+
      `<div class="jbg-row"><span>Состояние</span><em class="${stCls}">${esc(state)}</em></div>`+
    `</div>`;
  if(d.id==='palera1n'||d.id==='checkra1n')h+=`<div class="jbg-warn">${I.shield}<span><b>Только для iPhone 8, 8 Plus и X</b><small>На iPhone 14 Pro checkm8 не работает. Здесь ${esc(d.name)} запускается в режиме имитации iPhone 8.</small></span></div>`;
  if(!ok&&!isAct)h+=`<div class="jbg-warn">${I.lockSlash}<span><b>Нужен откат iOS</b><small>${esc(d.name)} работает на ${esc(d.support)}. Сейчас установлена ${esc(d.cur.v)}. Откатитесь на ${d.fw.map(k=>'iOS '+k).join(' или ')} — и метод станет доступен.</small></span></div>`;
  if(other)h+=`<div class="jbg-warn">${I.warn}<span><b>Уже активен «${esc(d.activeName)}»</b><small>Два джейлбрейка одновременно не ставятся. Удалите активный джейлбрейк, чтобы запустить ${esc(d.name)}.</small></span></div>`;
  if(isAct&&d.safe)h+=`<div class="jbg-warn">${I.warn}<span><b>Безопасный режим</b><small>Твики отключены, джейлбрейк и Sileo продолжают работать.</small></span></div>`;
  h+=`<div class="jbg-sp"></div>`;
  if(isAct){
    h+=`<button class="jbg-go" disabled>${I.lockOpen}Джейлбрейк выполнен</button>`;
    if(d.safe)h+=`<button class="jbg-go sec" data-g="unsafe">${I.shield}Выйти из безопасного режима</button>`;
    h+=`<button class="jbg-go sec" data-g="respring">${I.respring}Перезапустить SpringBoard</button>`;
    if(!d.safe)h+=`<button class="jbg-go sec" data-g="safe">${I.warn}Безопасный режим</button>`;
    h+=`<button class="jbg-go sec danger" data-g="del">Удалить джейлбрейк</button>`;
  }else if(other){
    h+=`<button class="jbg-go" disabled>${I.lockOpen}Джейлбрейк выполнен</button>`;
    h+=`<button class="jbg-go sec danger" data-g="delother">Удалить активный джейлбрейк (${esc(d.activeName)})</button>`;
    h+=`<button class="jbg-go sec" data-g="openstore">Открыть TrollStore</button>`;
  }else if(!ok){
    h+=`<button class="jbg-go" disabled>${I.lockSlash}Не поддерживается</button>`;
    h+=`<button class="jbg-go sec" data-g="rb">${I.rb}Открыть откат iOS</button>`;
  }else{
    h+=`<button class="jbg-go" data-g="run">${I.bolt}${esc(cfg.btn||'Джейлбрейк')}</button>`;
  }
  h+=`<div class="jbg-foot">${esc(d.name)} · имитация · телефон не изменяется</div></div>`;
  B.innerHTML=h;B.scrollTop=0;
  const on=(k,fn)=>{const b=B.querySelector(`[data-g="${k}"]`);if(b)b.onclick=()=>fn(b)};
  on('run',()=>{const r=window.__jbRetry;window.__jbRetry=false;renderRun(name,r)});
  on('rb',goRollback);
  on('openstore',()=>open_('ame','TrollStore'));
  on('delother',()=>confirmDelete('Удалить активный джейлбрейк?',`Сейчас активен джейлбрейк «${d.activeName}». Он будет удалён вместе с Sileo и твиками.`));
  on('respring',()=>respringWithFade('SpringBoard перезапущен'));
  on('safe',()=>respring(()=>{S.tsave={...S.t};S.t={};S.safe=true;save();setTimeout(()=>toast('Включён безопасный режим. Твики отключены.'),700)}));
  on('unsafe',()=>respring(()=>{S.t=S.tsave||{};S.safe=false;S.tsave=null;save();setTimeout(()=>toast('Безопасный режим выключен. Твики снова активны.'),700)}));
  on('del',()=>confirmDelete('Удаление джейлбрейка',`Удалить джейлбрейк «${d.name}»? Sileo, твики и файлы джейлбрейка будут убраны.`,()=>renderGenMain(name,d,cfg)));
}

/* ---------- выполнение джейлбрейка по времени ---------- */
function buildLines(name,d,isDop){
  if(isDop){
    const p=d.id==='dopamine'?dopPrefs():{pkgs:['sileo']},exp=exploitName(d);
    const pk=(p.pkgs&&p.pkgs.length?p.pkgs:['sileo']).map(k=>k==='zebra'?'Zebra':'Sileo').join(' и ');
    return [
      {t:'Инициализация среды',d:1800},
      {t:'Инициализация защиты',d:1700},
      {t:'Получение кэша доверия BaseBin',d:2300},
      {t:'Создание R/W примитива',d:3300},
      {t:'Поиск патчей',d:4300},
      {t:`Эксплуатация ядра (${exp})`,d:4700},
      {t:`Обход PAC (${exp})`,d:3100},
      {t:`Обход PPL (${exp})`,d:3500},
      {t:'Повышение прав',d:2500},
      {t:'Применение монтирования с привязкой',d:2900},
      {t:`Установка ${pk}`,d:3700},
      {t:'Очистка эксплоитов',d:1900},
      {t:'Перезагрузка Userspace',d:2500},
      {t:'Done',d:1400}
    ];
  }
  const out=d.stages.map(s=>({t:s.n,d:3200+Math.random()*2200}));
  out.push({t:'Done',d:1300});
  return out;
}

function renderRun(name,retry){
  const id=JB_NAMES[name],d=window.__tsAppData(id);if(!d)return;
  if(id==='checkra1n'){renderCrRun(name,retry);return}
  const isDopUI=id==='dopamine'||id==='dopamine3',isDop=isDopUI,p=isDopUI?dopPrefs():null,cfg=isDopUI?null:(APPCFG[id]||{});
  const app=q('#app'),B=q('#body');if(!B)return;
  const my=++appJob;
  app.dataset.a='ame';app.classList.add('jbapp-on');
  const bar=q('#bar');if(bar)bar.classList.add('noind');
  const lines=buildLines(name,d,isDop);
  const list=d.errs&&d.errs.length?d.errs:['kern'],r1=Math.random(),r2=Math.random(),r3=Math.random();
  const mkErr=!retry&&r1<0.3,errKey=mkErr?list[Math.floor(r2*list.length)%list.length]:null;
  const errAt=mkErr?Math.max(2,Math.min(lines.length-4,Math.floor(lines.length*(0.3+r3*0.4)))):-1;
  const panel='rgba(43,43,47,.62)';
  const rootStyle=isDopUI?dopRootStyle(p):`${cfg.light?'background:linear-gradient(180deg,rgba(0,0,0,.58),rgba(0,0,0,.78)),'+cfg.bg+';':'background:'+cfg.bg+';'}--jbd-menu:${panel};color:#fff;--jbd-dim:rgba(255,255,255,.6)`;
  const img=appIcon(name);
  const head=isDopUI?dopHead(d):`<div class="jbg-runhead">${img?`<div class="jbg-ava sm">${img}</div>`:''}<div><b>${esc(d.name)}</b><small>v${esc(d.ver)} · ${esc(d.cur.v)}${d.rolled?' · откат':''}</small></div></div>`;
  const needPick=isDopUI&&(!p.pkgs||!p.pkgs.length)&&!retry;
  const pkSel=(p&&p.pkgs&&p.pkgs.length)?p.pkgs:['sileo'];
  B.innerHTML=`<div class="jbd run dop${isDopUI?'':' gen'}${needPick?' picking':''}" style="${rootStyle}">
   <div class="jbd-main">${head}</div>
   <div class="jbd-panel">
    <div class="jbd-rtitle"><span class="jbd-helix">${helixHTML}</span><span>${isDopUI?'Выполнение джейлбрейка':esc(d.name)+': выполнение джейлбрейка'}</span></div>
    ${isDopUI?'':'<div class="jbd-prog"><i id="jbProg"></i></div>'}
    <div class="jbd-log" id="jbLog"></div>
    <div class="jbd-pick">
     <h3>Выберите менеджер(ы) пакетов</h3>
     <div class="jbd-sw">
      <button class="jbd-swb${pkSel.includes('sileo')?' on':''}" data-pk="sileo"><span class="jbd-swi"><img src="${A.sileo}" alt="Sileo"></span><span>Sileo<i class="jbd-sel">${I.selOff}${I.selOn}</i></span></button>
      <button class="jbd-swb${pkSel.includes('zebra')?' on':''}" data-pk="zebra"><span class="jbd-swi"><img src="${A.zebra}" alt="Zebra"></span><span>Zebra<i class="jbd-sel">${I.selOff}${I.selOn}</i></span></button>
     </div>
     <div class="jbd-tip">Если вы не знаете, какой из них выбрать, выберите Sileo</div>
     <button class="jbd-cont" data-cont="1">${I.arrowRight}<span>Продолжить</span></button>
    </div>
   </div>
   <div class="jbd-fade"></div>
  </div>`;
  B.scrollTop=0;
  const logEl=B.querySelector('#jbLog');
  const logTxt=[];
  let idx=0;
  const startLog=()=>{
    const push=()=>{
      if(my!==appJob||!B.querySelector('.jbd.run'))return;
      const L=lines[idx],last=idx===lines.length-1;
      [...logEl.children].forEach(el=>{if(!el.classList.contains('done')&&!el.classList.contains('fail'))el.classList.add('done')});
      const li=document.createElement('div');li.className='jbd-li';
      li.innerHTML=`<span class="jbd-ind"><img class="jbd-spin" src="${A.load}" alt=""><span class="jbd-ic">${I.check}</span></span><span class="jbd-lx">${esc(L.t)}</span>`;
      logEl.append(li);logTxt.push(L.t);
      const prog=B.querySelector('#jbProg');if(prog)prog.style.width=Math.round((idx+1)/lines.length*100)+'%';
      if(last){
        setTimeout(()=>{
          if(my!==appJob)return;
          [...logEl.children].forEach(el=>{el.classList.add('done','success');const ic=el.querySelector('.jbd-ic');if(ic)ic.innerHTML=I.lockOpen});
          li.classList.remove('done');li.classList.add('success');
          setTimeout(()=>{
            if(my!==appJob)return;
            const f=B.querySelector('.jbd-fade');if(f)f.classList.add('on');
            setTimeout(()=>{
              if(my!==appJob)return;
              respring(()=>{
                S.jb=true;S.jbn=id;S.safe=false;S.tsave=null;save();
                setTimeout(()=>toast(`${d.name}: джейлбрейк активирован · Sileo установлен`),900);
              });
            },700);
          },1700);
        },700);
        return;
      }
      if(idx===errAt){
        setTimeout(()=>{
          if(my!==appJob)return;
          li.classList.add('fail');const ic=li.querySelector('.jbd-ic');if(ic)ic.innerHTML=I.ex;
          setTimeout(()=>{
            if(my!==appJob)return;
            const E=(d.errors&&d.errors[errKey])||{code:'ERR-0x1',title:'Ошибка джейлбрейка',text:'Не удалось завершить джейлбрейк. Повторите попытку.'};
            renderErr(name,{code:E.code,title:E.title,text:E.text,stage:L.t,log:logTxt.slice(),at:logTxt.length-1});
          },650);
        },Math.min(L.d,900));
        return;
      }
      idx++;
      setTimeout(push,L.d);
    };
    setTimeout(push,700);
  };
  if(needPick){
    const sel=new Set(pkSel),sws=[...B.querySelectorAll('.jbd-swb')],cont=B.querySelector('[data-cont]');
    const sync=()=>{sws.forEach(b=>b.classList.toggle('on',sel.has(b.dataset.pk)));cont.disabled=sel.size===0};
    sws.forEach(b=>b.onclick=()=>{const k=b.dataset.pk;sel.has(k)?sel.delete(k):sel.add(k);sync()});
    sync();
    cont.onclick=()=>{if(!sel.size)return;p.pkgs=[...sel];save();const root=B.querySelector('.jbd');if(root)root.classList.remove('picking');startLog()};
  }else startLog();
}

/* ---------- checkra1n: аутентичный интерфейс checkra1n 0.12.4 ---------- */
const crPrefs=()=>{S.cro=Object.assign({safe:false,verbose:true,untested:false,bpr:false},S.cro||{});return S.cro};
function renderCrMain(name,d){
  const B=q('#body');if(!B)return;
  ++appJob;
  const img=appIcon(name)||d.ico||'';
  const isAct=d.active===d.id&&d.jb,other=d.jb&&!isAct,ok=d.compat;
  const state=isAct?(d.safe?'Safe Mode':'Jailbroken'):!ok?'Unsupported':other?'Another jailbreak active':'Not Jailbroken';
  const status=isAct
    ?`${d.cur.v} (${d.cur.b}) · ${state}`
    :!ok?`Sorry, iPhone 8 is supported, but iOS ${esc(d.cur.v)} is not. Supported versions are 12.0 - 14.8.`
    :other?`Another jailbreak is active: ${esc(d.activeName)}. Remove it to use checkra1n.`
    :'Connect your iPhone, iPod touch, iPad, or AppleTV to begin.';
  let h=`<div class="crx-main">
    <div class="crx-top"><span class="crx-logo">${img}</span><span class="crx-word">checkra1n</span><span class="crx-ver">beta 0.12.4</span></div>
    <div class="crx-center">
      <div class="crx-mark">${img}</div>
      <div class="crx-name">checkra1n</div>
      <div class="crx-beta">beta 0.12.4</div>
      <div class="crx-dev">iPhone 8 · iOS ${esc(d.cur.v)} (${esc(d.cur.b)}) · ECID: 0x1A2B3C4D5E6F7081</div>
      <div class="crx-status${isAct&&!d.safe?' ok':''}">${status}</div>
      ${isAct&&d.safe?'<div class="crx-status warn">Safe Mode: tweaks are disabled, jailbreak and Sileo keep working.</div>':''}
    </div>
    <div class="crx-btns">`;
  if(isAct){
    h+=`<button class="crx-btn" data-cr="respring">Reboot SpringBoard</button>`;
    h+=`<button class="crx-btn" data-cr="${d.safe?'unsafe':'safe'}">${d.safe?'Exit Safe Mode':'Safe Mode'}</button>`;
    h+=`<button class="crx-btn danger" data-cr="del">Удалить джейлбрейк</button>`;
  }else if(other){
    h+=`<button class="crx-btn danger" data-cr="delother">Удалить активный джейлбрейк</button>`;
    h+=`<button class="crx-btn" data-cr="openstore">Открыть TrollStore</button>`;
  }else{
    h+=`<button class="crx-btn" data-cr="options">Options</button>`;
    h+=`<button class="crx-btn go" data-cr="run"${ok?'':' disabled'}>Start</button>`;
    if(!ok)h+=`<button class="crx-btn" data-cr="rb">Открыть откат iOS</button>`;
  }
  h+=`<button class="crx-btn" data-cr="quit">Quit</button></div>
    <div class="crx-foot">checkra1n 0.12.4 beta · checkm8 (A5–A11) · реальный iPhone не изменяется</div>
  </div>`;
  B.innerHTML=h;B.scrollTop=0;
  const on=(k,fn)=>{const b=B.querySelector(`[data-cr="${k}"]`);if(b)b.onclick=()=>fn(b)};
  on('run',()=>{const r=window.__jbRetry;window.__jbRetry=false;renderCrRun(name,r)});
  on('options',()=>renderCrOptions(name));
  on('quit',()=>{try{home()}catch(e){}});
  on('rb',goRollback);
  on('openstore',()=>open_('ame','TrollStore'));
  on('delother',()=>confirmDelete('Удалить активный джейлбрейк?',`Сейчас активен джейлбрейк «${d.activeName}». Он будет удалён вместе с Sileo и твиками.`));
  on('respring',()=>respringWithFade('SpringBoard перезапущен'));
  on('safe',()=>respring(()=>{S.tsave={...S.t};S.t={};S.safe=true;save();setTimeout(()=>toast('Включён безопасный режим. Твики отключены.'),700)}));
  on('unsafe',()=>respring(()=>{S.t=S.tsave||{};S.safe=false;S.tsave=null;save();setTimeout(()=>toast('Безопасный режим выключен. Твики снова активны.'),700)}));
  on('del',()=>confirmDelete('Удаление джейлбрейка',`Удалить джейлбрейк «${d.name}»? Sileo, твики и файлы джейлбрейка будут убраны.`,()=>renderCrMain(name,d)));
}

function renderCrOptions(name){
  const d=window.__tsAppData('checkra1n');if(!d)return;
  const B=q('#body');if(!B)return;
  ++appJob;
  const p=crPrefs(),img=appIcon(name)||'';
  const chk=(k,label,sub)=>`<button type="button" class="crx-opt${p[k]?' on':''}" data-opt="${k}"><span class="crx-box">${p[k]?'✓':''}</span><span><b>${label}</b>${sub?`<small>${sub}</small>`:''}</span></button>`;
  B.innerHTML=`<div class="crx-main crx-optpage">
    <div class="crx-top"><span class="crx-logo">${img}</span><span class="crx-word">checkra1n</span><span class="crx-ver">beta 0.12.4</span></div>
    <div class="crx-optbody">
      <h3>Options</h3>
      <p class="crx-opttip">You may set the following options. If you don't know what they mean you'll probably have no reason to set them.</p>
      <div class="crx-opts">
        ${chk('safe','Safe Mode','Загрузить устройство без твиков')}
        ${chk('verbose','Verbose Boot','Подробный журнал загрузки pongoOS')}
        ${chk('untested','Allow untested iOS/iPadOS/tvOS versions','Разрешить непроверенные версии iOS')}
        ${chk('bpr','Skip A11 BPR check','Пропустить проверку пароля на A11')}
      </div>
      <p class="crx-opttip" style="margin-top:18px">NOTE: Please ensure you have a backup of your device before applying the jailbreak. While data loss is unlikely, we won't be responsible if something goes wrong. Use at your own risk.</p>
    </div>
    <div class="crx-btns cols">
      <button class="crx-btn" data-crx="back">Back</button>
      <button class="crx-btn go" data-crx="done">Done</button>
    </div>
    <div class="crx-foot">checkra1n 0.12.4 beta · реальный iPhone не изменяется</div>
  </div>`;
  B.scrollTop=0;
  B.querySelectorAll('[data-opt]').forEach(b=>b.onclick=()=>{const k=b.dataset.opt;p[k]=!p[k];save();renderCrOptions(name)});
  const bk=B.querySelector('[data-crx="back"]'),dn=B.querySelector('[data-crx="done"]');
  if(bk)bk.onclick=()=>renderCrMain(name,d);
  if(dn)dn.onclick=()=>renderCrMain(name,d);
}

function renderCrRun(name,retry){
  const d=window.__tsAppData('checkra1n');if(!d)return;
  const app=q('#app'),B=q('#body');if(!B)return;
  const my=++appJob;curJbName=name;
  app.dataset.a='ame';app.classList.add('jbapp-on');
  const bar=q('#bar');if(bar)bar.classList.add('noind');
  const img=appIcon(name)||d.ico||'';
  const p=crPrefs();
  /* фаза DFU: инструкции как в настоящем checkra1n */
  B.innerHTML=`<div class="crx-dfu" id="crxDfu">
    <div class="crx-top"><span class="crx-logo">${img}</span><span class="crx-word">checkra1n</span><span class="crx-ver">beta 0.12.4</span></div>
    <div class="crx-dfu-body">
      <div class="crx-dfu-t">Time to put the device into DFU mode.</div>
      <div class="crx-dfu-s">Locate the buttons as marked below on your device and check the instructions on the right before clicking Start.</div>
      <div class="crx-phone"><i class="crx-b1"></i><i class="crx-b2"></i><i class="crx-b3"></i><span>iPhone 8</span></div>
      <div class="crx-steps">
        <div class="crx-step on" data-s="0"><b>1</b><span>Press and hold the <em>Top</em> and <em>Volume down</em> buttons together</span></div>
        <div class="crx-step" data-s="1"><b>2</b><span>Release the <em>Top</em> button BUT KEEP HOLDING the <em>Volume down</em> button</span></div>
        <div class="crx-step" data-s="2"><b>3</b><span>Device entered DFU mode successfully.</span></div>
      </div>
      <div class="crx-dfu-cd" id="crxCd">Get Ready…</div>
    </div>
    <div class="crx-btns"><button class="crx-btn" id="crxSkip">Skip</button></div>
    <div class="crx-foot">checkra1n 0.12.4 beta · checkm8 · реальный iPhone не изменяется</div>
  </div>`;
  B.scrollTop=0;
  const startTerm=()=>{if(my!==appJob||!B.querySelector('#crxDfu'))return;termPhase()};
  const skip=B.querySelector('#crxSkip');if(skip)skip.onclick=startTerm;
  const stepEls=[...B.querySelectorAll('.crx-step')],cd=B.querySelector('#crxCd');
  const marks=[0,1900,3900];
  marks.forEach((ms,k)=>setTimeout(()=>{
    if(my!==appJob||!B.querySelector('#crxDfu'))return;
    stepEls.forEach((e,i)=>e.classList.toggle('on',i===k));
    if(k===0&&cd)cd.textContent='Hold 4 seconds…';
    if(k===1&&cd)cd.textContent='Hold 10 seconds…';
    if(k===2&&cd)cd.textContent='DFU mode ready';
  },ms));
  setTimeout(startTerm,4400);

  function termPhase(){
    if(my!==appJob)return;
    const steps=[
     ['checkra1n beta 0.12.4',600],
     ['Checking if device is ready...',1500],
     ['Putting device into DFU mode...',2200],
     ['Checking if device is ready...',1700],
     ['Found device in DFU mode',1400],
     ['Checking if device is ready...',1300],
     ['Sending bootstrap...',4000],
     ['Sending pongoOS...',4600],
     ['Booting pongoOS...',4000],
     ['pongoOS 2.5.1-9234e72f',2000],
     ['Found device tree for iPhone10,1 (8960 bytes).',1700],
     ['Booting kernel...',4300],
     ['Installing jailbreak, this will take a moment. If the device asks for a passcode please enter it. Do not disconnect the device until finished.',3400],
     ['Rebooting device',2000]
    ];
    B.innerHTML=`<div class="crx-term" id="crxTermWrap">
      <div class="crx-tbar"><span class="crx-logo sm">${img}</span><span class="crx-word sm">checkra1n</span><span class="crx-tdev">iPhone 8 · iOS ${esc(d.cur.v)} (${esc(d.cur.b)}) · ECID: 0x1A2B3C4D5E6F7081</span></div>
      <div class="crx-log" id="crxLog"></div>
      <div class="crx-done" id="crxDone">
        <svg viewBox="0 0 84 84" class="crx-check"><circle cx="42" cy="42" r="38"/><path d="M24 43.5l12.5 12.5L61 30"/></svg>
        <b>Done</b>
        <small>checkra1n завершил работу · джейлбрейк применён</small>
        <button class="crx-btn go" id="crxReboot">Reboot</button>
      </div>
      <div class="crx-foot">checkra1n 0.12.4 beta · реальный iPhone не изменяется</div>
    </div>`;
    B.scrollTop=0;
    const log=B.querySelector('#crxLog'),done=B.querySelector('#crxDone');
    let i=0,finished=false;
    const finish=()=>{
      if(finished||my!==appJob)return;finished=true;
      done.classList.add('on');
      const go=()=>{
        if(my!==appJob)return;
        const fade=()=>{if(my!==appJob)return;respring(()=>{
          S.jb=true;S.jbn='checkra1n';
          if(p.safe){S.tsave={...S.t};S.t={};S.safe=true}else{S.safe=false;S.tsave=null}
          save();
          setTimeout(()=>toast(p.safe?'checkra1n: джейлбрейк активирован · безопасный режим':'checkra1n: джейлбрейк активирован · Sileo установлен'),900);
        })};
        const wrap=B.querySelector('#crxTermWrap');
        const ov=document.createElement('div');ov.className='jbd-fade';ov.style.zIndex='40';wrap.append(ov);
        requestAnimationFrame(()=>ov.classList.add('on'));
        setTimeout(fade,700);
      };
      const rb=B.querySelector('#crxReboot');if(rb)rb.onclick=go;
      setTimeout(go,2800);
    };
    const step=()=>{
      if(my!==appJob||!log.isConnected)return;
      if(i>=steps.length){finish();return}
      const [txt,delay]=steps[i];
      const line=document.createElement('div');line.className='crx-line'+(i===0?' head':'')+(i===steps.length-1?' ok':'');line.textContent=txt;log.append(line);log.scrollTop=log.scrollHeight;
      i++;
      setTimeout(step,delay);
    };
    setTimeout(step,350);
  }
}

/* ---------- ошибка: экран как DOLogCrashViewController ---------- */
function renderErr(name,o){
  const id=JB_NAMES[name],d=window.__tsAppData(id)||{name:name,ver:'',cur:{v:'',b:''},support:''};
  const isDopUI=id==='dopamine'||id==='dopamine3',isDop=isDopUI,p=isDopUI?dopPrefs():null,cfg=isDopUI?null:(APPCFG[id]||{});
  const B=q('#body');if(!B)return;
  ++appJob;
  const bar=q('#bar');if(bar)bar.classList.remove('noind');
  const panel='rgba(43,43,47,.62)';
  const rootStyle=isDopUI?dopRootStyle(p):`${cfg.light?'background:linear-gradient(180deg,rgba(0,0,0,.58),rgba(0,0,0,.78)),'+cfg.bg+';':'background:'+cfg.bg+';'}--jbd-menu:${panel};--jbd-window:rgba(28,28,30,.72);color:#fff;--jbd-dim:rgba(255,255,255,.6)`;
  const raw=(o.log||[]).slice().reverse();
  const first=`${o.title||'Ошибка джейлбрейка'}. ${o.text||''} (${o.code||'ERR'})`;
  const text=[first,...raw].join('\n');
  B.innerHTML=`<div class="jbd err${isDopUI?'':' gen'}" style="${rootStyle}">
   <div class="jbd-dim"></div>
   <div class="jbd-modal">
    <div class="jbd-mhead"><button class="jbd-back" data-eb="1" aria-label="Назад">${I.chevL}</button><b>Неудачно</b></div>
    <div class="jbd-logtext">${esc(text)}</div>
    <div class="jbd-errbtn"><button class="jbd-share" data-es="1">${I.share}<span>Поделиться</span></button></div>
   </div>
   <div class="jbd-fade"></div>
  </div>`;
  B.scrollTop=0;
  B.querySelector('[data-eb]').onclick=()=>{window.__jbRetry=true;renderMain(name,true)};
  B.querySelector('[data-es]').onclick=()=>toast('В реальном приложении откроется меню «Поделиться» · имитация');
}

const openPrev=open_;
open_=(id,name)=>{
  const oldAlert=q('#app .jbal');if(oldAlert)oldAlert.remove();
  openPrev(id,name);
  const app=q('#app'),B=q('#body');if(!app||!B)return;
  const nm=jbName(name);
  if(id==='x'&&S.apps&&S.apps.includes(nm)&&JB_NAMES[nm]){
    app.classList.add('jbapp-on');
    app.dataset.a='ame';
    curJbName=name;
    renderMain(nm);
  }else{
    curJbName='';
    app.classList.remove('jbapp-on');
    const bar=q('#bar');if(bar)bar.classList.remove('noind');
  }
};
})();
