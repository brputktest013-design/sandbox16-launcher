/* ================= iOS 18: поддерживаемые iPhone ================= */
(function(){
'use strict';
const q=s=>document.querySelector(s);
const MODELS=[
  ['iPhone 16 Pro Max','iPhone 16 Pro','iPhone 16 Plus','iPhone 16'],
  ['iPhone 15 Pro Max','iPhone 15 Pro','iPhone 15 Plus','iPhone 15'],
  ['iPhone 14 Pro Max','iPhone 14 Pro','iPhone 14 Plus','iPhone 14'],
  ['iPhone SE (3-го поколения)'],
  ['iPhone 13 Pro Max','iPhone 13 Pro','iPhone 13','iPhone 13 mini'],
  ['iPhone 12 Pro Max','iPhone 12 Pro','iPhone 12','iPhone 12 mini'],
  ['iPhone SE (2-го поколения)'],
  ['iPhone 11 Pro Max','iPhone 11 Pro','iPhone 11'],
  ['iPhone XS Max','iPhone XS','iPhone XR']
];
const YEARS=['2024','2023','2022','2022','2021','2020','2020','2019','2018'];
function gapDiv(){const d=document.createElement('div');d.className='gap';return d}
function renderModels(){
  const B=q('#body'),T=q('#title');if(!B)return;
  if(T)T.textContent='Поддерживаемые iPhone';
  B.innerHTML='';
  const back=document.createElement('div');back.className='row nav';
  back.innerHTML='<span>‹ Назад</span>';
  back.onclick=()=>settings();
  B.append(back,gapDiv());
  const top=document.createElement('div');top.className='sil-iph-top';
  top.innerHTML='<b>iOS 18</b><p>Поддерживает iPhone XS, XR и новее, включая iPhone SE 2-го и 3-го поколения.</p>';
  B.append(top,gapDiv());
  MODELS.forEach((list,i)=>{
    const g=document.createElement('div');g.className='sil-iph-group';
    let h=`<div class="sil-iph-h">${YEARS[i]}</div>`;
    list.forEach(m=>{h+=`<div class="row sil-iph-row"><span>${m}</span><em class="val">iOS 18</em></div>`});
    g.innerHTML=h;B.append(g,gapDiv());
  });
  const foot=document.createElement('p');foot.className='sil-iph-foot';
  foot.textContent='iPhone X, iPhone 8, iPhone 8 Plus, iPhone 7 и более ранние модели iOS 18 не поддерживают.';
  B.append(foot);
}
const _settings=settings;
settings=p=>{
  if(p==='Поддерживаемые iPhone'){renderModels();return}
  _settings(p);
  if(!p){
    const B=q('#body');if(!B)return;
    const g=document.createElement('div');
    const r=document.createElement('div');r.className='row nav';
    r.innerHTML='<span>Поддерживаемые iPhone<small>Модели для iOS 18</small></span>';
    r.onclick=()=>settings('Поддерживаемые iPhone');
    g.append(r);B.append(g,gapDiv());
  }
};
})();
