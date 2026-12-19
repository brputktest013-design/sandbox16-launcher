/* ================= Силео: установка, консоль, готово ================= */
(function(){
'use strict';
const SIL=window.__sil,q=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ts=()=>new Date().toLocaleTimeString('ru',{hour12:false});
const consoleHTML=()=>`<div class="sil-con"><div class="sil-conhdr"><i></i><span>Силео · менеджер пакетов — /var/jb</span></div><pre id="silConLines"></pre><div class="sil-confoot"><div class="row1"><span id="silConStatus">Подготовка…</span><span id="silConPct">0%</span></div><div class="sil-bar"><i id="silConBar"></i></div></div></div>`;
const doneHTML=()=>{
  const v=SIL.view,Q=v.Q||[],ins=Q.filter(x=>x.a=='i'),rem=Q.filter(x=>x.a=='r');
  let h=`<div class="sil-done"><div class="okring"><svg viewBox="0 0 24 24"><path d="M5 12.6l4.4 4.4L19 7.4"/></svg></div><h2>Готово</h2><p>${[ins.length?'Установлено: '+ins.length:'',rem.length?'Удалено: '+rem.length:''].filter(Boolean).join(' · ')}<br>Изменения вступят в силу после перезапуска SpringBoard.</p><div class="sil-changes">`;
  Q.forEach(x=>{const t=TW.find(a=>a[0]==x.k);h+=`<div class="sil-qi">${av(x.k,40)}<div><b>${esc(t[1])}</b><small>${x.a=='i'?'Установлен':'Удалён'} · v${esc(SIL.PM[x.k].ver)}</small></div><span style="color:${x.a=='i'?'#34c759':'#ff3b30'};font-size:18px;flex:none">${x.a=='i'?'✓':'−'}</span></div>`});
  h+=`</div><button class="sil-mainbtn" data-restr="1">Перезапустить SpringBoard</button><button class="sil-cancel" data-later="1">Позже</button></div>`;
  return h;
};
const stepsFor=()=>{
  const out=[];
  (SIL.view.Q||[]).forEach(x=>{
    const t=TW.find(a=>a[0]==x.k),m=SIL.PM[x.k],n=t[1];
    if(x.a=='i')out.push(
      ['Подготовка к установке…',''],
      ['Чтение списков пакетов из '+m.repo+'…',''],
      [`Загрузка ${n} ${m.ver} (${m.size} КБ)…`,''],
      [`Проверка подписи ${m.id}… OK`,'ok'],
      [`Распаковка ${m.id}_${m.ver}_iphoneos-arm64.deb…`,''],
      [`Настройка ${m.id} (${m.ver})…`,''],
      [`Регистрация «${n}» в SpringBoard…`,''],
      [`Пакет ${n} успешно установлен`,'ok']);
    else out.push(
      ['Подготовка к удалению…',''],
      [`Удаление ${m.id}…`,''],
      ['Очистка файлов настроек…',''],
      ['Обновление базы пакетов dpkg…',''],
      [`Пакет ${n} удалён`,'ok']);
  });
  return out;
};
function startInstall(){
  const Q=S.q.map(x=>({...x}));if(!Q.length)return;
  SIL.closeOverlay();SIL.clearHist();
  SIL.job++;const my=SIL.job;
  SIL.setView({t:'console',Q});
  const lines=SIL.view.Q?stepsFor():[];
  const pre=q('#silConLines'),bar=q('#silConBar'),st=q('#silConStatus'),pc=q('#silConPct');
  if(!pre)return;
  let i=0;
  const add=(txt,tag)=>{const d=document.createElement('div');d.innerHTML=`<span class="t">[${ts()}]</span> ${tag=='ok'?'<span class="ok">✓</span>':tag=='hi'?'<span class="hi">›</span>':'<span class="er">›</span>'} <span>${esc(txt)}</span>`;pre.append(d);pre.scrollTop=pre.scrollHeight};
  add('dpkg: запуск транзакции, пакетов в очереди: '+Q.length,'hi');
  const finish=()=>{
    if(SIL.job!==my||!document.getElementById('silConLines'))return;
    Q.forEach(x=>S.t[x.k]=x.a=='i');S.q=[];save();apply();
    SIL.job++;SIL.setView({t:'done',Q});
  };
  const step=()=>{
    if(SIL.job!==my||!document.getElementById('silConLines'))return;
    if(i>=lines.length){if(bar)bar.style.width='100%';if(pc)pc.textContent='100%';if(st)st.textContent='Готово';add('Транзакция завершена.','ok');setTimeout(finish,420);return}
    const [txt,tag]=lines[i++];add(txt,tag);
    const p=Math.round(i/lines.length*100);if(bar)bar.style.width=p+'%';if(pc)pc.textContent=p+'%';
    if(st)st.textContent=tag=='ok'?'Выполнено':txt.replace(/…$/,'');
    setTimeout(step,tag=='ok'?130:190);
  };
  setTimeout(step,260);
}
SIL.setConsole(consoleHTML);SIL.setDone(doneHTML);SIL.setStart(startInstall);
})();
