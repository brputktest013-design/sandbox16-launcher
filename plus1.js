/* ================= iOS 16+ realism layer ================= */
(function(){
'use strict';
const q=s=>document.querySelector(s);
const hexA=(h,a)=>{h=String(h||'#888888');if(h.length==4)h='#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3];const n=parseInt(h.slice(1),16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`};

/* ---------- строка состояния iPhone ---------- */
const _ccb=q('#ccb');
const ST_SVG=`<svg id="stIcons" width="72" height="14" viewBox="0 0 72 14" fill="currentColor" aria-hidden="true">
<rect x="0" y="9.4" width="3.1" height="4.1" rx="1"/><rect x="4.5" y="7.6" width="3.1" height="5.9" rx="1"/><rect x="9" y="5.3" width="3.1" height="8.2" rx="1"/><rect x="13.5" y="2.6" width="3.1" height="10.9" rx="1" opacity=".4"/>
<path d="M24.3 5.2a11 11 0 0 1 14 0" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="M27.2 8.1a6.9 6.9 0 0 1 8.2 0" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="31.3" cy="11.5" r="1.6"/>
<rect x="45" y="1.5" width="22" height="11" rx="3.4" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".45"/><rect class="st-bf" x="47" y="3.5" width="17" height="7" rx="1.9"/><path d="M68.6 4.6v4.8a2.3 2.3 0 0 0 0-4.8z" opacity=".5"/></svg>`;
const oldSvg=q('#ccb svg');
if(oldSvg){oldSvg.insertAdjacentHTML('afterend',ST_SVG);oldSvg.remove()}
const syncStBar=()=>{
  const f=q('#stIcons .st-bf');if(f)f.setAttribute('width',Math.max(1.6,17*Math.max(0,Math.min(100,bl))/100).toFixed(1));
  const a=q('#app'),ph=q('#ph'),st=q('#st');if(!a||!st)return;
  let light=false;
  if(a.classList.contains('on')){
    const id=a.dataset.a,sd=ph.classList.contains('s-dark'),el=ph.classList.contains('ecl-l'),ed=ph.classList.contains('ecl-d');
    if(id==='set')light=true;
    else if(id==='store')light=!sd&&!ed;
    else if(id==='calc'||id==='timer'||id==='ame')light=false;
    else light=!ed&&(el||!sd);
    if(el&&id!=='calc'&&id!=='timer'&&id!=='ame'&&id!=='store')light=true;
    if(sd&&id==='store')light=false;
  }
  st.style.color=light?'#000':'';
};
syncStBar();

/* ---------- Пункт управления iOS 16 ---------- */
S.cc=S.cc||{wifi:true,bt:true,cell:true,rot:false,mirror:false,media:false};
const sv=(p,extra='')=>`<svg viewBox="0 0 24 24" ${extra}>${p}</svg>`;
const CI={
air:sv('<path fill="currentColor" stroke="none" d="M21.5 15.3 13.8 11V5.2a1.8 1.8 0 0 0-3.6 0V11l-7.7 4.3v1.9l7.7-2.2v4.2l-2.2 1.6v1.4l4-1.1 4 1.1V21l-2.2-1.6v-4.2l7.7 2.2z"/>'),
cell:sv('<rect x="3" y="15" width="3.4" height="5" rx="1.2" fill="currentColor" stroke="none"/><rect x="8" y="12" width="3.4" height="8" rx="1.2" fill="currentColor" stroke="none"/><rect x="13" y="8.5" width="3.4" height="11.5" rx="1.2" fill="currentColor" stroke="none"/><rect x="18" y="5" width="3.4" height="15" rx="1.2" fill="currentColor" stroke="none"/>'),
wifi:sv('<path d="M3.5 9.5a13 13 0 0 1 17 0M6.6 13a8.5 8.5 0 0 1 10.8 0M9.7 16.3a4 4 0 0 1 4.6 0"/><circle cx="12" cy="19.2" r="1.3" fill="currentColor" stroke="none"/>'),
bt:sv('<path d="M7.5 8l9 8.5L12 20V4l4.5 3.5-9 8.5"/>'),
rot:sv('<path d="M5.5 9.5A7.5 7.5 0 0 1 19 7.5M18.5 3.8v4h-4M18.5 14.5A7.5 7.5 0 0 1 5 16.5M5.5 20.2v-4h4"/><rect x="9.2" y="11" width="5.6" height="4.6" rx="1.3"/><path d="M10.6 11V9.7a1.4 1.4 0 0 1 2.8 0V11"/>'),
mirror:sv('<rect x="3" y="5" width="13" height="10" rx="2"/><rect x="8" y="9" width="13" height="10" rx="2" fill="rgba(0,0,0,.25)"/>'),
focus:sv('<path fill="currentColor" stroke="none" d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>'),
lpm:sv('<rect x="2.5" y="8" width="17" height="8" rx="2.6"/><path d="M21.5 10.6v2.8"/><path fill="currentColor" stroke="none" d="M6 10.5h8v3H6z"/>'),
flash:sv('<path d="M9 3h6l-1.2 5 2.2 3.2V20a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-8.8L10.2 8z"/><path d="M10.2 8h3.6"/>'),
timer:sv('<circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5v-4M10 3h4M18 6.5l1.5-1.5"/>'),
calc:sv('<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/>'),
cam:sv('<rect x="3" y="6.5" width="18" height="13" rx="3.2"/><circle cx="12" cy="13" r="3.6"/><path d="M8.5 6.5 10 4.5h4l1.5 2"/>'),
dark:sv('<circle cx="12" cy="12" r="8.5"/><path fill="currentColor" stroke="none" d="M12 3.5a8.5 8.5 0 0 1 0 17z"/>'),
night:sv('<path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5 7.5 7.5 0 1 0 19.5 14.5z"/><path d="M17 4l.6 1.6L19.2 6l-1.6.6L17 8.2l-.6-1.6L14.8 6l1.6-.4z"/>'),
lock:sv('<rect x="5.5" y="10.5" width="13" height="10" rx="2.8"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>'),
note:sv('<rect x="5" y="4" width="14" height="17" rx="2.8"/><path d="M8.5 9h7M8.5 13h7M8.5 17h4"/>'),
sun:sv('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"/>'),
vol:sv('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.5a8 8 0 0 1 0 11"/>')
};
const MI={play:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M8 5.5v13l10.5-6.5z"/></svg>',pause:'<svg viewBox="0 0 24 24"><rect x="7" y="5" width="3.6" height="14" rx="1.2" fill="currentColor"/><rect x="13.4" y="5" width="3.6" height="14" rx="1.2" fill="currentColor"/></svg>',prev:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M7 6h2.2v12H7zM18 6.5v11L9.8 12z"/></svg>',next:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M14.8 6H17v12h-2.2zM6 6.5v11L14.2 12z"/></svg>',note:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M9 17.5a2.5 2.5 0 1 1-2-2.45V6.5l11-2.5v10.6a2.5 2.5 0 1 1-2-2.45V7.2L9 9z"/></svg>'};
const ccStyle=()=>{
  const c=q('#cc'),X=!!S.t.ccx;
  const rad=X?cf('ccx','r'):26,blur=X?cf('ccx','bl'):38,rh=X?[58,68,86][cf('ccx','h')||0]:66;
  const tile=X?hexA(cf('ccx','t'),cf('ccx','a')/100):'rgba(120,120,128,.42)';
  const accent=X?cf('ccx','c'):'#0a84ff';
  c.style.gridAutoRows=rh+'px';c.style.setProperty('--cc-rad',rad+'px');c.style.setProperty('--cc-tile',tile);c.style.setProperty('--cc-accent',accent);
  c.style.webkitBackdropFilter=c.style.backdropFilter=`blur(${blur}px) saturate(170%)`;
};
const buildCC=()=>{
  const c=q('#cc'),X=!!S.t.ccx,opt=(k,d)=>X?(cf('ccx',k)??d):d;
  ccStyle();
  const flashOn=q('#torch').style.display==='block';
  const tile=(act,icon,on,cls='',tag='')=>`<button class="cc-t ${cls}${on?' on':''}${tag?' has-tag':''}" data-cc="${act}">${icon}${tag?`<span class="cc-tag">${tag}</span>`:''}</button>`;
  let h='';
  h+=`<div class="cc-net">`+
    `<button data-net="air" class="${air?'on':''}" aria-label="Авиарежим">${CI.air}</button>`+
    `<button data-net="cell" class="${S.cc.cell?'on':''}" aria-label="Сотовые данные">${CI.cell}</button>`+
    `<button data-net="wifi" class="${S.cc.wifi&&!air?'on':''}" aria-label="Wi-Fi">${CI.wifi}</button>`+
    `<button data-net="bt" class="${S.cc.bt?'on':''}" aria-label="Bluetooth">${CI.bt}</button></div>`;
  h+=`<div class="cc-media"><div class="cc-mtop"><span class="cc-art">${MI.note}</span><div><b>${S.cc.media?'Sileo Radio':'Не играет'}</b><small>${S.cc.media?'Эфир · Sileo':'Музыка'}</small></div></div><div class="cc-mctl"><button data-med="prev" aria-label="Назад">${MI.prev}</button><button data-med="play" class="cc-play" aria-label="Играть">${S.cc.media?MI.pause:MI.play}</button><button data-med="next" aria-label="Далее">${MI.next}</button></div></div>`;
  if(opt('sl',true)){
    h+=`<button class="cc-t cc-vs cc-bright" data-vs="br" aria-label="Яркость"><i class="cc-vfill" style="height:${S.br??100}%"></i><span class="cc-vico">${CI.sun}</span></button>`;
    h+=`<button class="cc-t cc-vs cc-vol" data-vs="vol" aria-label="Громкость"><i class="cc-vfill" style="height:${S.vol??60}%"></i><span class="cc-vico">${CI.vol}</span></button>`;
  }
  h+=tile('rot',CI.rot,S.cc.rot);
  h+=tile('mirror',CI.mirror,false);
  h+=tile('focus',CI.focus,S.focus>0);
  h+=tile('lpm',CI.lpm,!!S.lpm);
  if(opt('f',true))h+=tile('flash',CI.flash,flashOn);
  h+=tile('timer',CI.timer,!!end);
  h+=tile('calc',CI.calc,false);
  h+=tile('cam',CI.cam,false);
  h+=tile('dark',CI.dark,!!S.sys?.dark);
  if(opt('n',true))h+=tile('night',CI.night,!!S.t.night);
  if(opt('k',true))h+=tile('lock',CI.lock,false);
  h+=tile('notes',CI.note,false);
  h+='<div class="cc-lock"></div>';
  c.innerHTML=h;
  const closeCC=()=>c.classList.remove('on');
  c.querySelectorAll('[data-net]').forEach(b=>b.onclick=e=>{e.stopPropagation();const k=b.dataset.net;if(k=='air'){air=!air;apply()}else{S.cc[k]=!S.cc[k];save();buildCC()}});
  c.querySelectorAll('[data-med]').forEach(b=>b.onclick=e=>{e.stopPropagation();const k=b.dataset.med;if(k=='play'){S.cc.media=!S.cc.media;save();buildCC();if(S.cc.media)tone(660,.08,.04,'triangle')}else{note('Музыка',k=='next'?'Следующий трек':'Предыдущий трек');hap(8)}});
  c.querySelectorAll('[data-vs]').forEach(elx=>{
    const fill=elx.querySelector('.cc-vfill'),key=elx.dataset.vs;
    const set=e=>{const r=elx.getBoundingClientRect(),v=Math.max(0,Math.min(1,(r.bottom-e.clientY)/r.height));fill.style.height=(v*100)+'%';const n=Math.round(v*100);if(key=='br'){S.br=n;dim.style.opacity=(100-n)*.007}else{S.vol=n;document.querySelectorAll('audio,video').forEach(m=>{m.volume=n/100})}save()};
    elx.onpointerdown=e=>{e.preventDefault();e.stopPropagation();elx.setPointerCapture(e.pointerId);set(e);const mv=ev=>set(ev),up=()=>{elx.removeEventListener('pointermove',mv);elx.removeEventListener('pointerup',up);elx.removeEventListener('pointercancel',up)};elx.addEventListener('pointermove',mv);elx.addEventListener('pointerup',up);elx.addEventListener('pointercancel',up)};
  });
  c.querySelectorAll('[data-cc]').forEach(b=>b.onclick=e=>{e.stopPropagation();const k=b.dataset.cc;
    if(k=='rot'){S.cc.rot=!S.cc.rot;save();buildCC();hap(8)}
    else if(k=='mirror'){note('Пункт управления','Повтор экрана недоступен в браузере')}
    else if(k=='focus'){S.focus=((S.focus||0)+1)%FOC.length;save();showF();buildCC()}
    else if(k=='lpm'){S.lpm=!S.lpm;save();document.body.classList.toggle('lpm',!!S.lpm);buildCC()}
    else if(k=='flash'){closeCC();q('#torch').style.display='block'}
    else if(k=='timer'){closeCC();open_('timer','Таймер')}
    else if(k=='calc'){closeCC();open_('calc','Калькулятор')}
    else if(k=='cam'){closeCC();open_('more','Камера')}
    else if(k=='dark'){S.sys.dark=!S.sys.dark;save();apply()}
    else if(k=='night'){S.t.night=!S.t.night;save();apply()}
    else if(k=='lock'){closeCC();home();lock.classList.remove('off')}
    else if(k=='notes'){closeCC();open_('notes','Заметки')}
  });
};
_ccb.onclick=()=>{const c=q('#cc');if(c.classList.contains('on')){c.classList.remove('on');return}buildCC();c.classList.add('on')};
/* свайп вверх по шторке закрывает её */
let ccY=null;q('#cc').addEventListener('pointerdown',e=>{ccY=e.target===q('#cc')||e.target.closest('.cc-t')?e.clientY:null},{passive:true});
q('#cc').addEventListener('pointerup',e=>{if(ccY!=null&&ccY-e.clientY>40){q('#cc').classList.remove('on')}ccY=null},{passive:true});
const _apply=apply;
apply=()=>{_apply();const c=q('#cc');ccStyle();if(c.classList.contains('on'))buildCC();syncStBar()};
const _tick=tick;
tick=()=>{_tick();syncStBar()};
})();
