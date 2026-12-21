/* ================= твики: снежная блокировка, анимация пароля, фон настроек, значки, TikTok MOD ================= */
(function(){
'use strict';
const q=s=>document.querySelector(s);
const TT_ICON='__TT_ICON__';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ui=()=>{S.ui=Object.assign({bg:'auto',acc:'#007aff',badge:'auto',badges:true,lockname:''},S.ui||{});if(!['auto','dark','grad','snow'].includes(S.ui.bg))S.ui.bg='auto';return S.ui};

/* ---------- новые твики в каталоге Sileo ---------- */
const GLYPH_BY_CAT={
 'Шрифты':'<text x="24" y="33" text-anchor="middle" font-size="25" font-weight="800" font-family="Inter,Arial,sans-serif" fill="#fff" stroke="none">Aa</text>',
 'Экран блокировки':'<rect x="10" y="6" width="28" height="36" rx="6"/><path d="M24 13v11l6 4"/><circle cx="24" cy="24" r="14" opacity=".35"/>',
 'Строка состояния':'<path d="M6 11h36"/><path d="M6 24h25"/><path d="M6 37h31"/><circle cx="39" cy="24" r="4" class="f"/>',
 'Рабочий стол':'<rect x="7" y="7" width="14" height="14" rx="4"/><rect x="27" y="7" width="14" height="14" rx="4"/><rect x="7" y="27" width="14" height="14" rx="4"/><rect class="f" x="27" y="27" width="14" height="14" rx="4"/>',
 'Пункт управления':'<rect x="7" y="8" width="34" height="12" rx="6"/><circle cx="36" cy="14" r="3.5" class="f"/><rect x="7" y="28" width="34" height="12" rx="6"/><circle cx="12" cy="34" r="3.5" class="f"/>',
 'Уведомления':'<path d="M12 34V22a12 12 0 0 1 24 0v12l4 4H8z"/><path d="M19 40a5 5 0 0 0 10 0"/>',
 'Клавиатура':'<rect x="5" y="12" width="38" height="24" rx="6"/><path d="M12 20h.1M20 20h.1M28 20h.1M36 20h.1M12 28h24"/>',
 'Система':'<circle cx="24" cy="24" r="7"/><path d="M24 5v6M24 37v6M5 24h6M37 24h6M10.6 10.6l4.2 4.2M33.2 33.2l4.2 4.2M37.4 10.6l-4.2 4.2M14.8 33.2l-4.2 4.2"/>',
 'Приложения':'<rect x="7" y="7" width="15" height="15" rx="4"/><rect x="26" y="7" width="15" height="15" rx="4"/><rect x="7" y="26" width="15" height="15" rx="4"/><rect x="26" y="26" width="15" height="15" rx="4"/>',
 'Обои':'<rect x="5" y="9" width="38" height="30" rx="6"/><circle cx="16" cy="19" r="4"/><path d="M8 34l11-11 8 8 6-6 9 9"/>',
 'Темы':'<path d="M24 6a18 18 0 1 0 0 36c3 0 4-2 4-4s-1-3-1-5 2-4 5-4h3c3 0 5-2 5-5 0-10-8-18-16-18z"/><circle cx="15" cy="20" r="2" class="f"/><circle cx="22" cy="13" r="2" class="f"/><circle cx="31" cy="16" r="2" class="f"/>',
 'Док':'<rect x="6" y="26" width="36" height="15" rx="6"/><rect class="f" x="11" y="30" width="7" height="7" rx="2"/><rect x="20" y="30" width="7" height="7" rx="2"/><rect x="29" y="30" width="7" height="7" rx="2"/><path d="M15 10v10M24 7v13M33 10v10"/>',
 'Значки':'<rect x="8" y="8" width="32" height="32" rx="10"/><circle cx="24" cy="24" r="7" class="f"/>',
 'Анимации':'<path d="M10 34c8-2 12-8 14-16M38 14c-8 2-12 8-14 16"/><path d="M34 8l6 6-8 2M14 40l-6-6 8-2"/>'
};
const GLYPH_OVERRIDE={
 locksnow:()=>flake,
 passfx:'<circle cx="13" cy="24" r="4.5" class="f"/><circle cx="24" cy="24" r="4.5" class="f"/><circle cx="35" cy="24" r="4.5" class="f"/>',
 setbg:'<path d="M24 5c-9 0-17 6-17 15 0 6 5 10 11 10h2c2 0 3 1 3 3 0 3 2 5 5 5 7 0 13-7 13-16 0-10-7-17-17-17z"/><circle cx="16" cy="19" r="3" class="f"/><circle cx="25" cy="13" r="3" class="f"/><circle cx="34" cy="20" r="3" class="f"/>',
 ttmod:'<path d="M20 8v22a6 6 0 1 1-4-5.6V13l18-4v17a6 6 0 1 1-4-5.6V13z"/>',
 emoji:'<circle cx="24" cy="24" r="18"/><path d="M15 20h.1M33 20h.1M15 30c4 5 14 5 18 0"/>',
 xenhtml:'<path d="M17 14l-8 10 8 10M31 14l8 10-8 10M27 10l-6 28"/>',
 ccx:'<rect x="7" y="8" width="15" height="15" rx="5"/><rect x="26" y="8" width="15" height="15" rx="5"/><rect class="f" x="7" y="27" width="34" height="13" rx="5"/>'
};
const EXTRA_GLYPHS=[
 '<path d="M24 7a11 11 0 0 0-11 11v7l-4 5h30l-4-5v-7A11 11 0 0 0 24 7z"/><path d="M20 35a4 4 0 0 0 8 0"/>',
 '<path d="M34 10a14 14 0 1 0 4 15 11 11 0 0 1-4-15z"/>',
 '<path d="M24 6l5.4 11.6L42 19l-9 8.4L35.4 40 24 33.6 12.6 40 15 27.4 6 19l12.6-1.4z"/>',
 '<path d="M26 5 11 27h10l-3 16 17-24H25z"/>',
 '<circle cx="24" cy="24" r="8"/><path d="M24 6v6M24 36v6M6 24h6M36 24h6M11.3 11.3l4.2 4.2M32.5 32.5l4.2 4.2M36.7 11.3l-4.2 4.2M15.5 32.5l-4.2 4.2"/>',
 '<circle cx="24" cy="24" r="17"/><path d="M24 6v36M6 24h36"/>',
 '<path d="M10 38l4-10 18-18 6 6-18 18z"/><path d="M28 14l6 6"/>',
 '<circle cx="24" cy="24" r="17"/><path d="M24 15v10l7 4"/>',
 '<path d="M24 5 39 11v11c0 9-6.4 15.8-15 18-8.6-2.2-15-9-15-18V11z"/><path d="M18 24l4.5 4.5L30 19"/>',
 '<path d="M8 12h32M8 24h32M8 36h32"/><circle cx="16" cy="12" r="4" class="f"/><circle cx="32" cy="24" r="4" class="f"/><circle cx="20" cy="36" r="4" class="f"/>',
 '<rect x="14" y="6" width="20" height="36" rx="5"/><path d="M19 12h10M19 36h10"/><circle cx="24" cy="33" r="1.6" class="f"/>',
 '<path d="M12 10l8 8M36 10l-8 8M24 6v10"/><path d="M24 20l-4 8h8l-4 8"/><path d="M14 40h20"/>',
 '<path d="M6 24c6-8 12-8 18 0s12 8 18 0"/><circle cx="24" cy="24" r="4" class="f"/>',
 '<path d="M24 6l14 8v20l-14 8-14-8V14z"/><path d="M24 6v20M10 14l14 12 14-12"/>',
 '<path d="M24 40S9 30 9 19a8 8 0 0 1 15-4 8 8 0 0 1 15 4c0 11-15 21-15 21z"/>',
 '<path d="M12 34c6-2 8-8 9-14M36 34c-6-2-8-8-9-14"/><circle cx="24" cy="34" r="4" class="f"/><circle cx="20" cy="14" r="3"/><circle cx="28" cy="14" r="3"/>',
 '<rect x="6" y="10" width="36" height="28" rx="5"/><path d="M6 20h36M18 20v18M30 20v18"/>',
 '<circle cx="17" cy="24" r="10"/><circle cx="31" cy="24" r="10"/>',
 '<path d="M24 8l12 6v10c0 8-5 13-12 16-7-3-12-8-12-16V14z"/><circle cx="24" cy="23" r="4" class="f"/>',
 '<path d="M10 30c0-8 6-14 14-14s14 6 14 14"/><rect x="6" y="30" width="10" height="10" rx="3"/><rect x="32" y="30" width="10" height="10" rx="3"/>'
];
const glyphFor=(k,cat)=>{const o=GLYPH_OVERRIDE[k];if(o)return typeof o==='function'?o():o;const h=k.split('').reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);if(h%3===0)return GLYPH_BY_CAT[cat]||'<rect x="8" y="8" width="32" height="32" rx="10"/><path d="M16 24h16M24 16v16"/>';return EXTRA_GLYPHS[(h>>>2)%EXTRA_GLYPHS.length]||GLYPH_BY_CAT[cat]||'<rect x="8" y="8" width="32" height="32" rx="10"/><path d="M16 24h16M24 16v16"/>'};
const addT=(k,n,d,cat,c1,c2)=>{
  if(!TW.some(t=>t[0]===k))TW.push([k,n,d]);
  CAT[k]=cat;AVC[k]=[c1,c2];if(!GL[k])GL[k]=glyphFor(k,cat);
  if(window.__PM&&!window.__PM[k]){
    const AU=['Havoc Team','Sileo Team','Сообщество Sileo'];
    const h=k.split('').reduce((a,c)=>a+c.charCodeAt(0),0);
    window.__PM[k]={id:'com.sandbox.'+k,ver:'1.'+(1+h%8)+'.'+(h%7),author:AU[h%3],repo:'Havoc',size:14+h%96,long:d+'. Твик для iOS 18 (arm64e). Меняет интерфейс в этой имитации и никак не затрагивает настоящий iPhone.'};
  }
};
addT('locksnow','LockPlus Pro','Снежная тема экрана блокировки: крупные часы, дата и падающие частицы','Экран блокировки','#dbeafe','#5b8bbd');
addT('passfx','LockAnimations','Анимация ввода кода-пароля: пружинные точки и волна по клавишам','Экран блокировки','#a5f3fc','#0e7490');
addT('setbg','SkinnySettings','Свой фон и акцент для приложения Настройки','Система','#c7d2fe','#4338ca');
addT('ttmod','TikTok MOD','Твик для TikTok: открывает меню настроек skytok из Настроек лаунчера','Приложения','#25f4ee','#fe2c55');
addT('ios17','Fake iOS 17','Подмена версии iOS и модели iPhone в «Об устройстве» и «Обновлении ПО»: iOS 17.6.1 на iPhone 11 — как в роликах «iOS 17 ideal for iPhone 11 series»','Система','#c084fc','#4c1d95');
/* ---------- 100 популярных твиков Sileo для кастомизации (имитация) ---------- */
const MORE_TW=[
['afont','A-Font','Системный шрифт и отдельный шрифт часов на экране блокировки','Шрифты','#f0abfc','#86198f'],
['wdbfont','WDBFontOverwrite','Замена системного шрифта без джейлбрейка на поддерживаемых версиях','Шрифты','#fde68a','#b45309'],
['fontover','FontOverwrite','Смена системного шрифта через TrollStore','Шрифты','#bbf7d0','#15803d'],
['sbfont','SnowBoard Font Extension','Шрифты оформления для тем SnowBoard','Шрифты','#bfdbfe','#1d4ed8'],
['emoji','EmojiPort','Новые наборы эмодзи в системе','Шрифты','#fef08a','#ca8a04'],
['jelly','Jellyfish','Часы, дата и виджеты экрана блокировки в едином стиле','Экран блокировки','#93c5fd','#1e3a8a'],
['waqt','Waqt','Погода и дата на экране блокировки','Экран блокировки','#7dd3fc','#0369a1'],
['compl','Complications','Виджеты и показатели на экране блокировки','Экран блокировки','#c4b5fd','#5b21b6'],
['lockglyph','LockGlyph XI','Анимированный значок Face ID на экране блокировки','Экран блокировки','#a7f3d0','#047857'],
['simplepass','SimplePasscodeButtons','Цифры на клавиатуре кода-пароля без букв','Экран блокировки','#e2e8f0','#475569'],
['velvet2','Velvet 2','Баннеры уведомлений на экране блокировки','Экран блокировки','#fbcfe8','#9d174d'],
['orbit','Orbit','Расположение часов и даты на экране блокировки','Экран блокировки','#a5b4fc','#3730a3'],
['dress','Dress','Оформление экрана блокировки и кода-пароля','Экран блокировки','#f9a8d4','#be185d'],
['aperio','Aperio','Минималистичные часы на экране блокировки','Экран блокировки','#e5e7eb','#374151'],
['mitsuha','Mitsuha Forever','Аудиовизуализация музыки на экране блокировки','Экран блокировки','#67e8f9','#155e75'],
['sylph','Sylph','Музыкальный виджет на экране блокировки','Экран блокировки','#fca5a5','#991b1b'],
['kalm','Kalm','Погодный виджет на экране блокировки','Экран блокировки','#fcd34d','#92400e'],
['sbplus','StatusBar+','Цвет и элементы строки состояния','Строка состояния','#fde047','#a16207'],
['juice','Juice','Цветная батарея в строке состояния','Строка состояния','#86efac','#166534'],
['nicebar','NiceBarX','Часы, сеть и батарея в строке состояния','Строка состояния','#c7d2fe','#4338ca'],
['perfecttime','PerfectTime X','Формат и вид времени в строке состояния','Строка состояния','#fda4af','#9f1239'],
['digitalbatt','DigitalBattery13','Процент батареи цифрами в строке состояния','Строка состояния','#6ee7b7','#065f46'],
['datameter','DataMeter','Скорость сети в строке состояния','Строка состояния','#93c5fd','#1d4ed8'],
['battlife','BatteryLife','Подробный индикатор батареи','Строка состояния','#bef264','#3f6212'],
['hidestat','HideStatusBar','Скрыть строку состояния','Строка состояния','#d1d5db','#1f2937'],
['sbtimer','StatusBarTimer','Таймер в строке состояния','Строка состояния','#fdba74','#9a3412'],
['bazzi','Bazzi','Анимация и индикация зарядки батареи','Строка состояния','#fef08a','#854d0e'],
['atria','Atria','Сетка, отступы и размер значков рабочего стола','Рабочий стол','#a5b4fc','#3730a3'],
['homeplus','HomePlus Pro','Расположение значков и виджетов','Рабочий стол','#f0abfc','#701a75'],
['fiveicon','FiveIconDock','Пять значков в доке','Рабочий стол','#fdba74','#9a3412'],
['iconren','IconRenamer','Переименование значков приложений','Рабочий стол','#bae6fd','#075985'],
['boldicons','Bold Icons','Более жирные подписи значков','Рабочий стол','#fecaca','#991b1b'],
['sbicon','SnowBoard Icon Effects','Эффекты значков для тем SnowBoard','Рабочий стол','#c4b5fd','#4c1d95'],
['sbdock','SnowBoard Dock Extension','Оформление дока для тем SnowBoard','Рабочий стол','#99f6e4','#115e59'],
['sbstatus','SnowBoard Status Bar Extension','Оформление строки состояния для SnowBoard','Рабочий стол','#bdd7ff','#1e40af'],
['badgebar','BadgeBar','Счётчики уведомлений в строке состояния','Рабочий стол','#fda4af','#881337'],
['cleardock','ClearDock','Прозрачный док без фона','Рабочий стол','#e0e7ff','#312e81'],
['dockx','DockX','Размер и вид дока','Рабочий стол','#fbcfe8','#831843'],
['griddy','Griddy','Плотная сетка значков','Рабочий стол','#bbf7d0','#14532d'],
['cuboid','Cuboid','Отступы и размер значков','Рабочий стол','#fde68a','#78350f'],
['iconizer','Iconizer','Тени и объём значков','Рабочий стол','#a7f3d0','#064e3b'],
['blankicons','BlankIcons','Пустые места для значков','Рабочий стол','#e5e7eb','#374151'],
['folderenh','FolderEnhancer','Улучшенные папки приложений','Рабочий стол','#fcd34d','#78350f'],
['nodots','NoPageDots','Скрыть точки страниц и поиск','Рабочий стол','#cbd5e1','#334155'],
['nospotlight','NoSpotlight','Убрать поиск с рабочего стола','Рабочий стол','#d8b4fe','#581c87'],
['blurrybadges','BlurryBadges','Размытые бейджи уведомлений','Рабочий стол','#f9a8d4','#9d174d'],
['xenhtml','Xen HTML','HTML-виджеты на рабочем столе','Рабочий стол','#7dd3fc','#0c4a6e'],
['xeninfo','XenInfo','Данные погоды и батареи для Xen HTML','Рабочий стол','#93c5fd','#1e3a8a'],
['snapback','SnapBack','Возврат значков на место после перетаскивания','Рабочий стол','#fdba74','#7c2d12'],
['fivecol','FiveColumns','Пять колонок значков на рабочем столе','Рабочий стол','#fca5a5','#7f1d1d'],
['ccmodules','CCModules','Дополнительные модули Пункта управления','Пункт управления','#93c5fd','#1e3a8a'],
['ccsupport','CCSupport','Поддержка модулей Пункта управления','Пункт управления','#bfdbfe','#1d4ed8'],
['magma','Magma Evo','Цвета и стиль Пункта управления','Пункт управления','#f0abfc','#6b21a8'],
['prysm','Prysm','Полностью новый Пункт управления','Пункт управления','#a5f3fc','#155e75'],
['ccvpn','CCVPN','VPN в Пункте управления','Пункт управления','#86efac','#166534'],
['cconoff','CC On/Off','Тумблеры в Пункте управления','Пункт управления','#fde047','#854d0e'],
['ccplus','Control Center+','Дополнительные плитки Пункта управления','Пункт управления','#c4b5fd','#4c1d95'],
['realcc','RealCC','Настоящее отключение Wi-Fi и Bluetooth из Пункта управления','Пункт управления','#fca5a5','#991b1b'],
['axon','Axon','Группировка уведомлений по приложениям','Уведомления','#fbcfe8','#9d174d'],
['grupi','Grupi','Группы уведомлений с раскрытием','Уведомления','#ddd6fe','#5b21b6'],
['stackxi','StackXI','Уведомления стопкой','Уведомления','#bfdbfe','#1e40af'],
['bannersounds','BannerSounds','Свои звуки для баннеров уведомлений','Уведомления','#fde68a','#92400e'],
['colorbanners','ColorBanners 3','Цвет баннеров под цвет приложения','Уведомления','#f9a8d4','#9d174d'],
['notifclear','ClearNotifications','Быстрая очистка уведомлений','Уведомления','#e2e8f0','#475569'],
['swipe','SwipeSelection','Курсор свайпом по клавиатуре','Клавиатура','#a5b4fc','#3730a3'],
['swipepro','SwipeSelection Pro','Свайпы по клавиатуре и выделение текста','Клавиатура','#c7d2fe','#4338ca'],
['diskey','DismissKeyboard','Скрыть клавиатуру касанием','Клавиатура','#bae6fd','#075985'],
['nudgeys','Nudekeys','Свои цвета и вид клавиатуры','Клавиатура','#fbcfe8','#9d174d'],
['colorkey','ColorKeyboard','Цветные темы клавиатуры','Клавиатура','#fcd34d','#92400e'],
['realkeys','RealKeys','Объёмные клавиши клавиатуры','Клавиатура','#d1d5db','#374151'],
['barmoji','Barmoji','Панель эмодзи над клавиатурой','Клавиатура','#fef08a','#a16207'],
['haptickb','HapticKeyboard','Вибрация при наборе текста','Клавиатура','#bbf7d0','#166534'],
['shuffle','Shuffle','Упрощённые Настройки','Система','#c7d2fe','#4338ca'],
['preforg','PreferenceOrganizer 2','Порядок разделов в Настройках','Система','#fde68a','#92400e'],
['springtomize','Springtomize 5','Тонкая настройка системы в одном твике','Система','#f9a8d4','#9d174d'],
['noslow','NoSlowAnimations','Ускорить анимации интерфейса','Система','#a5f3fc','#0e7490'],
['fakeclock','FakeClockUp','Скорость системных анимаций','Система','#bae6fd','#0369a1'],
['barrel','Barrel','3D-переворот страниц рабочего стола','Система','#c4b5fd','#5b21b6'],
['genie','Genie','Анимация закрытия приложений','Система','#a7f3d0','#047857'],
['appssync','AppSync Unified','Установка неподписанных IPA','Система','#86efac','#166534'],
['choicy','Choicy','Отключение твиков для выбранных приложений','Система','#fecaca','#991b1b'],
['crane','Crane','Несколько аккаунтов в приложениях','Система','#fde047','#854d0e'],
['powersel','PowerSelector','Расширенное меню питания','Система','#fdba74','#9a3412'],
['appstorepp','AppStore++','Смена региона и версий App Store','Система','#93c5fd','#1d4ed8'],
['nobetaalert','NoBetaAlert','Убрать напоминание о бета-версии','Система','#e5e7eb','#374151'],
['icleaner','iCleaner Pro','Чистка мусора и кэша','Система','#bef264','#3f6212'],
['nolowpower','NoLowPowerAlert','Убрать окно низкого заряда','Система','#fef08a','#854d0e'],
['flexing','FLEXing','Отладка и просмотр интерфейса приложений','Система','#d8b4fe','#6b21a8'],
['filza','Filza File Manager','Файловый менеджер для iOS','Система','#fdba74','#9a3412'],
['newterm','NewTerm 3','Терминал для iOS','Система','#d1d5db','#111827'],
['respring','Respring','Кнопка респринга в меню питания','Система','#a5b4fc','#3730a3'],
['watusi','Watusi','Расширенные функции для WhatsApp','Приложения','#86efac','#166534'],
['uyou','uYou+','Улучшенный YouTube','Приложения','#fca5a5','#991b1b'],
['ytreborn','YouTube Reborn','Настройки YouTube','Приложения','#fecaca','#b91c1c'],
['spotplus','SpotifyPlus','Дополнительные функции Spotify','Приложения','#86efac','#15803d'],
['rocket','Rocket','Твик для Instagram','Приложения','#f9a8d4','#9d174d'],
['bhtwitter','BHTwitter','Твик для X (Twitter)','Приложения','#bae6fd','#0369a1'],
['phantom','Phantom','Твик для Snapchat','Приложения','#fde047','#a16207'],
['carbridge','CarBridge','Приложения на экране CarPlay','Приложения','#c7d2fe','#3730a3'],
['colorflow','ColorFlow','Цвета интерфейса Музыки под обложку','Приложения','#f0abfc','#86198f']
];
MORE_TW.forEach(t=>addT(t[0],t[1],t[2],t[3],t[4],t[5]));
/* ---------- ещё 26 твиков: популярные для iOS 18 и функции iOS 18 (имитация) ---------- */
const MORE_TW2=[
['snapper3','Snapper 3','Скриншоты с разметкой поверх приложений','Система','#fde68a','#b45309'],
['copylog','Copylog','История буфера обмена с поиском','Система','#bfdbfe','#1d4ed8'],
['otadisabler','OTADisabler','Блокирует обновления iOS по воздуху','Система','#fecaca','#991b1b'],
['noplssocsp','NoPlsOCSP','Отключает проверку сертификатов OCSP','Система','#bbf7d0','#15803d'],
['powercuff','Powercuff','Ограничение производительности ради экономии батареи','Система','#bef264','#3f6212'],
['santander','Santander','Файловый менеджер с доступом к файловой системе','Система','#fdba74','#9a3412'],
['safariplus','Safari Plus','Загрузки, вкладки и настройки Safari','Приложения','#93c5fd','#1e40af'],
['eevee','EeveeSpotify','Spotify без рекламы и с текстами песен','Приложения','#86efac','#15803d'],
['ytlite','YTLitePlus','Гибкие настройки YouTube: реклама, качество, жесты','Приложения','#fca5a5','#b91c1c'],
['isponsor','iSponsorBlock','Автопропуск спонсорских вставок в YouTube','Приложения','#fecaca','#7f1d1d'],
['bhtiktok','BHTikTok','Дополнительные функции TikTok','Приложения','#a5f3fc','#0e7490'],
['enmity','Enmity','Плагины и темы для Discord','Приложения','#c4b5fd','#4c1d95'],
['cylreb','Cylinder Reborn','3D-переворот страниц рабочего стола','Рабочий стол','#a5b4fc','#3730a3'],
['darkicons','Dark Icons','Тёмные значки как в iOS 18','Значки','#94a3b8','#0f172a'],
['tintedicons','Tinted Icons','Тонированные значки как в iOS 18','Значки','#c4b5fd','#4338ca'],
['largeicons','Large Icons','Крупные значки как в iOS 18','Значки','#fdba74','#c2410c'],
['nolabels18','No Labels','Скрыть подписи под значками','Рабочий стол','#cbd5e1','#334155'],
['dockblur','Dock Blur','Стеклянный размытый док как в iOS 18','Док','#bae6fd','#0369a1'],
['glasscc','Glass CC','Стеклянные плитки Пункта управления','Пункт управления','#a5f3fc','#155e75'],
['cc18','Control Center 18','Пункт управления в стиле iOS 18','Пункт управления','#93c5fd','#1d4ed8'],
['bigclock','Big Clock','Крупные часы на экране блокировки','Экран блокировки','#f9a8d4','#be185d'],
['minimalclock','Minimal Clock','Тонкие часы на экране блокировки','Экран блокировки','#e5e7eb','#374151'],
['nowplaying','Now Playing','Плеер на экране блокировки','Экран блокировки','#f0abfc','#86198f'],
['weatherlock','Weather Lock','Погода на экране блокировки','Экран блокировки','#7dd3fc','#0369a1'],
['haptic','Haptic Feedback','Тактильный отклик при нажатиях','Система','#fbcfe8','#9d174d'],
['smoothscroll','Smooth Scrolling','Плавная прокрутка списков и страниц','Система','#a7f3d0','#047857']
];
MORE_TW2.forEach(t=>addT(t[0],t[1],t[2],t[3],t[4],t[5]));
/* ---------- ещё 8 твиков Sileo ---------- */
const MORE_TW3=[
['velvet','Velvet','Градиентная рамка и мягкое свечение у баннеров уведомлений','Уведомления','#c4b5fd','#4c1d95'],
['colorbadges','ColorBadges','Разноцветные метки уведомлений вместо красных','Рабочий стол','#fca5a5','#b91c1c'],
['battx','BatteryPercentX','Процент заряда прямо в строке состояния','Строка состояния','#bbf7d0','#15803d'],
['snowboard','SnowBoard','Темы оформления и объёмные значки для всей системы','Значки','#93c5fd','#1d4ed8'],
['dockcolor','DockColor','Цветной стеклянный фон дока под обои','Док','#fde68a','#b45309'],
['alderis','Alderis','Фиолетовый акцент в переключателях и Настройках','Система','#d8b4fe','#6b21a8'],
['classicdock','ClassicDock','Док со скруглением как в iOS 16','Док','#cbd5e1','#334155'],
['smartbattery','SmartBattery','Умный контроль энергосбережения и жёлтый индикатор заряда','Система','#bef264','#3f6212']
];
MORE_TW3.forEach(t=>addT(t[0],t[1],t[2],t[3],t[4],t[5]));
/* ---------- ещё 10 твиков из подборок TikTok «джейлбрейк Айфон» (iOS 16–18, имитация) ---------- */
const MORE_TW4=[
['zeppelin','Zeppelin','Замена надписи оператора в строке состояния на свой текст или логотип','Строка состояния','#fde68a','#b45309'],
['cowabunga','Cowabunga Lite','Кастомизация без джейлбрейка: стеклянная строка состояния и процент батареи','Строка состояния','#bae6fd','#0369a1'],
['battoolkit','Battery Toolkit','Ограничение зарядки и защита батареи: процент не поднимается выше лимита','Строка состояния','#86efac','#166534'],
['nugget','Nugget','Кастомизация iOS 17–18 без джейлбрейка: приветствие и плашка Nugget на экране блокировки','Экран блокировки','#f9a8d4','#9d174d'],
['misaka','Misaka','Твик-инъектор без джейлбрейка: неоновые рамки виджетов, дока и значков','Рабочий стол','#c4b5fd','#5b21b6'],
['trollfools','TrollFools','Внедрение твиков в приложения через TrollStore: плашка о внедрённых твиках внутри приложений','Приложения','#a5f3fc','#0e7490'],
['livecontainer','LiveContainer','Запуск приложений без установки: чип LiveContainer со счётчиком приложений на рабочем столе','Приложения','#fdba74','#9a3412'],
['serotonin','Serotonin','Полу-джейлбрейк iOS 16: радужное свечение по краям экрана','Система','#f0abfc','#86198f'],
['purekfd','PureKFD','Твики через KFD-эксплойт: неоновая рамка дока и цветные точки страниц','Система','#fca5a5','#991b1b'],
['bootstrap','Bootstrap','Рутлесс-окружение для твиков на iOS 16–18: индикатор активного Bootstrap в строке состояния','Система','#bbf7d0','#15803d']
];
MORE_TW4.forEach(t=>addT(t[0],t[1],t[2],t[3],t[4],t[5]));
TS.zeppelin=[Tx('txt','Текст или логотип','Anon'),Ch('st','Стиль',['Обычный','Жирный','Тонкий'],1)];
TS.cowabunga=[Sw('glass','Стеклянная строка состояния',true),Sw('pct','Процент батареи',true)];
TS.battoolkit=[Rg('lim','Предел зарядки',60,100,5,80,'%'),Sw('badge','Зелёный индикатор',true)];
TS.nugget=[Tx('txt','Текст приветствия','Добро пожаловать в iOS 18'),Sw('pill','Плашка Nugget',true)];
TS.misaka=[Ch('g','Свечение',['Фиолетовое','Голубое','Розовое'],0)];
TS.trollfools=[Sw('badge','Плашка в приложениях',true)];
TS.livecontainer=[Sw('count','Показывать счётчик приложений',true)];
TS.serotonin=[Rg('glow','Сила свечения',10,80,5,45,'%')];
TS.purekfd=[Sw('dots','Цветные точки страниц',true)];
TS.bootstrap=[Sw('badge','Индикатор Bootstrap',true)];
TW.forEach(t=>{if(!GL[t[0]])GL[t[0]]=glyphFor(t[0],CAT[t[0]]||'Система')});
/* настройки шрифтовых твиков */
TS.afont=[Fp('f','Системный шрифт'),Fp('clk','Шрифт часов',0),Sw('b','Полужирный')];
TS.wdbfont=[Fp('f','Шрифт')];
TS.fontover=[Fp('f','Шрифт')];
TS.sbfont=[Fp('f','Шрифт')];
const FONT_TW=[['afont','f','clk'],['wdbfont','f'],['fontover','f'],['sbfont','f']];
function applyFonts(){
  const p=q('#ph');if(!p)return;
  let fam='',clock=null,active=false;
  for(const row of FONT_TW){
    const k=row[0];if(!S.t[k])continue;
    active=true;const fv=cf(k,row[1]);
    if(fv)fam=ffx(fv);
    if(row[2]){const cv=cf(k,row[2]);clock=cv?ffx(cv):fam}
    break;
  }
  if(active){
    p.style.fontFamily=fam;
    if(fam)document.fonts?.load(`16px ${fam}`).catch(()=>{});
    const big=q('#big');
    if(big&&!S.t.clk&&!S.t.nexus&&!S.t.souv&&!S.t.analog)big.style.fontFamily=clock!==null?(clock||fam||''):(fam||'');
    if(active&&cf(FONT_TW.find(r=>S.t[r[0]])[0],'b'))p.style.fontWeight='600';
  }
  applyXen();
}
function applyXen(){
  const p=q('#ph');if(!p)return;
  let w=q('#xenw');
  if(!w){w=document.createElement('div');w.id='xenw';p.append(w)}
  if(!S.t.xenhtml){w.innerHTML='';return}
  const d=new Date(),hh=String(d.getHours()).padStart(2,'0'),mm=String(d.getMinutes()).padStart(2,'0');
  w.innerHTML=`<span>🕒 ${hh}:${mm}</span><span>Xen HTML · виджет</span>`;
}
const defaults=()=>{
  S.t=S.t||{};
  if(!S.mig18){S.mig18=true;['locksnow','passfx','setbg'].forEach(k=>{S.t[k]=false})}
  ['locksnow','passfx','setbg'].forEach(k=>{if(S.t[k]===undefined)S.t[k]=false});
  if(S.t.ttmod===undefined)S.t.ttmod=false;
  ui();sky();
};

/* ---------- иконка и приложение TikTok MOD ---------- */
/* TikTok не является встроенным приложением лаунчера: иконка появляется только при установленном твике */
function injectTT(){
  const g=q('#grid');if(!g)return;
  const old=g.querySelector('.ic[data-tt]');if(old)old.remove();
}

/* ---------- значки уведомлений на иконках ---------- */
const BADGES={'TikTok':12,'Силео':3,'TrollStore':2,'Настройки':1,'Заметки':1};
function decorate(){
  const u=ui();
  document.querySelectorAll('#grid .ic,#dock .ic').forEach(btn=>{
    const nm=btn.lastChild&&btn.lastChild.nodeType===3?btn.lastChild.textContent.trim():btn.textContent.trim();
    const i=btn.querySelector('i');
    if(!i)return;
    const n=BADGES[nm];
    let b=i.querySelector('.bdg');
    if(!u.badges||!n){if(b)b.remove();return}
    if(!b){b=document.createElement('b');b.className='bdg';i.append(b)}
    b.textContent=n>99?'99+':n;
    let col='auto';
    if(S.t.cbadge&&typeof cf==='function'){
      const m=cf('cbadge','m');
      if(m&&m!=='m'&&m!=0)col=cf('cbadge','c')||'#ff9f0a';
    }
    if(col==='auto'){
      col=(i.style.getPropertyValue('--c')||'').trim();
      if(!/^#[0-9a-f]{6}$/i.test(col))col='#ff3b30';
      const r=parseInt(col.slice(1,3),16),g=parseInt(col.slice(3,5),16),bl=parseInt(col.slice(5,7),16);
      const mx=Math.max(r,g,bl),mn=Math.min(r,g,bl);
      if(mx-mn<45||mx>235)col='#ff3b30';
    }
    b.style.setProperty('--bdg',col);
  });
}

/* ---------- снежная тема блокировки ---------- */
function snowLayer(){
  const lock=q('#lock');if(!lock)return;
  let fx=lock.querySelector('.snowfx');
  if(!fx){
    fx=document.createElement('div');fx.className='snowfx';
    for(let i=0;i<38;i++){
      const f=document.createElement('i'),sz=(2.5+Math.random()*5).toFixed(1);
      f.style.left=(Math.random()*100).toFixed(2)+'%';
      f.style.width=f.style.height=sz+'px';
      f.style.animationDuration=(5+Math.random()*8).toFixed(1)+'s';
      f.style.animationDelay=(-Math.random()*13).toFixed(1)+'s';
      f.style.setProperty('--dx',(Math.random()*90-45).toFixed(0)+'px');
      f.style.setProperty('--op',(0.35+Math.random()*0.6).toFixed(2));
      fx.append(f);
    }
    lock.prepend(fx);
  }
  fx.style.display=S.t.locksnow?'block':'none';
  let nm=lock.querySelector('.lksnow-name');
  if(!nm){nm=document.createElement('div');nm.className='lksnow-name';lock.append(nm)}
  const nmv=(ui().lockname||'').trim();
  nm.textContent=nmv;
  nm.style.display=(S.t.locksnow&&nmv)?'block':'none';
}

/* ---------- синхронизация оформления ---------- */
function syncUi(){
  const u=ui(),app=q('#app');
  if(app){
    app.classList.remove('setbg-dark','setbg-grad','setbg-snow');
    if(u.bg!=='auto')app.classList.add('setbg-'+u.bg);
    app.style.setProperty('--sty-acc',u.acc);
  }
  snowLayer();injectTT();decorate();
}

/* ---------- страница «Фон и значки» в Настройках ---------- */
const ACC=[['#007aff','Синий'],['#af52de','Фиолетовый'],['#ff2d55','Розовый'],['#34c759','Зелёный'],['#ff9500','Оранжевый'],['#ff3b30','Красный']];
const BADS=[['auto','Как у значка'],['#ff3b30','Красный'],['#ff9500','Оранжевый'],['#34c759','Зелёный'],['#0a84ff','Синий'],['#af52de','Фиолетовый']];
function openStyle(){
  const B=q('#body');if(!B)return;
  q('#title').textContent='Фон и значки';
  const u=ui();B.innerHTML='';
  const el=(t,c,txt)=>{const e=document.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e};
  const back=el('div','row nav');back.innerHTML='<span>‹ Настройки</span>';back.onclick=()=>settings();B.append(back);
  const sec=t=>B.append(el('div','sty-sec',t));
  const saveRe=fn=>{fn();save();syncUi();openStyle()};
  sec('Фон настроек');
  const tiles=el('div','sty-tiles');
  [['auto','Системный','t0'],['dark','Тёмный','t1'],['grad','Градиент','t2'],['snow','Снежный','t3']].forEach(([k,n,c])=>{
    const b=el('button','sty-tile '+c+(u.bg===k?' sel':''));b.innerHTML='<i></i><u></u><b></b><span>'+n+'</span>';
    b.onclick=()=>saveRe(()=>u.bg=k);tiles.append(b);
  });
  B.append(tiles);
  sec('Акцент');
  const sw=el('div','sty-swatches');
  ACC.forEach(([c,n])=>{const b=el('button','sty-sw2'+(u.acc===c?' sel':''));b.style.background=c;b.title=n;b.onclick=()=>saveRe(()=>u.acc=c);sw.append(b)});
  B.append(sw);
  sec('Экран блокировки');
  const lr=el('div','sty-swrow');
  lr.innerHTML='<div><b>Снежная тема</b><small>LockPlus Pro · частицы и крупные часы</small></div>';
  const lsw=el('button','sty-sw'+(S.t.locksnow?' on':''));lsw.onclick=()=>saveRe(()=>S.t.locksnow=!S.t.locksnow);lr.append(lsw);B.append(lr);
  const nr=el('div','sty-swrow');
  nr.innerHTML='<div><b>Имя на блокировке</b><small>Необязательно · показывается под часами</small></div>';
  const inp=document.createElement('input');inp.value=u.lockname;inp.maxLength=18;
  inp.style.cssText='width:120px;text-align:right;background:transparent!important;border:0!important;border-radius:0;box-shadow:none!important;-webkit-appearance:none;appearance:none;font:600 15px -apple-system,system-ui;color:inherit;outline:none;padding:0';
  inp.oninput=()=>{u.lockname=inp.value;save();snowLayer()};
  nr.append(inp);B.append(nr);
  sec('Уведомления');
  const br=el('div','sty-swrow');
  br.innerHTML='<div><b>Значки на иконках</b><small>Как на iPhone: красный счётчик уведомлений</small></div>';
  const bsw=el('button','sty-sw'+(u.badges?' on':''));bsw.onclick=()=>saveRe(()=>u.badges=!u.badges);br.append(bsw);B.append(br);
  const curCol=()=>{
    if(S.t.cbadge&&typeof cf==='function'){const m=cf('cbadge','m');if(m&&m!=='m'&&m!=0)return cf('cbadge','c')||'#ff9f0a'}
    return 'auto';
  };
  const bswr=el('div','sty-swrow');
  bswr.innerHTML='<div><b>ColorBadges</b><small>Цвет значков уведомлений</small></div>';
  const mini=el('span','');mini.style.cssText='display:flex;gap:7px;align-items:center';
  BADS.slice(1,5).forEach(([c])=>{const d=el('i');d.style.cssText='width:14px;height:14px;border-radius:50%;background:'+c;mini.append(d)});
  bswr.append(mini);B.append(bswr);
  const sw2=el('div','sty-swatches');
  BADS.forEach(([c,n])=>{
    const b=el('button','sty-sw2'+(curCol()===c?' sel':''));
    b.style.background=c==='auto'?'linear-gradient(135deg,#ff3b30,#0a84ff,#34c759)':c;
    b.title=n;b.onclick=()=>saveRe(()=>{
      S.tc=S.tc||{};
      if(c==='auto'){S.t.cbadge=true;S.tc.cbadge=Object.assign({},S.tc.cbadge,{m:0})}
      else{S.t.cbadge=true;S.tc.cbadge=Object.assign({},S.tc.cbadge,{m:1,c:c})}
      if(S.t.cbadge===false)S.t.cbadge=true;
    });sw2.append(b);
  });
  B.append(sw2);
  const prev=el('div','sty-prev');
  [['Сообщения','💬','#34c759',2],['Почта','✉️','#0a84ff',8],['TikTok','🎵','#111',12]].forEach(([n,e,c,k])=>{
    const d=el('div','pv'),i=el('div','pvi',e);i.style.background=c==='#111'?'#111':c;
    const b=el('b','bdg',String(k));b.style.setProperty('--bdg',curCol()==='auto'?c:curCol());i.append(b);
    d.append(i,el('span','',n));prev.append(d);
  });
  B.append(prev);
  B.append(el('div','sty-note','Это имитация: фон, акцент и цвет значков применяются только внутри лаунчера. Оригинальные твики LockPlus Pro, LockAnimations, SkinnySettings и ColorBadges для iPhone здесь не устанавливаются.'));
}
const setPrev=settings;
settings=p=>{
  setPrev(p);
  if(p)return;
  const B=q('#body');if(!B)return;
  const r=document.createElement('div');r.className='row nav';
  r.innerHTML='<span>Фон и значки<small>Оформление настроек и цвет уведомлений</small></span><em class="val">Открыть ›</em>';
  r.onclick=openStyle;B.prepend(r);
  const skyR=document.createElement('div');skyR.className='row nav';
  skyR.innerHTML='<span>Имитация Sky Tok<small>skytok · меню настроек мода и функции TikTok</small></span><em class="val">Открыть ›</em>';
  skyR.onclick=()=>openTikTok('settings');B.prepend(skyR);
};

/* ---------- skytok: настройки мода (имитация интерфейса из фото) ---------- */
const SKY_DEF={v:'2.1.1',
 f_dl:1,f_ambient:1,f_antihdr:0,f_sponsor:0,f_dateregion:1,f_exactdates:1,f_speed:0,f_vibebit:0,f_storylikes:0,f_desc:0,f_feedanim:'стопка',
 f_noads:1,f_nolive:0,f_noai:0,f_hashfilter:0,f_hidden:'нет',f_nocollections:0,f_norepeat:0,
 f_copyat:1,f_repocomment:1,f_fullcomments:0,f_commentbg:'нет',
 p_readall:1,p_nolikes:0,p_nocomments:0,p_nofollowers:0,p_nomention:0,p_nogroups:0,p_covers:1,p_antiaging:1,p_region:1,p_country:'Казахстан',
 s_extend:1,s_days:'1 день',s_auto:1,s_notify:0,s_keep:1,
 a_shape:'Круг',a_border:1,a_bcolor:'Розовый',a_rings:1,a_live:0,
 o_lang:'Русский',o_design:'Material 3',o_accent:'Фиолетовый',o_sat:'200%',o_tabbar:1,o_plus:'Сверху',o_profile:1,o_nick:'Розовый',o_style:'Вращение',o_speed:'1×',o_icon:'Sky TikTok',o_taco:0,o_tabs:'все',
 ft_global:1,ft_family:'Моноширинный',ft_size:'100%',ft_emoji:'Как в TikTok',
 e_snow:0,e_zero:0,e_blur:0,e_room:'Выкл',
 x_logs:0
};
const sky=()=>{S.sky=Object.assign({},SKY_DEF,S.sky||{});return S.sky};
const setSky=(k,v)=>{const o=sky();o[k]=v;save();applySky()};
const SKY_ACC={'Фиолетовый':'#7b7ff6','Синий':'#4f8dff','Розовый':'#ff5c9a','Зелёный':'#34c759','Оранжевый':'#ff9f0a','Красный':'#ff453a','Голубой':'#32ade6','Мятный':'#5ee0c0','Белый':'#f2f4ff'};
const SKY_COL={'Розовый':'#ff7ab8','Фиолетовый':'#a78bfa','Синий':'#60a5fa','Зелёный':'#4ade80','Оранжевый':'#fb923c','Красный':'#f87171','Белый':'#ffffff','Голубой':'#38bdf8'};
const FLAGS={'Казахстан':'🇰🇿','Россия':'🇷🇺','Беларусь':'🇧🇾','Украина':'🇺🇦','США':'🇺🇸','Германия':'🇩🇪','Турция':'🇹🇷','Япония':'🇯🇵'};
const FAMS={'Системный':'-apple-system,system-ui,sans-serif','Моноширинный':'ui-monospace,"SF Mono",Menlo,Consolas,monospace','Округлый':'ui-rounded,"SF Pro Rounded",system-ui,sans-serif','С засечками':'Georgia,"Times New Roman",serif'};
function applySky(root){
  const o=sky(),el=root||q('.skwrap')||q('.sk');if(!el)return;
  el.style.setProperty('--sk-acc',SKY_ACC[o.o_accent]||SKY_ACC['Фиолетовый']);
  el.style.setProperty('--sk-sat',String((parseInt(o.o_sat,10)||200)/100));
  if(o.ft_global){
    el.style.setProperty('--sk-ff',FAMS[o.ft_family]||FAMS['Системный']);
    el.style.setProperty('--sk-fs',String((parseInt(o.ft_size,10)||100)/100));
  }else{el.style.removeProperty('--sk-ff');el.style.removeProperty('--sk-fs')}
}

/* иконки: белые глифы на сиреневой розетке */
const IC={
 grid:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 palette:'<path d="M12 3a9 9 0 1 0 0 18h1.5a2.5 2.5 0 0 0 0-5H12a2 2 0 0 1 0-4h4a5 5 0 0 0 5-5 4 4 0 0 0-4-4z"/><circle cx="7.5" cy="10" r=".9"/><circle cx="10" cy="6.5" r=".9"/><circle cx="14.5" cy="6.5" r=".9"/>',
 eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
 eyeoff:'<path d="M3 3l18 18M10.5 6a10 10 0 0 1 1.5-.2c6 0 9.5 6.2 9.5 6.2a17 17 0 0 1-3 3.7M6.5 7.5A17 17 0 0 0 2.5 12S6 18.2 12 18.2c1.2 0 2.3-.2 3.3-.5"/><path d="M9.8 9.8a3 3 0 0 0 4.4 4.4"/>',
 flame:'<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3 .5-5.5 1-8.5z"/>',
 user:'<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c.8-3.7 3.5-6 7-6s6.2 2.3 7 6"/>',
 sparkle:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M18.5 15.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
 heart:'<path d="M12 20.3 4.6 13a4.7 4.7 0 0 1 6.6-6.7l.8.8.8-.8A4.7 4.7 0 0 1 19.4 13z"/>',
 swap:'<path d="M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.2"/>',
 gear:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/>',
 dl:'<path d="M12 3v12M7.5 10.5 12 15l4.5-4.5M4 20h16"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8"/>',
 skip:'<path d="M4 6l6 6-6 6zM12 6l6 6-6 6zM20 6v12"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
 cal:'<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
 speed:'<path d="M4 17a8 8 0 1 1 16 0"/><path d="M12 17l4-6"/>',
 wave:'<path d="M3 12h2l2-5 3 10 3-13 3 11 2-3h3"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
 lock:'<rect x="5" y="10" width="14" height="10" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
 ghost:'<path d="M5 20V10a7 7 0 0 1 14 0v10l-2.3-2-2.4 2-2.3-2-2.3 2-2.4-2z"/><circle cx="9.5" cy="11" r="1"/><circle cx="14.5" cy="11" r="1"/>',
 bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
 link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.2 1.2"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.2-1.2"/>',
 file:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>',
 trash:'<path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13"/>',
 copy:'<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
 gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8c-2-4-6-3-5 0M12 8c2-4 6-3 5 0"/>',
 shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
 tabs:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M9 5v14"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 img:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="M4 17l5-5 4 4 3-3 4 4"/>',
 refresh:'<path d="M20 11a8 8 0 0 0-14.5-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5L20 16M20 20v-4h-4"/>',
 list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
 comment:'<path d="M4 5h16v11H8l-4 3z"/>',
 users:'<circle cx="9" cy="9" r="3.2"/><path d="M3.5 19c.6-3 2.8-5 5.5-5s4.9 2 5.5 5M16 6.2a3 3 0 0 1 0 5.6M17.5 14.3c2.1.4 3.6 2.1 4 4.7"/>',
 at:'<circle cx="12" cy="12" r="4"/><path d="M16 8v5a2.5 2.5 0 0 0 5 0v-1a9 9 0 1 0-3.5 7.1"/>',
 group:'<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M2.5 19c.5-3 2.5-5 5.5-5s5 2 5.5 5M13 14.4c2.5-.6 5.5 1 6.5 4.6"/>',
 play:'<path d="M7 4l13 8-13 8z"/>'
};
const ROSE=(()=>{let d='';const n=12,R=28,r=17;for(let i=0;i<n;i++){const a0=(i*30-90)*Math.PI/180,a1=(i*30+15-90)*Math.PI/180,a2=((i+1)*30-90)*Math.PI/180;const p=(rad,a)=>[(24+rad*Math.cos(a)).toFixed(2),(24+rad*Math.sin(a)).toFixed(2)];const [x0,y0]=p(r,a0),[cx,cy]=p(R,a1),[x1,y1]=p(r,a2);if(i===0)d+=`M${x0} ${y0}`;d+=`Q${cx} ${cy} ${x1} ${y1}`}return d+'Z'})();
function ico(name){
  if(!name)return '';
  const inner=IC[name];
  const g=inner?`<svg class="gl" viewBox="0 0 24 24">${inner}</svg>`:`<b class="glt">${esc(name)}</b>`;
  return `<span class="sk-ic"><svg class="ro" viewBox="0 0 48 48"><path d="${ROSE}"/></svg>${g}</span>`;
}

const SKY_INFO={
 f_dl:'Загрузки: скачивание видео без водяного знака и в лучшем качестве.',
 f_ambient:'Ambient-режим: фон плеера подстраивается под цвета видео.',
 f_dateregion:'Дата и регион: показывать дату и страну публикации видео.',
 f_exactdates:'Точные даты: вместо «2 дня назад» — точная дата.',
 f_noads:'Без рекламы: рекламные вставки в ленте пропускаются.',
 f_copyat:'Копировать без @: при копировании ссылки ник автора не подставляется.',
 f_repocomment:'Репост комментов: можно репостить комментарии в свои видео.',
 p_readall:'Прочитать всё: все чаты помечаются прочитанными без открытия.',
 p_covers:'Обложки: своя обложка для профиля и видео.',
 p_antiaging:'Антивыгорание: аккаунт не помечается как неактивный.',
 p_region:'Регион: подмена региона для ленты и рекомендаций.',
 o_tabbar:'Новый таббар: современная нижняя панель с плавающей кнопкой «+».',
 o_profile:'Новый вид профиля: сетка и шапка профиля в новом стиле.',
 s_extend:'Продление огоньков: серия переписок сохраняется, даже если вы не заходили.',
 a_border:'Обводка: цветная рамка вокруг аватара.',
 ft_global:'Шрифт везде: применить выбранный шрифт ко всему интерфейсу.'
};
const INFOHTML=k=>`<i class="sk-i" data-info="${k}">i</i>`;

const SKY_PAGES={
 functions:{title:'Функции',groups:[
  {rows:[
   {t:'sw',k:'f_dl',l:'Загрузки',ic:'dl',info:1},
   {t:'sw',k:'f_ambient',l:'Ambient-режим',ic:'sun',info:1},
   {t:'sw',k:'f_antihdr',l:'Анти-HDR',s:'HDR-видео как обычные, без пересветов',ic:'sun'},
   {t:'sw',k:'f_sponsor',l:'Пропуск спонсоров',s:'рекламные вставки в видео пропускаются',ic:'skip'},
   {t:'sw',k:'f_dateregion',l:'Дата и регион',ic:'clock',info:1},
   {t:'sw',k:'f_exactdates',l:'Точные даты',ic:'cal',info:1},
   {t:'sw',k:'f_speed',l:'Запоминать скорость',s:'выбранная скорость остаётся для следующих видео',ic:'speed'},
   {t:'sw',k:'f_vibebit',l:'Вибрация в такт',s:'телефон отбивает бит звуком',ic:'wave'},
   {t:'sw',k:'f_storylikes',l:'Счётчик лайков истории',s:'над лайком истории — сколько просмотров',ic:'chart'},
   {t:'sw',k:'f_desc',l:'Описание под видео',s:'описание видео скрыто, открывается по нажатию',ic:'info'},
   {t:'sel',k:'f_feedanim',l:'Анимация ленты',ic:'play',opts:['стопка','слайдер','затухание']}
  ]},
  {rows:[
   {t:'sw',k:'f_noads',l:'Без рекламы',ic:'eyeoff',info:1},
   {t:'sw',k:'f_nolive',l:'Без LIVE',s:'прямые эфиры не попадают в ленту',ic:'play'},
   {t:'sw',k:'f_noai',l:'Без ИИ-видео',s:'созданные ИИ — по метке TikTok',ic:'sparkle'},
   {t:'sw',k:'f_hashfilter',l:'Фильтр хэштегов',s:'видео с этими хэштегами не показываются',ic:'list'},
   {t:'sel',k:'f_hidden',l:'Скрытые авторы',ic:'eyeoff',opts:['нет','скрыть всех','скрыть некоторых']},
   {t:'sw',k:'f_nocollections',l:'Без подборок',s:'видео из подборок не попадают в ленту',ic:'tabs'},
   {t:'sw',k:'f_norepeat',l:'Без повторов',s:'просмотренные видео не возвращаются',ic:'refresh'}
  ]},
  {rows:[
   {t:'sw',k:'f_copyat',l:'Копировать без @',ic:'copy',info:1},
   {t:'sw',k:'f_repocomment',l:'Репост комментов',ic:'comment',info:1},
   {t:'sw',k:'f_fullcomments',l:'Полные комменты',s:'комментарии сразу целиком, без «ещё»',ic:'comment'},
   {t:'sel',k:'f_commentbg',l:'Фон комментариев',ic:'palette',opts:['нет','тёмный','светлый','стекло']}
  ]}
 ],done:1},
 appearance:{title:'Оформление',big:1,groups:[
  {rows:[
   {t:'sel',k:'o_lang',l:'Язык',ic:'globe',opts:['Русский','English','Қазақша','Українська']},
   {t:'sel',k:'o_design',l:'Дизайн-система',ic:'palette',opts:['Material 3','Material 2','iOS','Classic']}
  ]},
  {rows:[
   {t:'sel',k:'o_accent',l:'Акцент',ic:'palette',opts:['Фиолетовый','Синий','Розовый','Зелёный','Оранжевый','Красный','Голубой','Мятный'],color:1},
   {t:'sel',k:'o_sat',l:'Насыщенность',ic:'sun',opts:['100%','125%','150%','175%','200%','250%','300%']}
  ]},
  {rows:[
   {t:'sw',k:'o_tabbar',l:'Новый таббар',ic:'tabs',info:1},
   {t:'sel',k:'o_plus',l:'Кнопка «+»',ic:'plus',opts:['Сверху','Снизу','Справа','Слева']},
   {t:'sw',k:'o_profile',l:'Новый вид профиля',ic:'user',info:1}
  ]},
  {rows:[
   {t:'sel',k:'o_nick',l:'Цвет ника',ic:'palette',opts:['Розовый','Фиолетовый','Синий','Зелёный','Оранжевый','Красный','Белый'],color:1,aa:1},
   {t:'sel',k:'o_style',l:'Стиль',ic:'Aa',opts:['Вращение','Пульс','Градиент','Без анимации']},
   {t:'sel',k:'o_speed',l:'Скорость',ic:'clock',opts:['0.5×','0.75×','1×','1.25×','1.5×','2×']}
  ]},
  {rows:[
   {t:'sel',k:'o_icon',l:'Иконка',ic:'img',opts:['Sky TikTok','TikTok','Чёрная','Неоновая']},
   {t:'act',fn:'custom',l:'Своё изображение',s:'ярлык на экран «Домой» с твоим фото',ic:'img'}
  ]},
  {rows:[
   {t:'sw',k:'o_taco',l:'Скрыть Тако',s:'кнопка ИИ-помощника скрыта',ic:'search'},
   {t:'sel',k:'o_tabs',l:'Вкладки справа',ic:'tabs',opts:['все','только главная','без вкладок']}
  ]}
 ],done:1},
 privacy:{title:'Приватность',groups:[
  {rows:[
   {t:'sw',k:'p_readall',l:'Прочитать всё',ic:'ghost',info:1},
   {t:'sw',k:'p_nolikes',l:'Без лайков',s:'в «Активности» не видно лайков',ic:'heart'},
   {t:'sw',k:'p_nocomments',l:'Без комментариев',s:'в «Активности» не видно комментариев',ic:'comment'},
   {t:'sw',k:'p_nofollowers',l:'Без подписчиков',s:'в «Активности» не видно новых подписчиков',ic:'users'},
   {t:'sw',k:'p_nomention',l:'Без упоминаний',s:'в «Активности» не видно упоминаний',ic:'at'},
   {t:'sw',k:'p_nogroups',l:'Без групп',s:'групповые чаты не показываются',ic:'group'}
  ]},
  {rows:[{t:'sw',k:'p_covers',l:'Обложки',ic:'img',info:1}]},
  {rows:[{t:'sw',k:'p_antiaging',l:'Антивыгорание',ic:'shield',info:1}]},
  {rows:[{t:'sw',k:'p_region',l:'Регион',ic:'globe',info:1}]},
  {rows:[{t:'sel',k:'p_country',l:'Страна',ic:'globe',opts:['Казахстан','Россия','Беларусь','Украина','США','Германия','Турция','Япония'],flag:1}]}
 ],done:1},
 streak:{title:'Огонёк',groups:[
  {rows:[
   {t:'sw',k:'s_extend',l:'Продление огоньков',s:'огоньки не гаснут, пока твик активен',ic:'flame',info:1},
   {t:'sel',k:'s_days',l:'На сколько дней',ic:'cal',opts:['1 день','3 дня','7 дней','30 дней']},
   {t:'sw',k:'s_auto',l:'Автопродление',s:'продлевать без открытия чата',ic:'refresh'},
   {t:'sw',k:'s_notify',l:'Уведомление о продлении',s:'напоминание раз в сутки',ic:'bell'},
   {t:'sw',k:'s_keep',l:'Сохранять серию',s:'при смене аккаунта серия остаётся',ic:'shield'}
  ]}
 ],done:1},
 avatar:{title:'Аватар',groups:[
  {rows:[
   {t:'sel',k:'a_shape',l:'Форма',ic:'user',opts:['Круг','Скруглённый квадрат','Капсула','Цветок']},
   {t:'sw',k:'a_border',l:'Обводка',ic:'shield',info:1},
   {t:'sel',k:'a_bcolor',l:'Цвет обводки',ic:'palette',opts:['Розовый','Фиолетовый','Синий','Зелёный','Оранжевый','Красный','Белый','Голубой'],color:1},
   {t:'sw',k:'a_rings',l:'Кольца',s:'кольца вокруг аватара',ic:'refresh'},
   {t:'sw',k:'a_live',l:'Живые кольца',s:'кольца вращаются и переливаются',ic:'sparkle'}
  ]}
 ],done:1},
 font:{title:'Шрифт',big:1,groups:[
  {rows:[
   {t:'sw',k:'ft_global',l:'Шрифт везде',ic:'Aa',info:1},
   {t:'sel',k:'ft_family',l:'Семейство',ic:'Aa',opts:['Системный','Моноширинный','Округлый','С засечками']},
   {t:'sel',k:'ft_size',l:'Размер',ic:'Aa',opts:['80%','90%','100%','110%','120%','130%','150%']},
   {t:'sel',k:'ft_emoji',l:'Шрифт эмодзи',ic:'sparkle',opts:['Как в TikTok','Системный','Эмодзи Android']},
   {t:'act',fn:'fontimport',l:'Импорт шрифта',s:'.ttf / .otf из Файлов',ic:'dl'},
   {t:'act',fn:'reload',l:'Перезагрузить',s:'закрыть TikTok, чтобы применить шрифт',ic:'refresh'}
  ]}
 ],done:1},
 fun:{title:'Развлечения',groups:[
  {rows:[
   {t:'sw',k:'e_snow',l:'Снег в ленте',s:'падающие снежинки поверх видео',ic:'sparkle'},
   {t:'sw',k:'e_zero',l:'Невесомость',s:'видео плавно покачивается',ic:'refresh'},
   {t:'sw',k:'e_blur',l:'Блюр фона',s:'размытие под интерфейсом',ic:'eye'},
   {t:'sel',k:'e_room',l:'Конаты',ic:'play',opts:['Выкл','Комната','Неон','Космос']}
  ]}
 ],done:1},
 donate:{title:'Пожертвования',groups:[
  {rows:[
   {t:'act',fn:'donate',l:'Поддержать создателя',s:'Boosty / СБП · @nebeesny',ic:'heart'},
   {t:'act',fn:'donate',l:'Поддержать разработчика',s:'разовые донаты и подписка',ic:'gift'},
   {t:'act',fn:'copy',l:'Скопировать ссылку',s:'boosty.to/nebeesny',ic:'link'}
  ]}
 ],done:1},
 backup:{title:'Экспорт и импорт',groups:[
  {rows:[
   {t:'act',fn:'export',l:'Экспорт настроек',s:'сохранить все настройки в файл JSON',ic:'dl'},
   {t:'act',fn:'import',l:'Импорт настроек',s:'загрузить настройки из файла',ic:'file'},
   {t:'act',fn:'reset',l:'Сбросить настройки',s:'вернуть всё к заводским значениям',ic:'trash'}
  ]}
 ],done:1},
 extra:{title:'Дополнительно',groups:[
  {rows:[
   {t:'sw',k:'x_logs',l:'Логи',s:'писать отладочный лог',ic:'list'},
   {t:'act',fn:'report',l:'Отчёт для разработчика',s:'собрать сведения об устройстве',ic:'file'},
   {t:'act',fn:'update',l:'Проверить обновления',ic:'refresh'},
   {t:'act',fn:'about',l:'О твике',ic:'info'}
  ]}
 ],done:1}
};
const CHEV='<span class="sk-chev"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></span>';
const SKY_MAIN=[['Функции','загрузки, реклама, обложки','grid','functions'],['Оформление','акцент, таббар, профиль','palette','appearance'],['Приватность','призрак, удалённые сообщения','eye','privacy'],['Огонёк','продление огоньков','flame','streak'],['Аватар','форма, обводка, кольца','user','avatar'],['Шрифт','семейство и размер','Aa','font'],['Развлечения','конаты, невесомость, блюр','sparkle','fun'],['Пожертвования','поддержать создателя и разработчика','heart','donate'],['Экспорт и импорт','все настройки в файл и обратно','swap','backup'],['Дополнительно','логи и отчёт для разработчика','info','extra']];

function openTikTok(from){
  const app=q('#app'),B=q('#body');if(!app||!B)return;
  if(from!=='settings'&&!S.t.ttmod){note('TikTok MOD','Твик не установлен');return}
  cur='tt';const t=q('#title');if(t)t.textContent='TikTok';
  app.dataset.a='tt';app.classList.add('on','tt-on');app.classList.remove('jbapp-on');
  B.innerHTML=`<div class="skwrap"><div class="sk" id="sk"></div><div class="sk-sheet" id="skSheet"></div><div class="sk-toast" id="skToast"></div><input type="file" id="skFile" accept=".json,application/json" hidden></div>`;
  const wrap=B.querySelector('.skwrap'),root=B.querySelector('#sk'),sheet=B.querySelector('#skSheet'),toastEl=B.querySelector('#skToast'),fileEl=B.querySelector('#skFile');
  let page='main',qstr='',toastT=0;
  const o=sky;
  function toast(msg){
    toastEl.textContent=msg;toastEl.classList.add('on');clearTimeout(toastT);
    toastT=setTimeout(()=>toastEl.classList.remove('on'),1900);
  }

  /* ================= меню настроек skytok ================= */
  function topHTML(){
    const title=page==='main'?'Настройки мода':page==='search'?'Поиск':'';
    return `<div class="sk-top"><button class="sk-round" data-nav="${page==='main'?'close':'back'}" aria-label="${page==='main'?'Закрыть':'Назад'}">${page==='main'?'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>':'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>'}</button>${title?`<div class="sk-title">${esc(title)}</div>`:''}</div>`;
  }
  function footerHTML(){
    return `<div class="sk-foot"><div>Glow Up Update (2.1.1) · TikTok 47.8.0 · сделал @nebeesny</div><div>Защищено GPL-3 с доп. условиями</div></div><div class="sk-wave"><svg viewBox="0 0 440 46" preserveAspectRatio="none"><path d="M0 28 Q 18 12 36 28 T 72 28 T 108 28 T 144 28 T 180 28 T 216 28 T 252 28 T 288 28 T 324 28 T 360 28 T 396 28 T 432 28 T 468 28"/></svg><span class="sk-chibi">🧜‍♀️</span></div>`;
  }
  function mainHTML(){
    const v=o(),upd=v.v!=='2.3.1';
    return `<div class="sk-search"><span class="sk-sic"><svg viewBox="0 0 24 24">${IC.search}</svg></span><input id="skQ" placeholder="Поиск по настройкам" autocomplete="off" spellcheck="false" value="${esc(qstr)}"><button class="sk-find" data-act="search">Найти</button></div>
    <div class="sk-app"><span class="sk-appicon"><img src="${TT_ICON}" alt=""></span><div class="sk-apptx"><div class="sk-appname">skytok</div><div class="sk-appmeta">версия ${esc(v.v)} · сборка ${upd?116:117} · @nebeesny</div></div></div>
    <div class="sk-sec">Обновление</div>
    <button class="sk-card sk-upd" data-act="${upd?'update':'noop'}"><span class="sk-icwrap">${ico('gear')}</span><div class="sk-tx"><b>${upd?'Вышла версия 2.3.1':'У тебя последняя версия'}</b><small>${upd?'у тебя '+esc(v.v)+' — нажми, чтобы обновить':'версия '+esc(v.v)+' · сборка 117'}</small></div>${CHEV}</button>
    <div class="sk-sec">Разделы</div>
    <div class="sk-cards">${SKY_MAIN.map(([n,s,ic,pg])=>`<button class="sk-card" data-go="${pg}"><span class="sk-icwrap">${ico(ic)}</span><div class="sk-tx"><b>${esc(n)}</b><small>${esc(s)}</small></div>${CHEV}</button>`).join('')}</div>`;
  }
  function rowHTML(r,v){
    const info=r.info?INFOHTML(r.k||r.fn):'';
    if(r.t==='sw'){
      const on=!!v[r.k];
      return `<div class="sk-row"><span class="sk-icwrap">${ico(r.ic)}</span><div class="sk-tx"><b>${esc(r.l)}${info}</b>${r.s?`<small>${esc(r.s)}</small>`:''}</div><button class="sk-tog${on?' on':''}" data-tog="${r.k}" role="switch" aria-checked="${on}" aria-label="${esc(r.l)}"><svg viewBox="0 0 48 48"><path class="ro" d="${ROSE}"/><path class="ck" d="M15 24.5l6 6 12-13"/></svg></button></div>`;
    }
    let val='';
    if(r.t==='sel'){
      const x=v[r.k];
      if(r.color)val=`<span class="sk-dot" style="background:${SKY_COL[x]||SKY_ACC[x]||'#7b7ff6'}"></span><span class="sk-vtxt">${esc(x)}</span>`;
      else if(r.flag)val=`<span class="sk-vtxt">${FLAGS[x]||''} ${esc(x)}</span>`;
      else val=`<span class="sk-vtxt">${esc(x)}</span>`;
      if(r.aa)val+=`<span class="sk-aa" style="color:${SKY_COL[x]||'#ff7ab8'}">Aa</span>`;
    }
    return `<button class="sk-row" ${r.t==='sel'?`data-sel="${r.k}"`:`data-act="${r.fn}"`}><span class="sk-icwrap">${ico(r.ic)}</span><div class="sk-tx"><b>${esc(r.l)}${info}</b>${r.s?`<small>${esc(r.s)}</small>`:''}</div><span class="sk-val">${val}</span>${CHEV}</button>`;
  }
  function pageHTML(v){
    if(page==='search'){
      const qq=qstr.trim().toLowerCase();
      const res=[];
      Object.keys(SKY_PAGES).forEach(pk=>{
        SKY_PAGES[pk].groups.forEach(g=>g.rows.forEach(r=>{
          const hay=(r.l+' '+(r.s||'')+' '+SKY_PAGES[pk].title).toLowerCase();
          if(qq&&hay.includes(qq))res.push({pk,r});
        }));
      });
      if(!res.length)return `<div class="sk-empty">Ничего не найдено по запросу «${esc(qstr)}»</div>`;
      const by={};res.forEach(x=>{(by[x.pk]=by[x.pk]||[]).push(x.r)});
      return `<div class="sk-sec">Найдено: ${res.length}</div>`+Object.keys(by).map(pk=>`<div class="sk-grp-t">${esc(SKY_PAGES[pk].title)}</div><div class="sk-grp">${by[pk].map(r=>rowHTML(r,v)).join('')}</div>`).join('');
    }
    const def=SKY_PAGES[page];if(!def)return '';
    let h='';
    if(def.big)h+=`<h1 class="sk-h1">${esc(def.title)}</h1>`;
    h+=def.groups.map(g=>`<div class="sk-grp">${g.rows.map(r=>rowHTML(r,v)).join('')}</div>`).join('');
    if(def.done)h+=`<button class="sk-done" data-nav="done">Готово</button>`;
    return h;
  }
  function render(keep){
    const v=o(),st=keep?root.scrollTop:0;
    root.innerHTML=topHTML()+(page==='main'?mainHTML():pageHTML(v))+footerHTML();
    applySky(wrap);root.scrollTop=st;bind();
  }
  function leave(){
    const ap=q('#app');if(ap)ap.classList.remove('tt-on');
    if(from==='settings')settings();else home();
  }
  function bind(){
    root.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>{
      const n=b.dataset.nav;
      if(n==='close'){leave();return}
      if(n==='back'){page='main';qstr='';render();return}
      if(n==='done'){save();leave();return}
    });
    root.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{page=b.dataset.go;render()});
    root.querySelectorAll('[data-tog]').forEach(b=>b.onclick=()=>{
      const k=b.dataset.tog,v=o();v[k]=v[k]?0:1;save();applySky(wrap);
      b.classList.toggle('on',!!v[k]);b.setAttribute('aria-checked',String(!!v[k]));
    });
    root.querySelectorAll('[data-sel]').forEach(b=>b.onclick=e=>{
      if(e.target.closest('.sk-i'))return;
      const k=b.dataset.sel;
      let found=null;for(const pk in SKY_PAGES){SKY_PAGES[pk].groups.forEach(g=>g.rows.forEach(r=>{if(r.t==='sel'&&r.k===k)found=r}))}
      if(found)openPicker(k,found);
    });
    root.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>act(b.dataset.act));
    root.querySelectorAll('[data-info]').forEach(b=>b.onclick=e=>{e.stopPropagation();toast(SKY_INFO[b.dataset.info]||'Информация о настройке')});
    const qi=root.querySelector('#skQ');
    if(qi){
      qi.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();act('search')}};
      qi.oninput=()=>{qstr=qi.value};
    }
  }
  function openPicker(k,r){
    const v=o()[k];
    sheet.innerHTML=`<div class="sk-pick"><div class="sk-grab"></div><div class="sk-pick-t">${esc(r.l)}</div>${r.opts.map(op=>{
      const extra=r.color?`<span class="sk-dot" style="background:${SKY_COL[op]||'#7b7ff6'}"></span>`:'';
      return `<button class="sk-opt${op===v?' sel':''}" data-opt="${esc(op)}">${extra}<span>${r.flag?(FLAGS[op]||'')+' ':''}${esc(op)}</span>${op===v?'<b>✓</b>':''}</button>`;
    }).join('')}</div>`;
    sheet.classList.add('on');
    sheet.onclick=e=>{if(e.target===sheet){sheet.classList.remove('on');return}
      const ob=e.target.closest('[data-opt]');if(!ob)return;
      setSky(k,ob.dataset.opt);sheet.classList.remove('on');render(true);
      if(k==='ft_family'||k==='ft_size'||k==='o_accent'||k==='o_sat'||k==='ft_global')toast(r.l+': '+ob.dataset.opt);
    };
  }
  function act(a){
    if(a==='search'){
      const qi=root.querySelector('#skQ');if(qi)qstr=qi.value;
      if(!qstr.trim()){toast('Введите запрос для поиска');return}
      page='search';render();
    }
    else if(a==='update'){
      const v=o();
      if(v.v==='2.3.1'){toast('У тебя последняя версия 2.3.1');return}
      v.v='2.3.1';save();render(true);toast('Обновлено до 2.3.1 · имитация');
    }
    else if(a==='noop')toast('У тебя последняя версия');
    else if(a==='export'){
      try{
        const data=JSON.stringify({app:'skytok',version:'2.1.1',settings:o()},null,2);
        const url=URL.createObjectURL(new Blob([data],{type:'application/json'}));
        const aEl=document.createElement('a');aEl.href=url;aEl.download='skytok-settings.json';document.body.append(aEl);aEl.click();aEl.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
        toast('Файл skytok-settings.json сохранён · имитация');
      }catch(e){toast('Не удалось сохранить файл')}
    }
    else if(a==='import'){
      fileEl.value='';fileEl.onchange=()=>{
        const f=fileEl.files&&fileEl.files[0];if(!f)return;
        const rd=new FileReader();rd.onload=()=>{try{const j=JSON.parse(String(rd.result));S.sky=Object.assign({},SKY_DEF,j.settings||j);save();applySky(wrap);render(true);toast('Настройки импортированы')}catch(e){toast('Некорректный файл настроек')}};rd.readAsText(f);
      };fileEl.click();
    }
    else if(a==='reset'){S.sky=null;save();applySky(wrap);render(true);toast('Настройки сброшены')}
    else if(a==='donate')toast('Пожертвования — имитация, ссылка не открывается');
    else if(a==='copy'){try{navigator.clipboard&&navigator.clipboard.writeText('https://boosty.to/nebeesny')}catch(e){}toast('Ссылка скопирована · имитация')}
    else if(a==='custom')toast('Своё изображение — имитация, файл не выбирается');
    else if(a==='fontimport')toast('Импорт шрифта — имитация, .ttf/.otf не загружаются');
    else if(a==='reload')toast('TikTok перезапущен · имитация');
    else if(a==='report')toast('Отчёт для разработчика собран · имитация');
    else if(a==='about')toast('skytok 2.1.1 · имитация для лаунчера, не настоящий твик');
  }

  render();
}

/* ---------- подключение ---------- */
defaults();
const ic0=icons;icons=()=>{ic0();injectTT();decorate()};
const ap0=apply;apply=()=>{ap0();syncUi();applyFonts()};
const open0=open_;
open_=(id,name)=>{
  if(id==='tiktok'){openTikTok('tt');return}
  const app=q('#app');if(app)app.classList.remove('tt-on');
  open0(id,name);
};
const home0=home;home=()=>{home0();const app=q('#app');if(app)app.classList.remove('tt-on')};
syncUi();
})();

/* ================= iOS 18: финальная полировка ================= */
(function(){
'use strict';
const q=s=>document.querySelector(s);
/* --- виджеты рабочего стола как в iOS 18: Календарь и Погода --- */
const wg=q('#wg');
if(wg){
  wg.innerHTML='<div class="iw iw-cal"><div class="iw-top"><span class="iw-wd" id="iwWd">ВОСКРЕСЕНЬЕ</span></div><b class="iw-day" id="wd"></b><span class="iw-mo" id="iwMo">Декабрь</span><span id="wm" hidden></span><span id="wn" hidden></span></div>'+
  '<div class="iw iw-wx"><div class="iw-top"><span class="iw-loc">Москва</span><svg class="iw-wxi" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 16.5a4 4 0 0 1-.6-7.95 5.5 5.5 0 0 1 10.7-1.1A3.8 3.8 0 0 1 17.5 16.5z"/><path d="M8.5 19.2l-.7 1.4M12.2 19.2l-.7 1.4M15.9 19.2l-.7 1.4"/></svg></div><b class="iw-temp">−4°</b><span class="iw-hl">Снег · −7° / −2°</span></div>';
  const upd=()=>{const n=new Date();const wd=n.toLocaleDateString('ru',{weekday:'long'});const w=q('#iwWd');if(w)w.textContent=wd.toUpperCase();const m=q('#iwMo');if(m){const mo=n.toLocaleDateString('ru',{month:'long'});m.textContent=mo.charAt(0).toUpperCase()+mo.slice(1)}};
  upd();setInterval(upd,30000);
}
/* --- точки страниц как в iOS 18 --- */
const dots=q('#dots');if(dots){dots.style.cssText='display:flex;justify-content:center;gap:8px;margin-top:14px';[...dots.children].forEach(d=>{d.style.cssText='width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.38);font-size:0;color:transparent;transition:background .2s';});const obs=new MutationObserver(()=>{[...dots.children].forEach(d=>{d.style.background=d.classList.contains('on')?'#fff':'rgba(255,255,255,.38)'})});obs.observe(dots,{subtree:true,attributes:true,attributeFilter:['class']});}
/* --- процент батареи внутри значка в строке состояния --- */
const stSvg=q('#stIcons');
if(stSvg){
  const NS='http://www.w3.org/2000/svg';
  const tx=document.createElementNS(NS,'text');tx.setAttribute('x','55.6');tx.setAttribute('y','10.35');tx.setAttribute('text-anchor','middle');tx.setAttribute('font-size','8.4');tx.setAttribute('font-weight','700');tx.setAttribute('font-family','-apple-system,Inter,system-ui,sans-serif');tx.setAttribute('letter-spacing','-.3');tx.setAttribute('fill','#fff');tx.setAttribute('id','stBattTxt');
  const rect=stSvg.querySelector('.st-bf');stSvg.append(tx);
  const upd=()=>{const v=Math.max(0,Math.min(100,typeof bl==='number'?bl:87));tx.textContent=v;const dark=document.documentElement.dataset.stDark==='1';tx.setAttribute('fill',dark?'#000':'#fff');const f=stSvg.querySelector('.st-bf');if(f)f.setAttribute('width',Math.max(1.6,17*v/100).toFixed(1));const inB=(f&&f.getAttribute('width')/1>=12);tx.setAttribute('fill',inB?'#000':(dark?'#000':'#fff'))};
  upd();setInterval(upd,1000);
}
/* --- статус-бар: обновлять цвет текста батареи при смене приложения --- */
const st=q('#st');if(st){const o=new MutationObserver(()=>{const tx=q('#stBattTxt');if(!tx)return;const light=getComputedStyle(st).color;tx.setAttribute('fill',(q('#stIcons .st-bf')?.getAttribute('width')>=12)?'#000':(light.includes('0, 0, 0')?'#000':'#fff'))});o.observe(q('#app'),{attributes:true,attributeFilter:['class','data-a']});}
})();

/* ================= Настройки как в iOS 18 ================= */
(function(){
'use strict';
const q=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const si=(bg,path,extra='')=>`<i class="s18-ic" style="background:${bg}"><svg viewBox="0 0 24 24" ${extra}>${path}</svg></i>`;
const F='fill="currentColor" stroke="none"', ST='fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"';
const I={
air:si('#ff9500',`<path ${F} d="M21.4 15.2 13.8 11V5.3a1.8 1.8 0 0 0-3.6 0V11l-7.6 4.2v1.9l7.6-2.2v4.2l-2.1 1.6v1.4l4-1.1 4 1.1V21l-2.3-1.5v-4.2l7.6 2.2z"/>`),
wifi:si('#007aff',`<path ${ST} d="M3.6 9.4a13 13 0 0 1 16.8 0M6.7 12.9a8.5 8.5 0 0 1 10.6 0M9.8 16.2a4 4 0 0 1 4.4 0"/><circle cx="12" cy="19" r="1.3" ${F}/>`),
bt:si('#007aff',`<path ${ST} d="M7.6 8.1 16.4 16.3 12 20V4l4.4 3.7-8.8 8.2"/>`),
cell:si('#34c759',`<path ${F} d="M5 16.8h2.6V19H5zM9.2 13.2h2.6V19H9.2zM13.4 9.4h2.6V19h-2.6zM17.6 5h2.6v14h-2.6z"/>`),
hot:si('#34c759',`<path ${ST} d="M10.2 13.8a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.2 1.2M13.8 10.2a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.2-1.2"/>`),
batt:si('#34c759',`<rect x="3" y="8" width="16" height="8" rx="2.4" ${ST}/><path d="M21 10.6v2.8" ${ST}/><rect x="5" y="10" width="12" height="4" rx="1" ${F}/>`),
gen:si('#8e8e93',`<path ${F} d="M19.1 12.9c0-.3.1-.6.1-.9s0-.6-.1-.9l2-1.6c.2-.1.2-.4.1-.6l-1.9-3.3c-.1-.2-.4-.3-.6-.2l-2.4 1c-.5-.4-1-.7-1.6-.9l-.4-2.5c0-.2-.2-.4-.5-.4h-3.8c-.2 0-.4.2-.5.4l-.4 2.5c-.6.2-1.1.6-1.6.9l-2.4-1c-.2-.1-.5 0-.6.2L2.7 8.9c-.1.2-.1.5.1.6l2 1.6c0 .3-.1.6-.1.9s0 .6.1.9l-2 1.6c-.2.1-.2.4-.1.6l1.9 3.3c.1.2.4.3.6.2l2.4-1c.5.4 1 .7 1.6.9l.4 2.5c0 .2.2.4.5.4h3.8c.2 0 .4-.2.5-.4l.4-2.5c.6-.2 1.1-.6 1.6-.9l2.4 1c.2.1.5 0 .6-.2l1.9-3.3c.1-.2.1-.5-.1-.6zM12 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z"/>`),
wp:si('#32ade6',`<circle cx="12" cy="12" r="2.6" ${ST}/><path ${ST} d="M12 4.2c1.6 1.5 2.4 3 2.4 4.4M12 19.8c-1.6-1.5-2.4-3-2.4-4.4M4.2 12c1.5-1.6 3-2.4 4.4-2.4M19.8 12c-1.5 1.6-3 2.4-4.4 2.4M6.5 6.5c2 .6 3.5 1.6 4.4 2.8M17.5 17.5c-2-.6-3.5-1.6-4.4-2.8M17.5 6.5c-.6 2-1.6 3.5-2.8 4.4M6.5 17.5c.6-2 1.6-3.5 2.8-4.4"/>`),
sun:si('#007aff',`<circle cx="12" cy="12" r="4" ${ST}/><path ${ST} d="M12 2.8v2.1M12 19.1v2.1M2.8 12h2.1M19.1 12h2.1M5.5 5.5l1.5 1.5M17 17l1.5 1.5M18.5 5.5 17 7M7 17l-1.5 1.5"/>`),
home:si('#5856d6',`<rect x="4" y="4" width="7" height="7" rx="1.8" ${F}/><rect x="13" y="4" width="7" height="7" rx="1.8" ${F}/><rect x="4" y="13" width="7" height="7" rx="1.8" ${F}/><rect x="13" y="13" width="7" height="7" rx="1.8" ${F}/>`),
tweak:si('#af52de',`<path ${F} d="M12 3.5l2.2 5.6 5.8.5-4.4 3.8 1.3 5.7L12 16l-4.9 3.1 1.3-5.7L4 9.6l5.8-.5z"/>`)
};
const chev='<span class="s18-chev">›</span>';
const bgCss=u=>String(u).replace(/"/g,"'").startsWith('url')?String(u).replace(/"/g,"'"):`url('${u}') center/cover no-repeat`;
const swHtml=(on,act)=>`<button class="s18-sw${on?' on':''}" data-act="${act}" aria-label="Переключатель"></button>`;
const bindSw=(root,fn)=>{root.querySelectorAll('.s18-sw').forEach(b=>b.onclick=e=>{e.stopPropagation();fn(b.dataset.act,b)})};
const rowHtml=(o)=>`<div class="s18-row${o.nav?' nav':''}" ${o.data?'data-t="'+esc(o.data)+'"':''} ${o.id?'id="'+o.id+'"':''}>${o.icon||''}<span class="s18-lbl">${o.title}${o.sub?'<small>'+esc(o.sub)+'</small>':''}</span>${o.right||''}${o.nav?chev:''}</div>`;
const backBtn='<div class="s18-back" id="s18Back"><span>‹</span> Настройки</div>';
const bindBack=()=>{const b=q('#s18Back');if(b)b.onclick=()=>settings()};
const applyIcons=()=>{const p=q('#ph');if(!p)return;let m=(S.sys&&S.sys.icons)||'light';const t=S.t||{};if(t.tintedicons)m='tint';else if(t.darkicons)m='dark';p.classList.toggle('s-tint',m==='tint');p.classList.toggle('s-icondark',m==='dark')};
const applyGeo=()=>{const g=q('#grid');if(!g)return;const t=S.t||{};if(t.snug)return;const five=!!(t.five||t.fivecol);const cols=five?'repeat(5,1fr)':'repeat(4,66px)';g.style.gridTemplateColumns=cols;g.style.justifyContent='space-between';document.querySelectorAll('.xg').forEach(x=>{x.style.gridTemplateColumns=cols;x.style.justifyContent='space-between'})};
const applyOS=()=>{const p=q('#ph');if(!p)return;const k=S.rb||'18.0';['os18','os16','os15','os12'].forEach(c=>p.classList.remove(c));const cls=k==='18.0'?'os18':k==='16.0'?'os16':(k==='15.4.1'||k==='15.1'||k==='15.0')?'os15':'os12';p.classList.add(cls);try{if(typeof wall==='function')wall()}catch(e){}if(!S.wall){if(cls==='os16')p.style.background='radial-gradient(120% 80% at 15% 10%,#ff7ac8 0%,transparent 55%),radial-gradient(110% 80% at 90% 20%,#7c5cff 0%,transparent 60%),radial-gradient(120% 90% at 50% 100%,#ffb86b 0%,transparent 55%),linear-gradient(160deg,#1a0b3d 0%,#3d1a78 45%,#120826 100%)';else if(cls==='os15')p.style.background='radial-gradient(100% 70% at 20% 15%,#2b6cff 0%,transparent 60%),radial-gradient(100% 80% at 85% 85%,#a855f7 0%,transparent 60%),linear-gradient(160deg,#06122e,#0b1f4d 55%,#1b0b3a)';else if(cls==='os12')p.style.background='radial-gradient(90% 70% at 50% 20%,#3b82f6 0%,transparent 65%),linear-gradient(170deg,#0b1220,#1e293b 60%,#0f172a)'}};
const _ap18=apply;apply=()=>{_ap18();applyIcons();applyGeo();applyOS()};

/* ---------- Главная «Настройки» ---------- */
const renderMain=()=>{
  if(!S.cc)S.cc={wifi:true,bt:true,cell:true};if(!S.sys)S.sys={};
  const B=q('#body');B.innerHTML='';q('#title').textContent='Настройки';
  const batt=(bat&&typeof bat.level==='number')?Math.round(bat.level*100):(typeof bl==='number'?bl:87);
  const wifiOn=S.cc?S.cc.wifi!==false:true,btOn=S.cc?S.cc.bt!==false:true;const netName=S.cc.net||'Дома',btDev=S.cc.btDev||'';
  let h='<div class="s18">';
  h+='<div class="s18-search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg><input id="s18q" placeholder="Поиск" autocomplete="off"></div>';
  const ap=(S.sys&&S.sys.apple)||null;
  h+='<div class="s18-grp"><div class="s18-row s18-id" data-t="Apple ID аккаунт"><span class="s18-ava"><svg viewBox="0 0 24 24"><circle cx="12" cy="8.4" r="4.1" fill="#fff"/><path d="M4.2 20.2c1.2-4 4.2-6 7.8-6s6.6 2 7.8 6z" fill="#fff"/></svg></span><span class="s18-lbl"><b>'+(ap?'<span class="s18-username">'+esc(ap.name)+'</span>':'Войдите в аккаунт Apple ID')+'</b><small>'+(ap?'Apple ID, iCloud, медиа и покупки':'Войдите, чтобы пользоваться службами Apple.')+'</small></span>'+chev+'</div></div>';
  h+='<div class="s18-grp">';
  h+=rowHtml({icon:I.air,title:'Авиарежим',right:swHtml(air,'air'),data:'Авиарежим'});
  h+=rowHtml({icon:I.wifi,title:'Wi‑Fi',right:`<span class="s18-val">${wifiOn?(air?'Выкл.':netName):'Выкл.'}</span>`,nav:true,data:'Wi‑Fi'});
  h+=rowHtml({icon:I.bt,title:'Bluetooth',right:`<span class="s18-val">${btOn?(air?'Выкл.':(btDev||'Вкл.')) :'Выкл.'}</span>`,nav:true,data:'Bluetooth'});
  h+=rowHtml({icon:I.cell,title:'Сотовая связь',right:'<span class="s18-val">Нет SIM</span>',nav:true,data:'Сотовая связь'});
  h+=rowHtml({icon:I.hot,title:'Режим модема',right:`<span class="s18-val">${S.cc.hotspot?'Вкл.':'Выкл.'}</span>`,nav:true,data:'Режим модема'});
  h+=rowHtml({icon:I.batt,title:'Аккумулятор',right:`<span class="s18-val">${batt}%</span>`,nav:true,data:'Аккумулятор'});
  h+='</div>';
  h+='<div class="s18-grp">';
  h+=rowHtml({icon:I.gen,title:'Основные',nav:true,data:'Основные',id:'s18Gen'});
  h+=rowHtml({icon:I.wp,title:'Обои',nav:true,data:'Обои',id:'s18Wp'});
  h+=rowHtml({icon:I.sun,title:'Экран и яркость',nav:true,data:'Экран и яркость',id:'s18Disp'});
  h+=rowHtml({icon:I.home,title:'Экран «Домой»',nav:true,data:'Экран Домой',id:'s18Home'});
  h+=rowHtml({icon:I.tweak,title:'Настройки лаунчера',nav:true,data:'Настройки лаунчера',id:'s18Ln'});
  h+='</div></div>';
  B.innerHTML=h;
  B.scrollTop=0;
  bindSw(B,(act)=>{if(act==='air'){air=!air;if(typeof apply==='function')apply();settings()}});
  const on=(id,fn)=>{const e=q('#'+id);if(e)e.onclick=fn};
  on('s18Gen',()=>settings('Об устройстве'));
  on('s18Wp',()=>settings('Обои'));
  on('s18Disp',()=>settings('Экран'));
  on('s18Home',()=>settings('Рабочий стол'));
  on('s18Ln',()=>settings('Лаунчер'));
  on('s18Tw',()=>open_('store','Силео'));
  B.querySelectorAll('.s18-row[data-t]').forEach(r=>{
    if(r.classList.contains('s18-id')){r.onclick=()=>settings('Apple ID');return}
    if(r.querySelector('.s18-sw')||(r.id&&r.id.startsWith('s18')))return;
    r.onclick=()=>{
      const t=r.dataset.t;
      if(t==='Wi‑Fi')settings('Wi‑Fi');
      else if(t==='Bluetooth')settings('Bluetooth');
      else if(t==='Сотовая связь')settings('Сотовая связь');
      else if(t==='Режим модема')settings('Режим модема');
      else if(t==='Аккумулятор')settings('Аккумулятор');
    };
  });
  const sq=q('#s18q');if(sq)sq.oninput=()=>{const v=sq.value.trim().toLowerCase();B.querySelectorAll('.s18-grp').forEach(g=>{let any=false;g.querySelectorAll('.s18-row').forEach(r=>{const m=!v||(r.dataset.t||r.textContent).toLowerCase().includes(v);r.style.display=m?'':'none';if(m)any=true});g.style.display=any?'':'none'})};
};

/* ---------- «Обои» ---------- */
const renderWall=()=>{
  const B=q('#body');B.innerHTML='';q('#title').textContent='Обои';
  const cur=S.wall?`url('${S.wall}') center/cover`:(WP[S.wp||0]||WP[0])[1];
  let h='<div class="s18">'+backBtn;
  h+='<div class="s18-wp-pair">'+
    `<div class="s18-wp-card" data-wpc="lock"><div class="s18-wp-prev" style="background:${bgCss(cur)}"><div class="s18-wp-t">9:41</div><div class="s18-wp-d">Понедельник, 9 июня</div></div><b>Экран блокировки</b><small>Настроить</small></div>`+
    `<div class="s18-wp-card" data-wpc="home"><div class="s18-wp-prev" style="background:${bgCss(cur)}"><div class="s18-wp-mini"><i></i><i></i><i></i><i></i><i></i><i></i></div></div><b>Экран «Домой»</b><small>Настроить</small></div>`+
    '</div>';
  h+='<div class="s18-sect">Обои iOS 18</div><div class="s18-wp-grid">';
  WP.forEach((w,i)=>{const sel=!S.wall&&(S.wp||0)===i;h+=`<button class="s18-wp-th${sel?' sel':''}" data-wpi="${i}" style="background:${bgCss(w[1])}"><span>${esc(w[0])}</span>${sel?'<u>✓</u>':''}</button>`});
  h+='</div>';
  h+='<div class="s18-grp"><div class="s18-row nav" id="s18Photo"><span class="s18-lbl">Своё фото</span>'+chev+'</div></div>';
  if(S.wall)h+='<div class="s18-grp"><div class="s18-row nav" id="s18DelWall"><span class="s18-lbl" style="color:#ff3b30">Убрать своё фото</span></div></div>';
  h+='</div>';
  B.innerHTML=h;B.scrollTop=0;bindBack();
  B.querySelectorAll('[data-wpi]').forEach(b=>b.onclick=()=>{S.wp=+b.dataset.wpi;delete S.wall;save();wall();note('Обои',WP[S.wp][0]);settings('Обои')});
  const ph=q('#s18Photo');if(ph)ph.onclick=()=>q('#photo').click();
  const dw=q('#s18DelWall');if(dw)dw.onclick=()=>{delete S.wall;save();wall();settings('Обои')};
  B.querySelectorAll('[data-wpc]').forEach(c=>c.onclick=()=>{const t=c.querySelector('.s18-wp-t');if(t){t.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:450,easing:'cubic-bezier(.2,.9,.3,1)'})}note('Обои','Выберите обои ниже')});
};

/* ---------- «Экран и яркость» ---------- */
const renderDisp=()=>{
  if(!S.t)S.t={};if(!S.sys)S.sys={};
  const B=q('#body');B.innerHTML='';q('#title').textContent='Экран и яркость';
  const dark=!!(S.sys&&S.sys.dark);
  let h='<div class="s18">'+backBtn;
  h+=`<div class="s18-grp"><div class="s18-appear"><button class="s18-ap${dark?'':' on'}" data-dark="0"><span class="s18-phone light"><i>9:41</i></span><b>Светлый</b></button><button class="s18-ap${dark?' on':''}" data-dark="1"><span class="s18-phone dark"><i>9:41</i></span><b>Тёмный</b></button></div></div>`;
  h+='<div class="s18-sect">ЯРКОСТЬ</div><div class="s18-grp"><div class="s18-bright"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/><g stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/></g></svg><input id="s18Br" type="range" min="10" max="100" value="'+(S.br??100)+'"><svg viewBox="0 0 24 24" style="width:22px;height:22px"><circle cx="12" cy="12" r="5" fill="currentColor"/><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M18.7 5.3 17 7M7 17l-1.7 1.7"/></g></svg></div></div>';
  h+='<div class="s18-grp">';
  h+=rowHtml({title:'Автоблокировка',right:'<span class="s18-val">Через 2 минуты</span>',nav:true,id:'s18Auto'});
  h+=rowHtml({title:'Ночной свет',right:swHtml(!!S.t.night,'night'),data:'Ночной свет'});
  h+='</div></div>';
  B.innerHTML=h;B.scrollTop=0;bindBack();
  B.querySelectorAll('[data-dark]').forEach(b=>b.onclick=()=>{S.sys.dark=b.dataset.dark==='1';save();apply();settings('Экран')});
  const br=q('#s18Br');if(br)br.oninput=()=>{const v=+br.value;S.br=v;if(typeof dim!=='undefined'&&dim)dim.style.opacity=(100-v)*.007;save()};
  bindSw(B,(act)=>{if(act==='night'){S.t.night=!S.t.night;save();apply();settings('Экран')}});
  const au=q('#s18Auto');if(au)au.onclick=()=>note('Автоблокировка','Через 2 минуты — имитация');
};

/* ---------- «Экран „Домой“» ---------- */
const renderHome=()=>{
  if(!S.sys)S.sys={};if(!S.t)S.t={};
  const B=q('#body');B.innerHTML='';q('#title').textContent='Экран «Домой»';
  const mode=(S.sys&&S.sys.icons)||'light';
  let h='<div class="s18">'+backBtn;
  h+='<div class="s18-sect">ЗНАЧКИ</div><div class="s18-grp"><div class="s18-seg" id="s18Icons">'+
    `<button data-m="light" class="${mode==='light'?'on':''}"><span class="s18-icprev light"><i></i><i></i><i></i><i></i></span>Светлые</button>`+
    `<button data-m="dark" class="${mode==='dark'?'on':''}"><span class="s18-icprev dark"><i></i><i></i><i></i><i></i></span>Тёмные</button>`+
    `<button data-m="tint" class="${mode==='tint'?'on':''}"><span class="s18-icprev tint"><i></i><i></i><i></i><i></i></span>Тонированные</button>`+
    '</div></div>';
  h+='<div class="s18-grp">';
  h+=rowHtml({title:'Новые загруженные приложения',right:'<span class="s18-val">С экрана «Домой»</span>',nav:true,id:'s18NewApp'});
  h+=rowHtml({title:'Уведомления о значках',right:swHtml(!!(S.sys&&S.sys.bd),'bd'),data:'Уведомления о значках'});
  h+=rowHtml({title:'Показывать в библиотеке',right:'<span class="s18-val">Недавние</span>',nav:true,id:'s18Lib'});
  h+='</div></div>';
  B.innerHTML=h;B.scrollTop=0;bindBack();
  B.querySelectorAll('#s18Icons button').forEach(b=>b.onclick=()=>{S.sys.icons=b.dataset.m;save();apply();settings('Рабочий стол')});
  bindSw(B,(act)=>{if(act==='bd'){S.sys.bd=!S.sys.bd;save();apply();settings('Рабочий стол')}});
  const na=q('#s18NewApp');if(na)na.onclick=()=>note('Экран «Домой»','Новые приложения — имитация');
  const lb=q('#s18Lib');if(lb)lb.onclick=()=>note('Библиотека приложений','Показывать: Недавние');
};

/* ---------- «Об устройстве» в стиле iOS 18 ---------- */
const fixAbout=()=>{
  const B=q('#body');if(!B)return;
  const wrap=B.querySelector(':scope>div:not(.gap):not(.row)');
  if(wrap&&wrap.querySelector('input')){
    wrap.className='s18-grp';
    wrap.innerHTML='<div class="s18-row"><span class="s18-lbl">Имя</span><input id="s18Name" class="s18-name" autocomplete="off"></div>';
    const ni=q('#s18Name');ni.value=S.dn||'iPhone';ni.onchange=()=>{S.dn=ni.value||'iPhone';save()};
  }
  B.querySelectorAll(':scope>div:not(.gap):not(.s18-grp)').forEach(g=>g.classList.add('s18-grp'));
  if(!q('#s18Back')){const bk=document.createElement('div');bk.className='gap s18-bk';bk.innerHTML=backBtn;B.prepend(bk);bindBack()}
};

const spoofAbout=()=>{
  const B=q('#body');if(!B)return;
  const sp=window.__ios17&&window.__ios17();
  B.querySelectorAll('.row').forEach(r=>{
    const k=r.firstChild&&r.firstChild.textContent,e=r.lastChild;
    if(!e||e.tagName!=='EM')return;
    if(k==='Версия ПО')e.textContent=sp?sp.v+' ('+sp.b+')':'iOS 18.0';
    else if(k==='Модель'&&sp)e.textContent=sp.m;
  });
  let bn=B.querySelector('.s17-bn');
  if(sp){
    if(!bn){
      bn=document.createElement('div');bn.className='s17-bn';
      bn.innerHTML='<span class="s17-art"><i></i><i></i><i></i></span><b>iOS 17</b><small>'+esc(sp.v)+' · '+esc(sp.m)+'</small>';
      const anchor=B.querySelector('.s18-grp')||B.firstChild;
      if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(bn,anchor);else B.prepend(bn);
    }
  }else if(bn)bn.remove();
};

/* ---------- обёртка над settings ---------- */
const setLast=settings;
settings=p=>{
  setLast(p);
  try{
    if(!p)renderMain();
    else if(p==='Обои')renderWall();
    else if(p==='Экран')renderDisp();
    else if(p==='Рабочий стол')renderHome();
    else if(p==='Об устройстве'){fixAbout();spoofAbout()}
  }catch(e){console.error('settings18',e)}
};
applyIcons();
})();

/* ================= Настройки iOS 18: подстраницы ================= */
(function(){
'use strict';
const q=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const chev='<span class="s18-chev">›</span>';
const sw=(on,act)=>`<button class="s18-sw${on?' on':''}" data-act="${act}" aria-label="Переключатель"></button>`;
const row=o=>`<div class="s18-row${o.nav?' nav':''}" ${o.id?'id="'+o.id+'"':''} ${o.t?'data-t="'+esc(o.t)+'"':''}><span class="s18-lbl">${o.title}${o.sub?'<small>'+esc(o.sub)+'</small>':''}</span>${o.right||''}${o.nav?chev:''}</div>`;
const cc=()=>{S.cc=Object.assign({wifi:true,bt:true,cell:true,net:'Дома',btDev:'',hotspot:false},S.cc||{});return S.cc};
const sys=()=>{S.sys=Object.assign({icons:'light',bd:true,lowpower:false,apple:null},S.sys||{});return S.sys};
const page=(title,backTo,html)=>{const B=q('#body');B.innerHTML='<div class="s18"><div class="s18-bk"><div class="s18-back" id="s18Back"><span>‹</span> '+(backTo||'Настройки')+'</div></div>'+html+'</div>';B.scrollTop=0;q('#title').textContent=title;const b=q('#s18Back');if(b)b.onclick=()=>settings(backTo||undefined)};
const bindSw=(root,fn)=>{root.querySelectorAll('.s18-sw').forEach(b=>b.onclick=e=>{e.stopPropagation();fn(b.dataset.act,b)})};
const bindT=(root,fn)=>{root.querySelectorAll('[data-t]').forEach(r=>{if(r.querySelector('.s18-sw'))return;r.onclick=()=>fn(r.dataset.t,r)})};
const chk='<span class="s18-check"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
const sig='<span class="s18-sig"><i style="height:30%"></i><i style="height:50%"></i><i style="height:72%"></i><i style="height:100%"></i></span>';
const lockIc='<span class="s18-lock"><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="3" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg></span>';

/* ---------- Wi‑Fi ---------- */
const renderWifi=()=>{
  const c=cc(),on=c.wifi!==false,net=c.net||'Дома';
  let h=`<div class="s18-grp">${row({title:'Wi‑Fi',right:sw(on,'wifi'),t:'wifi'})}</div>`;
  if(on){
    h+='<div class="s18-sect">МОИ СЕТИ</div><div class="s18-grp">';
    h+=row({title:'Дома',sub:'Защищено WPA3',t:'net:Дома',right:(net==='Дома'?chk:'')+sig+chev});
    h+='</div><div class="s18-sect">ДРУГИЕ СЕТИ</div><div class="s18-grp">';
    ['MTS_5G','Beeline_WiFi','MosMetro_Free'].forEach(n=>{h+=row({title:n,t:'net:'+n,right:(net===n?chk:'')+lockIc+sig+chev})});
    h+='</div><div class="s18-foot">Известные сети подключаются автоматически. Это имитация: настоящий Wi‑Fi на устройстве не переключается.</div>';
  }else h+='<div class="s18-foot">Wi‑Fi выключен. Включите переключатель, чтобы увидеть доступные сети.</div>';
  page('Wi‑Fi',null,h);
  const B=q('#body');
  bindSw(B,act=>{if(act==='wifi'){c.wifi=!on;save();settings('Wi‑Fi')}});
  bindT(B,t=>{if(t&&t.startsWith('net:')){c.wifi=true;c.net=t.slice(4);save();settings('Wi‑Fi');note('Wi‑Fi','Подключено: '+c.net)}});
};

/* ---------- Bluetooth ---------- */
const renderBt=()=>{
  const c=cc(),on=c.bt!==false,dev=c.btDev||'';
  let h=`<div class="s18-grp">${row({title:'Bluetooth',right:sw(on,'bt'),t:'bt'})}</div>`;
  if(on){
    h+='<div class="s18-sect">МОИ УСТРОЙСТВА</div><div class="s18-grp">';
    ['AirPods Pro','Apple Watch'].forEach(n=>{const con=dev===n;h+=row({title:n,sub:con?'Подключено':undefined,t:'bt:'+n,right:(con?chk+'<span class="s18-val">Подключено</span>':'<span class="s18-val">Не подключено</span>')})});
    h+='</div><div class="s18-sect">ДРУГИЕ УСТРОЙСТВА</div><div class="s18-grp">';
    ['JBL Flip 6','MI Band 8'].forEach(n=>{h+=row({title:n,t:'bt:'+n,right:(dev===n?chk:'')+chev})});
    h+='</div><div class="s18-foot">Чтобы подключить новое устройство, включите Bluetooth на нём и выберите его в списке. В имитации устройства не ищутся.</div>';
  }else h+='<div class="s18-foot">Bluetooth выключен. Включите переключатель, чтобы увидеть устройства.</div>';
  page('Bluetooth',null,h);
  const B=q('#body');
  bindSw(B,act=>{if(act==='bt'){c.bt=!on;if(!c.bt)c.btDev='';save();settings('Bluetooth')}});
  bindT(B,t=>{if(t&&t.startsWith('bt:')){const n=t.slice(3);c.bt=true;c.btDev=dev===n?'':n;save();settings('Bluetooth');note('Bluetooth',c.btDev?('Подключено: '+n):'Устройство отключено')}});
};

/* ---------- Сотовая связь ---------- */
const renderCell=()=>{
  const c=cc(),on=c.cell!==false;
  let h=`<div class="s18-grp">${row({title:'Сотовые данные',right:sw(on,'cell'),t:'cell'})}${row({title:'SIM-карта',right:'<span class="s18-val">Нет SIM</span>',t:'sim'})}${row({title:'Параметры данных',nav:true,t:'apn'})}</div>`;
  h+='<div class="s18-sect">СОТОВАЯ СЕТЬ</div><div class="s18-grp">'+row({title:'Оператор',right:'<span class="s18-val">—</span>'})+row({title:'Роуминг данных',right:sw(false,'roam'),t:'roam'})+'</div>';
  h+='<div class="s18-foot">В этой имитации SIM-карта не используется, поэтому сотовые данные и звонки недоступны.</div>';
  page('Сотовая связь',null,h);
  bindSw(q('#body'),act=>{if(act==='cell'){c.cell=!on;save();settings('Сотовая связь')}else if(act==='roam')note('Роуминг данных','Нет SIM — имитация')});
  bindT(q('#body'),t=>{if(t==='sim')note('SIM-карта','SIM-карта не обнаружена — имитация');else if(t==='apn')note('Параметры данных','Нет SIM — настраивать нечего')});
};

/* ---------- Режим модема ---------- */
const renderHotspot=()=>{
  const c=cc(),on=!!c.hotspot;
  let h=`<div class="s18-grp">${row({title:'Разрешить другим',right:sw(on,'hot'),t:'hot'})}</div>`;
  if(on)h+='<div class="s18-grp">'+row({title:'Пароль Wi‑Fi',right:'<span class="s18-val">sandbox16</span>',nav:true,t:'pass'})+row({title:'Имя сети',right:'<span class="s18-val">iPhone 14 Pro</span>'})+'</div>';
  h+='<div class="s18-foot">Точка доступа работает только в этой имитации: другие устройства её не увидят, мобильный интернет не расходуется.</div>';
  page('Режим модема',null,h);
  bindSw(q('#body'),act=>{if(act==='hot'){c.hotspot=!on;save();settings('Режим модема')}});
  bindT(q('#body'),t=>{if(t==='pass')note('Пароль Wi‑Fi','sandbox16 · имитация')});
};

/* ---------- Аккумулятор ---------- */
const renderBatt=()=>{
  const y=sys(),pct=(typeof bl==='number'?Math.round(bl):87);
  const bars=[38,64,52,78,45,88,60,72,50,84,66,42];
  let h=`<div class="s18-grp s18-battcard"><div class="s18-battbig"><b>${pct}%</b><span class="s18-battbar"><i style="width:${pct}%"></i></span></div></div>`;
  h+=`<div class="s18-grp">${row({title:'Режим энергосбережения',right:sw(!!y.lowpower,'low'),t:'low'})}</div>`;
  h+='<div class="s18-sect">СОСТОЯНИЕ</div><div class="s18-grp">'+row({title:'Состояние аккумулятора',right:'<span class="s18-val">100%</span>',nav:true,t:'health'})+row({title:'Пиковое быстродействие',right:'<span class="s18-val">Норма</span>',nav:true,t:'peak'})+'</div>';
  h+='<div class="s18-sect">АКТИВНОСТЬ ЗА ПОСЛЕДНИЕ 24 ЧАСА</div><div class="s18-grp"><div class="s18-chart">'+bars.map((v,i)=>`<i style="height:${v}%" class="${i===5?'hi':''}"></i>`).join('')+'</div><div class="s18-chartlbl"><span>Экран включён</span><span>4 ч 12 мин</span></div></div>';
  h+='<div class="s18-foot">Данные аккумулятора условные: имитация не читает настоящий заряд батареи.</div>';
  page('Аккумулятор',null,h);
  bindSw(q('#body'),act=>{if(act==='low'){y.lowpower=!y.lowpower;save();document.body.classList.toggle('lpm',!!y.lowpower);settings('Аккумулятор')}});
  bindT(q('#body'),t=>{if(t==='health')note('Состояние аккумулятора','100% · имитация');else if(t==='peak')note('Пиковое быстродействие','Норма — имитация')});
};

/* ---------- Apple ID ---------- */
const renderApple=()=>{
  const y=sys(),a=y.apple;
  let h='<div class="s18-grp"><div class="s18-row s18-id" style="cursor:default"><span class="s18-ava"><svg viewBox="0 0 24 24"><circle cx="12" cy="8.4" r="4.1" fill="#fff"/><path d="M4.2 20.2c1.2-4 4.2-6 7.8-6s6.6 2 7.8 6z" fill="#fff"/></svg></span><span class="s18-lbl"><b>'+(a?esc(a.name):'Войдите в аккаунт Apple ID')+'</b><small>'+(a?esc(a.email):'Используйте Apple ID для всех служб Apple.')+'</small></span></div></div>';
  if(!a){
    h+='<div class="s18-sect">APPLE ID</div><div class="s18-grp s18-form"><input class="s18-inp" id="apEmail" type="email" placeholder="Эл. почта или номер телефона" autocomplete="off" spellcheck="false"><input class="s18-inp" id="apPass" type="password" placeholder="Пароль" autocomplete="off"></div>';
    h+='<button class="s18-btn" id="apGo">Войти</button>';
    h+='<div class="s18-foot">Вход работает только в этой имитации: логин и пароль никуда не отправляются и не сохраняются. Введите любые данные.</div>';
  }else{
    h+='<div class="s18-grp">'+row({title:'Имя',right:'<span class="s18-val">'+esc(a.name)+'</span>'})+row({title:'Эл. почта',right:'<span class="s18-val">'+esc(a.email)+'</span>'})+row({title:'iCloud',right:'<span class="s18-val">5 ГБ · бесплатно</span>',nav:true,t:'icloud'})+row({title:'Медиа и покупки',right:'<span class="s18-val">Вкл.</span>',nav:true,t:'media'})+'</div>';
    h+='<div class="s18-grp"><div class="s18-row nav" id="apOut"><span class="s18-lbl" style="color:#ff3b30">Выйти</span></div></div>';
    h+='<div class="s18-foot">Аккаунт создан только в этой имитации и хранится в памяти браузера.</div>';
  }
  page('Apple ID',null,h);
  const B=q('#body');
  if(!a){
    const go=()=>{const e=(q('#apEmail').value||'').trim(),p=(q('#apPass').value||'').trim();if(!e||!p){note('Apple ID','Введите почту и пароль');return}if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)&&!/^\+?[\d\s-]{6,}$/.test(e)){note('Apple ID','Проверьте адрес почты');return}y.apple={name:e.includes('@')?e.split('@')[0]:'Пользователь',email:e};save();settings('Apple ID');note('Apple ID','Вход выполнен · имитация')};
    q('#apGo').onclick=go;q('#apPass').onkeydown=e=>{if(e.key==='Enter')go()};
  }else{
    q('#apOut').onclick=()=>{y.apple=null;save();settings('Apple ID');note('Apple ID','Вы вышли из аккаунта')};
  }
  bindT(B,t=>{if(t==='icloud')note('iCloud','5 ГБ · имитация хранилища');else if(t==='media')note('Медиа и покупки','Вкл. · имитация')});
};

/* ---------- Основные ---------- */
const renderGen=()=>{
  const spv=(window.__ios17&&window.__ios17())||null;const sysV=spv?spv.v:'iOS 18.0';
  let h='<div class="s18-grp">'+row({title:'Об устройстве',nav:true,id:'gAbout'})+row({title:'Обновление ПО',right:'<span class="s18-val">'+esc(sysV)+'</span>',nav:true,t:'upd'})+row({title:'Хранилище iPhone',right:'<span class="s18-val">10.7 ГБ</span>',nav:true,t:'stor'})+'</div>';
  h+='<div class="s18-grp">'+row({title:'Дата и время',nav:true,t:'date'})+row({title:'Клавиатура',nav:true,t:'kb'})+row({title:'Язык и регион',right:'<span class="s18-val">Русский</span>',nav:true,t:'lang'})+'</div>';
  h+='<div class="s18-grp">'+row({title:'Перезагрузить iPhone',nav:true,id:'gReboot'})+row({title:'Сбросить настройки',nav:true,id:'gReset'})+'</div>';
  page('Основные',null,h);
  const B=q('#body');
  q('#gAbout').onclick=()=>settings('Об устройстве');
  q('#gReboot').onclick=()=>{if(window.__firstBoot)window.__firstBoot(true);else note('Перезагрузка','Недоступно')};
  q('#gReset').onclick=()=>{note('Сброс настроек','Имитация: настройки не сбрасываются')};
  bindT(B,t=>{
    if(t==='upd')note('Обновление ПО',esc(sysV)+' — установлена последняя версия (имитация)');
    else if(t==='stor')note('Хранилище iPhone','10.7 ГБ из 64 ГБ · имитация');
    else if(t==='date')note('Дата и время','Автоматически · Москва (имитация)');
    else if(t==='kb')note('Клавиатура','Русская и английская раскладки');
    else if(t==='lang')note('Язык и регион','Русский · Россия');
  });
};

/* ---------- обёртка ---------- */
const prev=settings;
settings=p=>{
  const pages={'Wi‑Fi':renderWifi,'Bluetooth':renderBt,'Сотовая связь':renderCell,'Режим модема':renderHotspot,'Аккумулятор':renderBatt,'Apple ID':renderApple,'Основные':renderGen};
  if(p&&pages[p]){try{pages[p]()}catch(e){console.error('s18sub',e)}return}
  prev(p);
};
})();

/* ================= Первый запуск: перезагрузка, активация, плавный вход ================= */
(function(){
'use strict';
const q=s=>document.querySelector(s);
let busy=false;
function firstBoot(force){
  if(busy)return;if(!force&&S.seen&&S.seen.firstboot)return;if(window.__NOBOOT)return;
  const ph=q('#ph');if(!ph)return;busy=true;
  const o=document.createElement('div');o.id='fbo';ph.append(o);
  const lock=q('#lock');
  if(lock&&force)lock.classList.add('off');
  const boot=()=>{
    o.className='';o.innerHTML=`<div class="fbo-logo">${APPLE}</div><div class="fbo-bar"><i></i></div>`;
    requestAnimationFrame(()=>{const b=o.querySelector('.fbo-bar i');if(b){b.style.transition='width 2.7s cubic-bezier(.5,.05,.28,1)';b.style.width='100%'}});
    setTimeout(term,3050);
  };
  const term=()=>{
    o.className='cr';
    const ST=[['[checkra1n] checkra1n 0.12.4 · iPhone 14 Pro',220],['[checkra1n] iOS 18.0 · checkm8',200],['[checkra1n] waiting for device...',330],['[checkra1n] usb: checkm8 device found',280],['[checkra1n] sending pongoOS...',380],['[checkra1n] pongoOS booted · booting kernel',360],['[checkra1n] mounting rootfs read-write...',330],['[checkra1n] installing bootstrap and Procursus...',430],['[checkra1n] installing Sileo...',380],['[checkra1n] all done · rebooting userspace...',380]];
    o.innerHTML=`<div class="fbo-cr"><div class="fbo-crtop"><span class="fbo-crapple">${APPLE}</span><div><b>checkra1n</b><small>v0.12.4 · checkm8</small></div><span class="fbo-crpct">0%</span></div><div class="fbo-crterm"></div><div class="fbo-crbar"><i></i></div><div class="fbo-crfoot">реальный iPhone не изменяется</div></div>`;
    const T=o.querySelector('.fbo-crterm'),B=o.querySelector('.fbo-crbar i'),P=o.querySelector('.fbo-crpct');
    let i=0;
    const next=()=>{
      if(!o.isConnected)return;
      if(i>=ST.length){P.textContent='100%';B.style.width='100%';setTimeout(act,420);return}
      const [t,d]=ST[i];
      const L=document.createElement('div');L.className='fbo-crline'+(i===ST.length-1?' ok':'');L.textContent=t;T.append(L);
      i++;const p=Math.round(i/ST.length*100);P.textContent=p+'%';B.style.width=p+'%';
      setTimeout(next,d);
    };
    setTimeout(next,120);
  };
  const act=()=>{
    o.className='act';
    o.innerHTML=`<div class="fbo-act"><div class="fbo-apple">${APPLE}</div><b>Активация iPhone…</b><div class="fbo-spin"></div></div>`;
    setTimeout(()=>{
      o.innerHTML=`<div class="fbo-act ok"><div class="fbo-apple">${APPLE}</div><b>iPhone активирован</b><span>Добро пожаловать в iOS 18</span></div>`;
      setTimeout(finish,1250);
    },1900);
  };
  const finish=()=>{
    o.style.opacity='0';
    setTimeout(()=>{
      o.remove();busy=false;S.seen=Object.assign({},S.seen||{},{firstboot:1});save();
      if(force){try{home()}catch(e){}}
      if(lock){lock.classList.remove('off');lock.animate([{opacity:0,transform:'scale(1.05)'},{opacity:1,transform:'none'}],{duration:620,easing:'cubic-bezier(.2,.9,.25,1)'})}
      if(typeof apply==='function')apply();
    },480);
  };
  boot();
}
window.__firstBoot=firstBoot;
setTimeout(()=>firstBoot(false),80);
})();

/* ================= Обработка ошибок лаунчера ================= */
(function(){
'use strict';
let shown=false;
const report=(msg)=>{try{console.error('[launcher]',msg)}catch(e){}if(shown)return;shown=true;setTimeout(()=>{shown=false},4000);try{if(typeof toast==='function')toast('Мелкая ошибка — лаунчер продолжает работу');else if(typeof note==='function')note('Лаунчер','Мелкая ошибка — работа продолжается')}catch(e){}};
window.addEventListener('error',e=>{report((e.message||'Ошибка')+' @'+(e.lineno||0))});
window.addEventListener('unhandledrejection',e=>{report(String(e.reason&&e.reason.message||e.reason||'Promise'))});
/* безопасное открытие приложений и настроек: ошибка не должна оставлять пустой экран */
try{
  const safeOpen=open_;
  open_=(id,name)=>{try{safeOpen(id,name)}catch(e){report(e.message);try{const B=q('#body');if(B&&!B.children.length)B.innerHTML='<div class="s18"><div class="s18-grp"><div class="s18-row"><span class="s18-lbl"><b>Не удалось открыть раздел</b><small>Попробуйте ещё раз или вернитесь на экран «Домой»</small></span></div></div></div>'}catch(_){}}};
}catch(e){}
try{
  const safeSet=settings;
  settings=p=>{try{safeSet(p)}catch(e){report(e.message)}};
}catch(e){}
})();

/* ================= Лаунчер: меню стола, виджеты и настройки лаунчера ================= */
(function(){
'use strict';
const q=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const phEl=q('#ph'),wgEl=q('#wg'),hmEl=q('#grid')?q('#grid').parentNode:null;
if(!phEl||!wgEl||!hmEl)return;

/* ---------- настройки лаунчера ---------- */
const LN_DEF={spd:100,anim:true,open:4,matR:24,scrim:25,spring:50,wave:true,press:true,parallax:50,notif:true,cols:4,ic:66,labels:true,wg:true,dock:true,dockfloat:false,dockalpha:25,status:true,widgets:['cal','wx'],playing:false,lock:true,sysanim:false,autoDev:true};
const ln=()=>{
  if(!S.ln||typeof S.ln!=='object')S.ln={};
  for(const k in LN_DEF){if(S.ln[k]===undefined)S.ln[k]=Array.isArray(LN_DEF[k])?LN_DEF[k].slice():LN_DEF[k]}
  if(!Array.isArray(S.ln.widgets))S.ln.widgets=LN_DEF.widgets.slice();
  S.ln.widgets=S.ln.widgets.filter((w,i,a)=>WIDGETS[w]&&a.indexOf(w)===i).slice(0,4);
  /* миграция: старые версии могли сохранить anim=false; один раз включаем анимации */
  if(S.ln._fixanim!==2){S.ln._fixanim=2;S.ln.anim=true;try{save()}catch(e){}}
  S.ln.spd=Math.max(30,Math.min(200,+S.ln.spd||100));
  if(![0,1,2,3,4].includes(+S.ln.open))S.ln.open=4;
  S.sys=S.sys||{};
  return S.ln;
};
const lnSpringCss=pr=>{const p=Math.max(0,Math.min(100,+pr||0))/100;return 'cubic-bezier(.22,1,.36,'+(0.82+p*0.78).toFixed(2)+')'};
window.__lnSpd=()=>{const l=ln();if(l.anim===false)return .001;return 100/Math.max(30,+l.spd||100)};

/* ---------- виджеты ---------- */
const WIDGETS={
 cal:{n:'Календарь',d:'День недели, число и месяц',bg:'linear-gradient(160deg,#4a4a52,#1c1c1e)',ico:'14'},
 wx:{n:'Погода',d:'Температура и прогноз в Москве',bg:'linear-gradient(160deg,#1d6fb8,#3a3a6a)',ico:'−4°'},
 clock:{n:'Часы',d:'Точное время и дата',bg:'linear-gradient(160deg,#0a1a3f,#1d2f6e)',ico:'9:41'},
 batt:{n:'Аккумулятор',d:'Заряд iPhone и кольцо уровня',bg:'linear-gradient(160deg,#173b2a,#0b1f16)',ico:'87%'},
 notes:{n:'Заметка',d:'Последняя заметка из приложения',bg:'linear-gradient(160deg,#fffbe6,#ffe9a8)',ico:'✎',dark:1},
 rem:{n:'Напоминания',d:'Ближайшие задачи и их количество',bg:'linear-gradient(160deg,#ffffff,#f2f2f7)',ico:'3',dark:1},
 music:{n:'Музыка',d:'Мини-плеер с обложкой и паузой',bg:'linear-gradient(160deg,#fa2d48,#7b1fa2)',ico:'♫'},
 acts:{n:'Активность',d:'Кольца движения и калории',bg:'linear-gradient(160deg,#1c1c1e,#0b0b0d)',ico:'◎'},
 photos:{n:'Фото',d:'Воспоминания и мини-галерея',bg:'linear-gradient(160deg,#ffffff,#e9e9ee)',ico:'▦',dark:1},
 quick:{n:'Быстрые действия',d:'Заметки, Калькулятор, Настройки, Силео',bg:'linear-gradient(160deg,#4a4a52,#1c1c1e)',ico:'＋'}
};
const WORDER=['cal','wx','clock','batt','notes','rem','music','acts','photos','quick'];
const LNI='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.5l2.2 5.6 5.8.5-4.4 3.8 1.3 5.7L12 16l-4.9 3.1 1.3-5.7L4 9.6l5.8-.5z"/></svg>';
const battLvl=()=>Math.round((typeof bat!=='undefined'&&bat&&typeof bat.level==='number')?bat.level*100:(typeof bl==='number'?bl:87));

function renderWidget(id){
  const n=new Date();
  if(id==='cal'){
    const wd=n.toLocaleDateString('ru',{weekday:'long'}).toUpperCase();
    const mo=n.toLocaleDateString('ru',{month:'long'});const moC=mo.charAt(0).toUpperCase()+mo.slice(1);
    return '<div class="iw iw-cal" data-w="cal"><div class="iw-top"><span class="iw-wd" id="iwWd">'+esc(wd)+'</span></div><b class="iw-day lw-cal-day">'+n.getDate()+'</b><span class="iw-mo" id="iwMo">'+esc(moC)+'</span></div>';
  }
  if(id==='wx')return '<div class="iw iw-wx" data-w="wx"><div class="iw-top"><span class="iw-loc">Москва</span><svg class="iw-wxi" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 16.5a4 4 0 0 1-.6-7.95 5.5 5.5 0 0 1 10.7-1.1A3.8 3.8 0 0 1 17.5 16.5z"/><path d="M8.5 19.2l-.7 1.4M12.2 19.2l-.7 1.4M15.9 19.2l-.7 1.4"/></svg></div><b class="iw-temp">−4°</b><span class="iw-hl">Снег · −7° / −2°</span></div>';
  if(id==='clock'){
    const hm=n.toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'});
    const dt=n.toLocaleDateString('ru',{weekday:'short',day:'numeric',month:'short'});
    return '<div class="iw iw-clock" data-w="clock" style="background:linear-gradient(160deg,#0a1a3f,#1d2f6e)"><div class="lw-title">Часы</div><b class="lw-big lw-clock-t">'+hm+'</b><span class="lw-sub lw-clock-d">'+esc(dt)+'</span></div>';
  }
  if(id==='batt'){
    const lv=Math.max(0,Math.min(100,battLvl()));
    const ch=(typeof bat!=='undefined'&&bat&&bat.charging)?'Заряжается':'От батареи';
    return '<div class="iw iw-batt" data-w="batt"><div class="lw-title">Аккумулятор</div><div class="lw-battrow"><svg class="lw-ring" viewBox="0 0 44 44"><circle cx="22" cy="22" r="18" class="lw-rb"/><circle cx="22" cy="22" r="18" class="lw-rf lw-batt-ring" stroke-dasharray="113.1" stroke-dashoffset="'+(113.1*(1-lv/100)).toFixed(1)+'"/></svg><div style="min-width:0"><b class="lw-batt-pct">'+lv+'%</b><span class="lw-sub">'+ch+'</span></div></div></div>';
  }
  if(id==='notes'){
    const tx=(S.note||'').trim();
    return '<div class="iw iw-notes" data-w="notes" style="background:#fffbe6;color:#1c1c1e"><div class="lw-title" style="color:#b8860b">Заметка</div><div class="lw-note">'+(tx?esc(tx.slice(0,140)):'Нажмите, чтобы открыть Заметки')+'</div><span class="lw-sub" style="color:#8a6d1a">Заметки ›</span></div>';
  }
  if(id==='rem'){
    const rem=Array.isArray(S.rem)?S.rem:[];
    return '<div class="iw iw-rem" data-w="rem" style="background:#fff;color:#1c1c1e"><div class="lw-title" style="color:#ff3b30">Напоминания</div><b class="lw-big">'+rem.length+'</b><span class="lw-sub" style="color:#6e6e73">'+(rem[0]?esc(String(rem[0]).slice(0,40)):'Нет задач')+'</span></div>';
  }
  if(id==='music'){
    const pl=ln().playing;
    return '<div class="iw iw-music" data-w="music" style="background:linear-gradient(160deg,#fa2d48,#7b1fa2)"><div class="lw-title">Сейчас играет</div><div class="lw-mrow"><span class="lw-art">♫</span><div style="min-width:0;flex:1"><b class="lw-track">Любимый плейлист</b><span class="lw-sub">Apple Music</span></div></div><span class="lw-sub">'+(pl?'Играет · нажмите для паузы':'Пауза · нажмите, чтобы играть')+'</span></div>';
  }
  if(id==='acts'){
    return '<div class="iw iw-acts" data-w="acts" style="background:linear-gradient(160deg,#1c1c1e,#0b0b0d)"><div class="lw-title" style="color:#ff375f">Активность</div><div class="lw-actrow"><svg class="lw-rings" viewBox="0 0 64 64"><circle class="lr1" cx="32" cy="32" r="27"/><circle class="lr2" cx="32" cy="32" r="19"/><circle class="lr3" cx="32" cy="32" r="11"/></svg><div style="min-width:0"><b class="lw-big" style="font-size:28px">420</b><span class="lw-sub">ккал из 600</span></div></div></div>';
  }
  if(id==='photos'){
    return '<div class="iw iw-photos" data-w="photos" style="background:#fff;color:#1c1c1e"><div class="lw-title" style="color:#8e8e93">Фото</div><div class="lw-grid4"><i></i><i></i><i></i><i></i></div><span class="lw-sub" style="color:#6e6e73">Воспоминания ›</span></div>';
  }
  if(id==='quick'){
    return '<div class="iw iw-quick" data-w="quick"><div class="lw-title">Быстрые действия</div><div class="lw-qgrid"><button type="button" data-open="notes">Заметки</button><button type="button" data-open="calc">Калькулятор</button><button type="button" data-open="set">Настройки</button><button type="button" data-open="store">Силео</button></div></div>';
  }
  return '';
}
let wgSig='';
function renderWidgets(){
  const ids=ln().widgets.slice();wgSig=ids.join(',');
  wgEl.classList.toggle('wmulti',ids.length>2);
  wgEl.classList.toggle('wone',ids.length===1);
  wgEl.classList.toggle('wnone',ids.length===0);
  wgEl.innerHTML='<span id="wd" hidden></span><span id="wm" hidden></span><span id="wn" hidden></span>'+ids.map(renderWidget).join('');
}
function updWidgets(){
  const n=new Date();
  const wd=n.toLocaleDateString('ru',{weekday:'long'}).toUpperCase();
  const mo=n.toLocaleDateString('ru',{month:'long'}),moC=mo.charAt(0).toUpperCase()+mo.slice(1);
  document.querySelectorAll('#iwWd').forEach(e=>e.textContent=wd);
  document.querySelectorAll('#iwMo').forEach(e=>e.textContent=moC);
  document.querySelectorAll('.lw-cal-day').forEach(e=>e.textContent=n.getDate());
  const k=window.__clockLook?window.__clockLook():null;
  const hm=n.toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit',hour12:!!(k&&k.hour12)});
  document.querySelectorAll('.lw-clock-t').forEach(e=>{e.textContent=hm;if(k){e.style.fontFamily=k.fam||'';e.style.fontWeight=String(k.weight||600);e.style.color=k.color||''}});
  const dt=n.toLocaleDateString('ru',{weekday:'short',day:'numeric',month:'short'});
  document.querySelectorAll('.lw-clock-d').forEach(e=>e.textContent=dt);
  const lv=Math.max(0,Math.min(100,battLvl()));
  document.querySelectorAll('.lw-batt-pct').forEach(e=>e.textContent=lv+'%');
  document.querySelectorAll('.lw-batt-ring').forEach(e=>e.setAttribute('stroke-dashoffset',(113.1*(1-lv/100)).toFixed(1)));
}
setInterval(()=>{try{updWidgets()}catch(e){}},1000);window.__updWidgets=()=>{try{updWidgets()}catch(e){}};

wgEl.addEventListener('click',e=>{
  const qb=e.target.closest('[data-open]');
  if(qb){const id=qb.dataset.open;const nm={notes:'Заметки',calc:'Калькулятор',set:'Настройки',store:'Силео'}[id]||'Заметки';try{open_(id,nm)}catch(_){}return}
  const w=e.target.closest('.iw[data-w]');if(!w)return;
  const id=w.dataset.w;
  if(id==='music'){const l=ln();l.playing=!l.playing;save();renderWidgets();return}
  try{
    if(id==='notes')open_('notes','Заметки');
    else if(id==='rem')open_('more','Напоминания');
    else if(id==='photos')open_('more','Фото');
    else if(id==='cal')open_('more','Календарь');
    else if(id==='wx')open_('more','Погода');
    else if(id==='clock')open_('more','Часы');
    else if(id==='batt'){open_('set','Настройки');setTimeout(()=>{try{settings('Аккумулятор')}catch(_){}},80)}
  }catch(_){}
});

/* ---------- шторка выбора виджетов ---------- */
const mk=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e};
const wgSheet=mk('div');wgSheet.id='lnWg';
wgSheet.innerHTML='<div class="lnw-sheet" role="dialog"><div class="lnw-grab"></div><div class="lnw-head"><b>Добавить виджет</b><button type="button" id="lnwDone">Готово</button></div><div class="lnw-sub" id="lnwSub"></div><div class="lnw-grid" id="lnwGrid"></div></div>';
phEl.append(wgSheet);
wgSheet.addEventListener('click',e=>{if(e.target===wgSheet)wgSheet.classList.remove('on')});
function renderWgSheet(){
  const l=ln();
  const sub=q('#lnwSub');if(sub)sub.textContent='На экране «Домой»: '+l.widgets.length+' из 4. Нажмите на карточку, чтобы добавить или убрать виджет.';
  const grid=q('#lnwGrid');if(!grid)return;grid.innerHTML='';
  WORDER.forEach(id=>{
    const w=WIDGETS[id],on=l.widgets.indexOf(id)>=0;
    const c=document.createElement('button');c.type='button';c.className='lnw-card'+(on?' on':'');c.dataset.w=id;
    c.innerHTML='<span class="lnw-prev" style="background:'+w.bg+';'+(w.dark?'color:#1c1c1e':'')+'"><small>'+esc(w.n.toUpperCase())+'</small><b>'+w.ico+'</b></span><b>'+esc(w.n)+'</b><small>'+esc(w.d)+'</small><span class="lnw-btn">'+(on?'Убрать':'Добавить')+'</span>';
    c.onclick=()=>{
      const l2=ln(),i=l2.widgets.indexOf(id);
      if(i>=0)l2.widgets.splice(i,1);
      else{
        if(l2.widgets.length>=4){try{note('Виджеты','На экране уже 4 виджета — уберите один')}catch(_){}return}
        l2.widgets.push(id);
      }
      save();renderWidgets();renderWgSheet();
    };
    grid.append(c);
  });
}
function openWgPicker(){try{renderWgSheet()}catch(e){}wgSheet.classList.add('on')}
const wgDone=q('#lnwDone');if(wgDone)wgDone.onclick=()=>wgSheet.classList.remove('on');

/* ---------- меню по долгому нажатию на экране «Домой» ---------- */
const MIC={
 widget:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><path d="M17 14v6M14 17h6"/></svg>',
 edit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4l11-11-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>',
 wall:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 16l-5-5-8 8"/></svg>',
 gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.6M12 18.6v2.6M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2.8 12h2.6M18.6 12h2.6M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>',
 trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13M10 11v5M14 11v5"/></svg>',
 rec:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="13" height="14" rx="3"/><path d="M8 5V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-1"/></svg>',
 done:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>'
};
const lnMenu=mk('div');lnMenu.id='lnMenu';
lnMenu.innerHTML='<div class="lnm-card" role="menu"><div class="lnm-head" id="lnmHead"></div><div id="lnmBody"></div></div>';
phEl.append(lnMenu);
lnMenu.addEventListener('click',e=>{if(e.target===lnMenu)lnMenu.classList.remove('on')});
function closeLnMenu(){lnMenu.classList.remove('on')}
function openLnPage(page){
  closeLnMenu();
  try{open_('set','Настройки');setTimeout(()=>{try{settings(page)}catch(_){}},80)}catch(_){}
}
function showLnMenu(kind,wid){
  const head=q('#lnmHead'),body=q('#lnmBody');if(!head||!body)return;
  const editing=phEl.classList.contains('edit');
  head.innerHTML=kind==='widget'&&wid?('<b>'+esc(WIDGETS[wid]?WIDGETS[wid].n:'Виджет')+'</b><small>Виджет на экране «Домой»</small>'):(editing?'<b>Редактирование стола</b><small>Перетащите значки или добавьте виджет</small>':'<b>Экран «Домой»</b><small>Выберите действие</small>');
  const items=[];
  if(kind==='widget'&&wid)items.push({ic:MIC.trash,c:'#ff453a',t:'Удалить виджет',s:'Убрать с экрана «Домой»',fn:()=>{const l=ln();l.widgets=l.widgets.filter(x=>x!==wid);save();renderWidgets();if(wgSheet.classList.contains('on'))renderWgSheet()}});
  items.push({ic:MIC.widget,c:'#0a84ff',t:'Добавить виджет',s:'Календарь, Погода, Часы и другие',fn:openWgPicker});
  if(!editing)items.push({ic:MIC.edit,c:'#ff9f0a',t:'Изменить экран «Домой»',s:'Переставить значки и папки',fn:()=>{closeLnMenu();try{home();setEdit(true)}catch(e){}}});
  else items.push({ic:MIC.done,c:'#30d158',t:'Готово',s:'Выйти из редактирования',fn:()=>{closeLnMenu();try{setEdit(false)}catch(e){}}});
  if(!editing)items.push({ic:MIC.wall,c:'#bf5af2',t:'Обои',s:'Сменить фон рабочего стола',fn:()=>openLnPage('Обои')});
  if(!editing)items.push({ic:MIC.rec,c:'#5e5ce6',t:'Недавние приложения',s:'Открытые приложения и TrollStore',fn:()=>{try{window.__recents&&window.__recents()}catch(e){}}});
  if(!editing&&S.t&&S.t.gravitation)items.push({ic:MIC.refresh,c:'#ff9f0a',t:'Встряхнуть значки',s:'Gravitation: отцепить или вернуть значки',fn:()=>{try{window.__gvShake&&window.__gvShake()}catch(e){}}});
  items.push({ic:MIC.gear,c:'#8e8e93',t:'Настройки лаунчера',s:'Анимации, сетка, док и виджеты',fn:()=>openLnPage('Лаунчер')});
  body.innerHTML='';
  items.forEach(it=>{
    const b=document.createElement('button');b.type='button';b.className='lnm-item';
    b.innerHTML='<span class="lnm-ic" style="background:'+it.c+'">'+it.ic+'</span><span style="flex:1;min-width:0"><span style="display:block">'+esc(it.t)+'</span><small>'+esc(it.s)+'</small></span>';
    b.onclick=()=>{closeLnMenu();try{it.fn()}catch(e){console.error('lnmenu',e)}};
    body.append(b);
  });
  lnMenu.classList.add('on');
}

/* кнопка «+ Виджет» и настройки в режиме редактирования */
const editBar=mk('div');editBar.id='lnEditBar';
editBar.innerHTML='<button type="button" id="lnAddW"><span>＋</span> Виджет</button><button type="button" id="lnSetBtn" aria-label="Настройки лаунчера"><span>⚙</span></button>';
phEl.append(editBar);
const addWB=q('#lnAddW'),setBtn=q('#lnSetBtn');
if(addWB)addWB.onclick=e=>{e.stopPropagation();openWgPicker()};
if(setBtn)setBtn.onclick=e=>{e.stopPropagation();openLnPage('Лаунчер')};

const isHomeIdle=()=>{
  try{
    if(window.__gvUnhinged&&window.__gvUnhinged())return false;
    if(!q('#lock').classList.contains('off'))return false;
    if(q('#app').classList.contains('on'))return false;
    if(q('#cc').classList.contains('on'))return false;
    if(q('#spot').style.display==='block')return false;
    if(q('#sws').style.display==='flex')return false;
    if(q('#nts').style.display==='block')return false;
    if(q('#mnu').style.display==='block')return false;
    const fdE=q('#fd');if(fdE&&fdE.classList.contains('on'))return false;
    if(lnMenu.classList.contains('on')||wgSheet.classList.contains('on'))return false;
    return true;
  }catch(e){return false}
};
let lpTimer=null,lpTarget=null;
const clearLp=()=>{if(lpTimer){clearTimeout(lpTimer);lpTimer=null}lpTarget=null};
hmEl.addEventListener('pointerdown',e=>{
  if(e.pointerType==='mouse'&&e.button!==0)return;
  if(!isHomeIdle())return;
  const t=e.target;
  if(t.closest('.ic,#dock,#mnu,#sws,#nts,#lnMenu,#lnWg,#spot,#fd,#cc,.wide,.wstack,#st,#lnEditBar'))return;
  const iw=t.closest('.iw[data-w]');
  if(!iw&&!(t.closest('.page')||t.closest('#wg')||t===hmEl))return;
  if(!iw&&phEl.classList.contains('edit'))return;
  clearLp();
  const x=e.clientX,y=e.clientY;
  lpTarget=iw?iw.dataset.w:null;
  lpTimer=setTimeout(()=>{
    lpTimer=null;
    try{navigator.vibrate?.(12)}catch(_){}
    const w=lpTarget;lpTarget=null;
    showLnMenu(w?'widget':'home',w);
  },430);
  const cancel=ev=>{if(ev.type==='pointermove'&&Math.hypot(ev.clientX-x,ev.clientY-y)<10)return;clearLp();removeEventListener('pointermove',cancel);removeEventListener('pointerup',cancel);removeEventListener('pointercancel',cancel)};
  addEventListener('pointermove',cancel);addEventListener('pointerup',cancel);addEventListener('pointercancel',cancel);
});
phEl.addEventListener('contextmenu',e=>{
  if(!isHomeIdle())return;
  const t=e.target;
  if(t.closest('#app,#cc,#spot,#fd,#mnu,#sws,#nts,#lnMenu,#lnWg,#st,#dock,.ic'))return;
  const iw=t.closest('.iw[data-w]');
  if(iw){e.preventDefault();showLnMenu('widget',iw.dataset.w);return}
  if(t.closest('.page')||t.closest('#wg')||t===hmEl||t.closest('.full')){e.preventDefault();showLnMenu('home')}
});

/* ---------- данные устройства и автоподстройка лаунчера ---------- */
window.__devInfo=()=>{
  try{if(window.Android&&Android.deviceInfo){const j=JSON.parse(Android.deviceInfo()||'{}');if(j&&j.model)return j}}catch(e){}
  let dark=false;try{dark=!!(window.matchMedia&&matchMedia('(prefers-color-scheme:dark)').matches)}catch(e){}
  const dpr=window.devicePixelRatio||1;
  return {browser:true,mfr:'Браузер',model:(navigator.platform||'Устройство'),android:'—',sdk:0,w:screen.width,h:screen.height,dpw:Math.round(screen.width/dpr),dph:Math.round(screen.height/dpr),density:Math.round(dpr*160),densityX:dpr,dark:dark,fontScale:1,animScale:null,locale:(navigator.language||'ru-RU'),is24:true,ramTotal:(navigator.deviceMemory||0)*1024,ramAvail:0,storTotal:0,storFree:0,ver:'HTML',home:false,battery:(typeof bl==='number'?bl:87)};
};
window.__adaptDevice=(force)=>{
  try{
    const d=window.__devInfo();if(!d||d.browser)return false;
    S.dev={mfr:d.mfr,model:d.model,android:d.android,sdk:d.sdk,w:d.w,h:d.h,dpw:d.dpw,dph:d.dph,density:d.density,dark:!!d.dark,fontScale:d.fontScale,animScale:d.animScale,locale:d.locale,is24:!!d.is24,ramTotal:d.ramTotal,ramAvail:d.ramAvail,storTotal:d.storTotal,storFree:d.storFree,ver:d.ver,home:!!d.home,battery:d.battery,h12:!d.is24};
    const l=ln();
    if(l.autoDev===false&&!force){save();return false}
    let changed=false;
    if(!!(S.sys&&S.sys.dark)!==!!d.dark){S.sys=S.sys||{};S.sys.dark=!!d.dark;changed=true}
    const dpw=+d.dpw||390;
    const ic=dpw<360?58:(dpw<390?62:(dpw<420?66:70));
    if(+l.ic!==ic){l.ic=ic;changed=true}
    let spd=100;
    if(d.animScale!=null){
      const sc=+d.animScale;
      if(sc>0.05){spd=Math.max(50,Math.min(200,Math.round((100/sc)/5)*5));if(Math.abs(100/sc-spd)>1)spd=Math.max(50,Math.min(200,Math.round(100/sc)))}
    }
    if(+l.spd!==spd){l.spd=spd;changed=true}
    /* исправление: прежняя версия могла сама выключить анимации, если в системе они отключены */
    if(l.anim===false&&l.autoDev!==false&&!l._fixanim&&d.animScale!=null&&+d.animScale<=0.05){l.anim=true;changed=true}
    if(!l._fixanim){l._fixanim=true;changed=true}
    save();
    if(changed){
      apply();
      try{window.__applyClockLook&&window.__applyClockLook()}catch(e){}
      try{window.__andBuild&&window.__andBuild()}catch(e){}
      try{if(typeof renderWidgets==='function')renderWidgets()}catch(e){}
    }
    return changed;
  }catch(e){return false}
};

/* ---------- страница «Настройки лаунчера» ---------- */
function renderLn(){
  const B=q('#body');if(!B)return;
  const st=B.scrollTop||0;
  q('#title').textContent='Настройки лаунчера';
  const l=ln(),sys=S.sys||{};
  const swRow=(act,title,sub,on)=>'<div class="s18-row" data-lnsw="'+act+'"><span class="s18-lbl">'+title+(sub?'<small>'+sub+'</small>':'')+'</span><button type="button" class="s18-sw'+(on?' on':'')+'" data-act="'+act+'" aria-label="'+esc(title)+'"></button></div>';
  const slRow=(key,title,min,max,step,unit,val)=>'<label class="ln-sl"><span class="ln-slh"><span>'+title+'</span><output id="lno-'+key+'">'+val+unit+'</output></span><input type="range" data-lnrg="'+key+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'"></label>';
  const segRow=(key,title,opts,cur)=>'<div class="ln-segwrap"><div class="ln-seglbl">'+title+'</div><div class="ln-seg" data-lnseg="'+key+'">'+opts.map(o=>'<button type="button" data-v="'+o[0]+'" class="'+(String(cur)===String(o[0])?'on':'')+'">'+o[1]+'</button>').join('')+'</div></div>';
  let h='<div class="s18 ln-page"><div class="s18-back" id="lnBack"><span>‹</span> Настройки</div>';
  h+='<div class="ln-hero"><span class="ln-hero-ic">'+LNI+'</span><div><b>Лаунчер Sandbox16</b><small>Анимации и функции оболочки. Работает без джейлбрейка и не меняет твики Sileo.</small></div></div>';
  const andDef=!!(window.Android&&Android.isDefaultHome);
  let isDef=false;if(andDef){try{isDef=!!Android.isDefaultHome()}catch(e){isDef=false}}
  h+='<div class="s18-sect">ЛАУНЧЕР ПО УМОЛЧАНИЮ</div><div class="s18-grp"><div class="s18-row nav" id="lnDefaultRow"><span class="s18-lbl">Сделать основным<small>'+(isDef?'Sandbox16 уже выбран лаунчером по умолчанию':(andDef?'Открыть системный выбор лаунчера по умолчанию':'Доступно в приложении Sandbox16 для Android'))+'</small></span>'+(isDef?'<span class="s18-val">Основной</span>':'<span class="s18-chev">›</span>')+'</div></div>';
  h+='<div class="s18-sect">АНИМАЦИИ</div><div class="s18-grp ln-g">';
  h+=swRow('anim','Анимации интерфейса','Плавные переходы и эффекты',l.anim!==false);
  h+=slRow('spd','Скорость анимаций',50,200,5,'%',l.spd);
  h+=segRow('open','Открытие приложений',[[4,'Material'],[0,'Пружина'],[1,'Затухание'],[2,'Снизу'],[3,'Без']],l.open);
  h+=slRow('spring','Пружинистость',0,100,5,'%',l.spring);
  h+=slRow('matR','Скругление окна (Material)',8,48,2,' пкс',l.matR);
  h+=slRow('scrim','Затемнение фона (Material)',0,70,5,'%',l.scrim);
  h+='<div class="ln-hint">Стиль «Material» раскрывает приложение из значка, как в Material Launcher: окно растёт из места значка с закруглёнными углами. Настройки действуют на все приложения лаунчера и на запуск приложений Android.</div>';
  h+=swRow('wave','Подпрыгивание значков','Значки подпрыгивают после разблокировки и при возврате на стол',l.wave!==false);
  h+=swRow('press','Отклик на нажатие','Значок сжимается при касании',l.press!==false);
  h+=slRow('parallax','Параллакс обоев',0,100,5,'%',l.parallax);
  h+=swRow('notif','Анимация уведомлений','Баннеры плавно выезжают сверху',l.notif!==false);
  h+='</div>';
  h+='<div class="s18-sect">ЭКРАН «ДОМОЙ»</div><div class="s18-grp ln-g">';
  h+=segRow('cols','Сетка значков',[[4,'4 колонки'],[5,'5 колонок']],l.cols);
  h+=slRow('ic','Размер значков',52,74,2,' пкс',l.ic);
  h+=swRow('labels','Подписи значков','Названия под значками',l.labels!==false);
  h+=swRow('wg','Виджеты','Показывать виджеты на столе',l.wg!==false);
  h+='</div>';
  h+='<div class="s18-grp"><div class="s18-row nav" id="lnAddWRow"><span class="s18-lbl">Добавить виджет<small>На экране: '+l.widgets.length+' из 4</small></span><span class="s18-chev">›</span></div><div class="s18-row nav" id="lnEditRow"><span class="s18-lbl">Изменить экран «Домой»<small>Переставить значки и папки</small></span><span class="s18-chev">›</span></div></div>';
  h+='<div class="s18-sect">ДОК И СТРОКА СОСТОЯНИЯ</div><div class="s18-grp ln-g">';
  h+=swRow('dock','Показывать док','Нижняя панель с приложениями',l.dock!==false);
  h+=swRow('dockfloat','Плавающий док','Компактный док по центру экрана',l.dockfloat===true);
  h+=slRow('dockalpha','Прозрачность дока',0,60,5,'%',l.dockalpha);
  h+=swRow('status','Строка состояния','Время и индикаторы сверху',l.status!==false);
  h+='</div>';
  const isAnd=!!window.Android;
  const lockSvc=isAnd&&Android.lockServiceOn?(()=>{try{return !!Android.lockServiceOn()}catch(e){return false}})():false;
  const hasOv=isAnd&&Android.hasOverlay?(()=>{try{return !!Android.hasOverlay()}catch(e){return false}})():false;
  h+='<div class="s18-sect">ЭКРАН БЛОКИРОВКИ</div><div class="s18-grp ln-g">';
  h+=swRow('lock','Экран блокировки лаунчера','Показывать при запуске и возврате в лаунчер',l.lock!==false);
  h+=swRow('locksvc','Экран блокировки при включении телефона',!isAnd?'Доступно в приложении Sandbox16 для Android':(lockSvc&&hasOv?'При включении экрана показывать экран блокировки лаунчера вместо системного':(lockSvc?'Нужно разрешить показ поверх других окон — нажмите':'Показывать экран блокировки лаунчера при включении экрана')),lockSvc&&hasOv);
  h+='</div>';
  h+='<div class="s18-grp"><div class="s18-row nav" id="lnLockNowRow"><span class="s18-lbl">Заблокировать сейчас<small>Показать экран блокировки лаунчера</small></span><span class="s18-chev">›</span></div><div class="s18-row nav" id="lnLockSysRow"><span class="s18-lbl">Системный экран блокировки<small>'+(isAnd?'Отключите его в настройках Android (Нет / Свайп), чтобы не появлялся экран Android':'Настройки блокировки Android — только в приложении для Android')+'</small></span><span class="s18-chev">›</span></div></div>';
  const sysGranted=isAnd&&Android.hasSystemAnimPermission?(()=>{try{return !!Android.hasSystemAnimPermission()}catch(e){return false}})():false;
  h+='<div class="s18-sect">АНИМАЦИИ НА УСТРОЙСТВЕ</div><div class="s18-grp ln-g">';
  h+=swRow('sysanim','Анимации всех приложений Android','Системные анимации открытия, закрытия и переключения любых приложений на телефоне',l.sysanim===true);
  h+='<div class="ln-hint" id="lnSysHint">'+(!isAnd?'Доступно в приложении Sandbox16 для Android':(sysGranted?(l.sysanim===true?('Разрешение выдано. Скорость '+(l.anim!==false?l.spd+'%':'— анимации выключены')+' и стиль «'+({4:'Material',0:'Пружина',1:'Затухание',2:'Снизу',3:'Без'}[+l.open]||'Material')+'» применяются к системным анимациям всех приложений Android. Скорость 100% — обычная, меньше 100% — быстрее, больше 100% — медленнее.'):'Разрешение выдано. Включите переключатель — скорость и стиль из настроек лаунчера будут применяться к системным анимациям всех приложений Android (открытие, закрытие, переключение).'):'Чтобы менять скорость анимаций всех приложений на устройстве, выдайте разрешение через ADB: pm grant com.sandbox16.launcher android.permission.WRITE_SECURE_SETTINGS (или через root), затем включите переключатель. Без разрешения можно открыть настройки анимаций Android и выставить их вручную.'))+'</div>';
  h+='<div class="s18-row nav" id="lnDevAnimRow"><span class="s18-lbl">Анимации Android (для разработчиков)<small>'+(isAnd?'Открыть системные настройки скорости анимаций':'Доступно в приложении Sandbox16 для Android')+'</small></span><span class="s18-chev">›</span></div>';
  h+='</div>';
  const dev=window.__devInfo?window.__devInfo():null;
  h+='<div class="s18-sect">УСТРОЙСТВО</div><div class="s18-grp ln-g">';
  h+=swRow('autoDev','Подстраивать под устройство','Тёмная тема, скорость анимаций, размер значков и формат времени как в системе',l.autoDev!==false);
  if(dev){
    const gb=v=>v?(v/1073741824).toFixed(1)+' ГБ':'—';
    const cells=[['Модель',((dev.mfr?dev.mfr+' ':'')+(dev.model||'—')).trim()],['Android',(dev.android||'—')+(dev.sdk?' · API '+dev.sdk:'')],['Экран',dev.dpw+'×'+dev.dph+' dp'],['Разрешение и плотность',dev.w+'×'+dev.h+' px · '+dev.density+' dpi · ×'+(+dev.densityX||1).toFixed(2)],['Тёмная тема',dev.dark?'Включена':'Выключена'],['Масштаб анимаций',dev.animScale==null?'—':(+dev.animScale).toFixed(2)+'×'],['Масштаб шрифта',Math.round((+dev.fontScale||1)*100)+'%'],['Язык',dev.locale||'—'],['Формат времени',dev.is24?'24 часа':'12 часов'],['Память',dev.ramTotal?(dev.ramTotal>=1024?(dev.ramTotal/1024).toFixed(1)+' ГБ':dev.ramTotal+' МБ')+(dev.ramAvail?' · свободно '+Math.round(dev.ramAvail)+' МБ':''):'—'],['Накопитель',dev.storTotal?(gb(dev.storFree)+' свободно из '+gb(dev.storTotal)):'—'],['Заряд',dev.battery!=null?dev.battery+'%':'—'],['Версия лаунчера',dev.ver||'—'],['Лаунчер по умолчанию',dev.home?'Да':'Нет']];
    h+='<div class="ln-dev-grid">'+cells.map(c=>'<div class="ln-dev-cell"><small>'+esc(c[0])+'</small><b>'+esc(String(c[1]))+'</b></div>').join('')+'</div>';
  }
  h+='<div class="ln-hint">'+((dev&&!dev.browser)?(l.autoDev!==false?'Лаунчер подстраивает тёмную тему, скорость анимаций, размер значков и формат времени под настройки телефона. Данные устройства считаны из Android и обновляются при изменении настроек системы.':'Автоподстройка выключена — используются только ваши настройки лаунчера.'):('Данные из браузера: экран '+screen.width+'×'+screen.height+', плотность '+(+devicePixelRatio||1).toFixed(2)+'×, язык '+(navigator.language||'—')+'. В приложении для Android здесь будут модель, версия Android, память и накопитель.'))+'</div>';
  h+='</div>';
  h+='<div class="s18-sect">ОФОРМЛЕНИЕ</div><div class="s18-grp ln-g">';
  h+=segRow('icons','Стиль значков',[['light','Светлые'],['dark','Тёмные'],['tint','Тонированные']],sys.icons||'light');
  h+='<div class="s18-row nav" id="lnWallRow"><span class="s18-lbl">Обои<small>Фон экрана блокировки и стола</small></span><span class="s18-chev">›</span></div>';
  h+='<div class="s18-row nav" id="lnDispRow"><span class="s18-lbl">Экран и яркость<small>Тёмное оформление и яркость</small></span><span class="s18-chev">›</span></div>';
  h+='</div>';
  let ver='';if(window.Android&&Android.version){try{ver=Android.version()}catch(e){}}
  h+='<div class="s18-sect">ОБНОВЛЕНИЯ</div><div class="s18-grp"><div class="s18-row nav" id="lnUpdRow"><span class="s18-lbl">Обновления приложения<small>'+(ver?'Версия '+esc(ver)+' · новая версия ставится поверх старой':'Открыть страницу загрузки обновления')+'</small></span><span class="s18-chev">›</span></div></div>';
  h+='<div class="s18-grp"><div class="s18-row nav" id="lnResetRow"><span class="s18-lbl" style="color:#ff3b30">Сбросить настройки лаунчера</span></div></div>';
  h+='<div class="s18-foot">Настройки лаунчера действуют только в этом приложении и не заменяют твики Sileo. Твики открываются в Sileo после джейлбрейка.</div>';
  h+='</div>';
  B.innerHTML=h;B.scrollTop=st;
  const bk=q('#lnBack');if(bk)bk.onclick=()=>settings();
  B.querySelectorAll('[data-lnsw]').forEach(row=>{
    const btn=row.querySelector('.s18-sw');if(!btn)return;
    row.onclick=e=>{
      e.preventDefault();
      const k=row.dataset.lnsw,l2=ln();
      if(k==='locksvc'){
        if(!(window.Android&&Android.setLockService)){try{note('Экран блокировки','Доступно в приложении Sandbox16 для Android')}catch(e){}return}
        try{Android.setLockService(!lockSvc)}catch(e){}
        setTimeout(()=>{try{renderLn()}catch(e){}},250);
        return;
      }
      const cur=k==='dockfloat'?(l2[k]===true):(l2[k]!==false);
      l2[k]=!cur;save();apply();if(k==='autoDev'&&l2[k]){try{window.__adaptDevice&&window.__adaptDevice(true)}catch(e){}}renderLn();
    };
  });
  B.querySelectorAll('[data-lnrg]').forEach(inp=>{
    const k=inp.dataset.lnrg,out=q('#lno-'+k);
    inp.oninput=()=>{
      const l2=ln();l2[k]=+inp.value;
      if(out)out.textContent=inp.value+((k==='ic'||k==='matR')?' пкс':'%');
      save();applyLn();
    };
    inp.onchange=()=>{try{renderLn()}catch(e){}};
  });
  B.querySelectorAll('[data-lnseg]').forEach(seg=>{
    const k=seg.dataset.lnseg;
    seg.querySelectorAll('button').forEach(b=>b.onclick=()=>{
      const l2=ln(),v=b.dataset.v;
      if(k==='open'){l2.open=+v;if(+v!==3&&l2.anim===false)l2.anim=true}
      else if(k==='cols')l2.cols=+v;
      else if(k==='icons'){S.sys.icons=v;save();apply();renderLn();return}
      save();apply();renderLn();
    });
  });
  const bind=(id,fn)=>{const e=q('#'+id);if(e)e.onclick=fn};
  bind('lnAddWRow',()=>openWgPicker());
  bind('lnEditRow',()=>{try{home();setEdit(true)}catch(e){}});
  bind('lnWallRow',()=>settings('Обои'));
  bind('lnDispRow',()=>settings('Экран'));
  bind('lnResetRow',()=>{S.ln=null;ln();save();apply();renderWidgets();renderLn();try{note('Лаунчер','Настройки сброшены')}catch(e){}});
  bind('lnDefaultRow',()=>{
    if(window.Android&&Android.openDefaultHomeSettings){
      try{Android.openDefaultHomeSettings()}catch(e){try{note('Лаунчер','Не удалось открыть выбор лаунчера')}catch(_){}}
    }else{
      try{note('Лаунчер','Сделать основным можно только в приложении Sandbox16 для Android')}catch(e){}
    }
  });
  bind('lnLockNowRow',()=>{try{const lk=q('#lock');if(lk){lk.classList.remove('off');home()}}catch(e){}});
  bind('lnLockSysRow',()=>{
    if(window.Android&&Android.openLockScreenSettings){try{Android.openLockScreenSettings()}catch(e){}}
    else{try{note('Системный экран блокировки','Отключите блокировку Android в настройках телефона')}catch(e){}}
  });
  window.__refreshLockService=()=>{try{if(q('.ln-page'))renderLn()}catch(e){}};
  bind('lnDevAnimRow',()=>{
    if(window.Android&&Android.openDeveloperSettings){try{Android.openDeveloperSettings();return}catch(e){}}
    try{note('Анимации Android','Откройте «Для разработчиков → Анимация окон / Переходы / Длительность анимации»')}catch(e){}
  });
  bind('lnUpdRow',()=>{
    const url='https://github.com/brputktest013-design/sandbox16-launcher/releases/tag/apk-latest';
    if(window.Android&&Android.openUpdates){try{Android.openUpdates();return}catch(e){}}
    try{window.open(url,'_blank')}catch(e){}
  });
  window.__refreshDefault=()=>{try{window.__adaptDevice&&window.__adaptDevice()}catch(e){};try{if(q('.ln-page'))renderLn()}catch(e){}};
}

function applyLn(){
  const l=ln();
  phEl.style.setProperty('--ln-spd',(Math.max(30,+l.spd||100)/100).toFixed(2));
  try{phEl.style.setProperty('--ln-ease',lnSpringCss(l.spring))}catch(e){}
  phEl.classList.toggle('ln-noanim',l.anim===false);
  phEl.classList.toggle('ln-nopress',l.press===false);
  phEl.classList.toggle('ln-nonotif',l.notif===false);
  phEl.classList.toggle('ln-nolabel',l.labels===false);
  phEl.classList.toggle('ln-nodock',l.dock===false);
  phEl.classList.toggle('ln-floatdock',l.dockfloat===true);
  phEl.classList.toggle('ln-nostatus',l.status===false);
  phEl.classList.toggle('ln-nowg',l.wg===false);
  phEl.style.setProperty('--da',(Math.max(0,Math.min(60,+l.dockalpha||0))/100).toFixed(2));
  const ic=Math.max(44,Math.min(80,+l.ic||66));
  phEl.style.setProperty('--ln-ic',ic+'px');
  phEl.classList.toggle('ln-icsize',ic!==66);
  const five=!!(S.t&&(S.t.five||S.t.fivecol))||(+l.cols===5);
  phEl.classList.toggle('ln-five',five);
  try{
    const g=q('#grid');
    if(g&&!(S.t&&S.t.snug)){
      const cols=five?'repeat(5,1fr)':'repeat(4,66px)';
      g.style.gridTemplateColumns=cols;g.style.justifyContent='space-between';
      document.querySelectorAll('.xg').forEach(x=>{x.style.gridTemplateColumns=cols;x.style.justifyContent='space-between'});
    }
  }catch(e){}
  try{S.sys.anim=+l.open||0;spring=lnSpringCss(l.spring);springE=lnSpringCss(l.spring)}catch(e){}
  try{phEl.style.setProperty('--ln-matr',Math.max(8,Math.min(48,+l.matR||24))+'px')}catch(e){}
  try{phEl.style.setProperty('--ln-scrim',(Math.max(0,Math.min(70,l.scrim==null?25:+l.scrim))/100).toFixed(2))}catch(e){}
  try{phEl.classList.toggle('ln-sysanim',l.sysanim===true)}catch(e){}
  try{if(window.Android&&Android.setAnimPrefs)Android.setAnimPrefs(+l.spd||100,l.anim!==false,+l.open||0,+l.spring||50)}catch(e){}
  try{if(window.Android&&Android.applySystemAnim)Android.applySystemAnim(+l.spd||100,l.anim!==false,l.sysanim===true)}catch(e){}
  if(l.widgets.join(',')!==wgSig){try{renderWidgets()}catch(e){}}
}

/* ---------- обёртки ---------- */
const lnApply=apply;apply=()=>{lnApply();applyLn()};
const lnSettings=settings;settings=p=>{lnSettings(p);if(p==='Лаунчер'){try{renderLn()}catch(e){console.error('lnSettings',e)}}};

/* ---------- запуск ---------- */
try{ln();renderWidgets();applyLn();window.__ln=ln;window.__lnAnim=()=>{const l=ln();return{spd:+l.spd||100,anim:l.anim!==false,open:+l.open||0,spring:+l.spring||0,matR:+l.matR||24,scrim:l.scrim==null?25:+l.scrim}};setTimeout(()=>{try{window.__adaptDevice&&window.__adaptDevice();window.__applyClockLook&&window.__applyClockLook()}catch(e){}},300)}catch(e){console.error('lnInit',e)}
})();

/* ---------- видимая анимация запуска приложений Android (не зависит от системных анимаций) ---------- */
(function(){
  const cfg=()=>{try{return window.__lnAnim?window.__lnAnim():{spd:100,anim:true,open:4,spring:50,matR:24,scrim:25}}catch(e){return{spd:100,anim:true,open:4,spring:50,matR:24,scrim:25}}};
  const bgOf=el=>{try{const cs=el?getComputedStyle(el):null;const im=el&&el.querySelector&&el.querySelector('img');if(im&&im.src)return 'url("'+im.src+'") center/cover no-repeat';if(cs&&cs.backgroundImage&&cs.backgroundImage!=='none')return cs.backgroundImage}catch(e){}return '#3a3a3c'};
  const overlayLaunch=(iconEl,cb)=>{
    try{
      const l=cfg(),style=+l.open||0;
      if(l.anim===false||style===3){cb();return}
      const phEl=document.getElementById('ph');if(!phEl){cb();return}
      const P=phEl.getBoundingClientRect();
      const r=(iconEl&&iconEl.getBoundingClientRect)?iconEl.getBoundingClientRect():null;
      const vis=r&&r.width>2&&r.height>2&&r.right>P.left&&r.left<P.right&&r.bottom>P.top&&r.top<P.bottom;
      const rect=vis?{left:r.left-P.left,top:r.top-P.top,width:r.width,height:r.height}:{left:P.width/2-33,top:P.height/2-33,width:66,height:66};
      const sp=Math.max(.45,Math.min(1.6,(100/Math.max(30,+l.spd||100))));
      const rad=Math.max(8,Math.min(48,+l.matR||24)),sc=Math.max(0,Math.min(70,l.scrim==null?25:+l.scrim))/100;
      const springP=Math.max(0,Math.min(100,+l.spring||0))/100;
      const scrim=document.createElement('div');scrim.id='lnLaunchScrim';
      scrim.style.cssText='position:absolute;inset:0;z-index:58;background:#000;opacity:0;pointer-events:none;';
      const ov=document.createElement('div');ov.id='lnLaunch';ov.style.pointerEvents='none';
      const D=Math.round((style===4?320:290)*sp);
      let anims=[];
      if(style===2){
        ov.style.cssText='position:absolute;inset:0;z-index:59;background:#000;border-radius:'+rad+'px 0 0;overflow:hidden;';
        ov.innerHTML='<div style="position:absolute;inset:0;background:'+bgOf(iconEl)+';opacity:.25"></div>';
        phEl.append(scrim,ov);
        anims.push(ov.animate([{transform:'translateY(100%)'},{transform:'translateY(0)'}],{duration:D,easing:'cubic-bezier(.2,0,0,1)',fill:'forwards'}));
        anims.push(scrim.animate([{opacity:0},{opacity:sc}],{duration:D,easing:'ease-out',fill:'forwards'}));
      }else{
        ov.style.cssText='position:absolute;z-index:59;background:'+bgOf(iconEl)+';left:'+rect.left+'px;top:'+rect.top+'px;width:'+rect.width+'px;height:'+rect.height+'px;border-radius:'+(rect.width*.225)+'px;overflow:hidden;box-shadow:0 10px 30px #0006;';
        phEl.append(scrim,ov);
        const full={left:'0px',top:'0px',width:P.width+'px',height:P.height+'px',borderRadius:'0px',opacity:1};
        if(style===4){
          anims.push(ov.animate([{left:rect.left+'px',top:rect.top+'px',width:rect.width+'px',height:rect.height+'px',borderRadius:(rect.width*.225)+'px',opacity:1},full],{duration:D,easing:'cubic-bezier(.2,0,0,'+(1+springP*.35).toFixed(2)+')',fill:'forwards'}));
          anims.push(scrim.animate([{opacity:0},{opacity:sc}],{duration:D,easing:'ease-out',fill:'forwards'}));
        }else if(style===0){
          ov.style.left=(rect.left+rect.width/2-rect.width*.75)+'px';ov.style.top=(rect.top+rect.height/2-rect.height*.75)+'px';ov.style.width=(rect.width*1.5)+'px';ov.style.height=(rect.height*1.5)+'px';
          anims.push(ov.animate([{transform:'scale(.55)',opacity:0},{transform:'scale(1.04)',opacity:1,offset:.7},{transform:'scale(1)',opacity:1}],{duration:D,easing:'cubic-bezier(.2,1.1,.3,1)',fill:'forwards'}));
          anims.push(scrim.animate([{opacity:0},{opacity:sc}],{duration:D,easing:'ease-out',fill:'forwards'}));
        }else{
          anims.push(ov.animate([{opacity:0},{opacity:1}],{duration:D,easing:'ease-out',fill:'forwards'}));
          anims.push(scrim.animate([{opacity:0},{opacity:sc}],{duration:D,easing:'ease-out',fill:'forwards'}));
        }
      }
      if(iconEl&&iconEl.animate){try{iconEl.animate([{transform:'scale(1)'},{transform:'scale(1.14)'},{transform:'scale(1)'}],{duration:D*.7,easing:'ease-out'})}catch(e){}}
      let fired=false;const go=()=>{if(fired)return;fired=true;try{cb()}catch(e){};setTimeout(()=>{try{ov.remove();scrim.remove()}catch(e){}},420*sp)};
      setTimeout(go,Math.round(D*.86));
      try{anims[0].finished.then(go).catch(()=>{})}catch(e){}
    }catch(e){cb()}
  };
  const orig=window.__launchAndroid;
  window.__launchAndroid=(pkg,iconEl)=>{
    const doLaunch=()=>{if(typeof orig==='function')orig(pkg,iconEl);else try{Android.launch(pkg)}catch(e){}};
    overlayLaunch(iconEl,doLaunch);
  };
  /* Возврат на стол из любого приложения: видимая анимация по выбранному стилю */
  window.__onReturnHome=()=>{
    try{
      const l=cfg(),style=+l.open||0;if(l.anim===false||style===3)return;
      const hmEl=document.getElementById('hm')||document.getElementById('grid');
      const phEl=document.getElementById('ph');if(!hmEl||!phEl)return;
      const D=Math.round(320*(+l.spd||100)/100);
      if(style===4){
        hmEl.animate([{transform:'scale(.93)',opacity:.82},{transform:'scale(1)',opacity:1}],{duration:D,easing:'cubic-bezier(.2,0,0,1)'});
        const sc=document.getElementById('lnScrim');if(sc)sc.animate([{opacity:.25},{opacity:0}],{duration:D,easing:'ease-out'});
      }else if(style===0){
        hmEl.animate([{transform:'scale(.86)',opacity:.5},{transform:'scale(1.02)',opacity:1,offset:.7},{transform:'scale(1)',opacity:1}],{duration:D,easing:'cubic-bezier(.2,1.1,.3,1)'});
      }else if(style===1){
        hmEl.animate([{opacity:0},{opacity:1}],{duration:D,easing:'ease-out'});
      }else{
        hmEl.animate([{transform:'translateY(12%)',opacity:.6},{transform:'none',opacity:1}],{duration:D,easing:'cubic-bezier(.2,0,0,1)'});
      }
    }catch(e){}
  };
})();

/* ---------- видимые эффекты новых твиков из подборок TikTok ---------- */
(function(){
  'use strict';
  const q=s=>document.querySelector(s);
  const ph=q('#ph'),app=q('#app'),st=q('#st'),lock=q('#lock'),date=q('#date'),ccb=q('#ccb');
  if(!ph||!app||!st||!lock||!date)return;
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const zepp=document.createElement('span');zepp.id='zepp';st.insertBefore(zepp,ccb);
  const ngt=document.createElement('div');ngt.id='ngt';date.after(ngt);
  const tfp=document.createElement('div');tfp.id='tfp';app.append(tfp);
  const lvc=document.createElement('div');lvc.id='lvc';ph.insertBefore(lvc,app);
  const cfv=(t,k)=>{try{return cf(t,k)}catch(e){return undefined}};
  function applyNewTw(){
    try{
      const t=S.t||{};
      const ztx=cfv('zeppelin','txt')||'Anon';zepp.textContent=ztx;
      const zst=+cfv('zeppelin','st');zepp.style.fontWeight=zst===1?'700':(zst===2?'300':'500');
      zepp.style.letterSpacing=zst===1?'-.2px':(zst===2?'.6px':'.1px');
      const ntxt=cfv('nugget','txt')||'Добро пожаловать в iOS 18';
      const npill=cfv('nugget','pill')!==false;
      ngt.innerHTML='<span>'+esc(ntxt)+'</span>'+(npill?'<i>Nugget · iOS 18</i>':'');
      const en=Object.keys(t).filter(k=>t[k]).length;
      tfp.textContent='TrollFools · внедрено '+en+' твиков';
      const cnt=(typeof APPS!=='undefined'?Object.keys(APPS).length:0)+((S.apps||[]).length);
      lvc.textContent=cfv('livecontainer','count')!==false?('LiveContainer · приложений: '+cnt):'LiveContainer';
      ph.classList.toggle('pk-nodots',!!t.purekfd&&cfv('purekfd','dots')===false);
      ph.style.setProperty('--ser-glow',(Math.max(10,Math.min(80,+cfv('serotonin','glow')||45))/100).toFixed(2));
      const mg=+cfv('misaka','g')||0;
      const cols=[['168,85,247','56,189,248'],['56,189,248','34,211,238'],['244,114,182','168,85,247']][mg]||['168,85,247','56,189,248'];
      ph.style.setProperty('--mis-a',cols[0]);ph.style.setProperty('--mis-b',cols[1]);
      ph.classList.toggle('cowa-nopct',!!t.cowabunga&&cfv('cowabunga','pct')===false);
      ph.classList.toggle('cowa-noglass',!!t.cowabunga&&cfv('cowabunga','glass')===false);
      ph.classList.toggle('bt-nobadge',!!t.battoolkit&&cfv('battoolkit','badge')===false);
      ph.classList.toggle('tf-nobadge',!!t.trollfools&&cfv('trollfools','badge')===false);
      ph.classList.toggle('bs-nobadge',!!t.bootstrap&&cfv('bootstrap','badge')===false);
    }catch(e){}
  }
  const prev=apply;apply=()=>{prev();applyNewTw()};
  try{applyNewTw()}catch(e){}
})();

/* ================= Dock: MoreDock + EarlyDock, подпрыгивание значков, Gravitation ================= */
(function(){
'use strict';
const q=s=>document.querySelector(s);
const ph=q('#ph'),lock=q('#lock'),app=q('#app'),pages=q('#pages'),dock=q('#dock'),grid=q('#grid');
if(!ph||!lock||!app||!pages||!dock)return;

/* ---------- новые твики Sileo: EarlyDock и MoreDock ---------- */
[['earlydock','EarlyDock','Док появляется раньше значков: при закрытии приложения и возврате на рабочий стол док уже на месте','Рабочий стол','#7dd3fc','#0369a1','<rect x="6" y="26" width="36" height="14" rx="6"/><rect class="f" x="11" y="30" width="7" height="6" rx="2"/><rect x="20" y="30" width="7" height="6" rx="2"/><rect x="29" y="30" width="7" height="6" rx="2"/><path d="M24 6v13M18 12l6-6 6 6"/>'],
 ['moredock','MoreDock','Больше значков в доке: до 8 приложений, добавление и удаление через долгое нажатие на значок','Рабочий стол','#fda4af','#9f1239','<rect x="5" y="27" width="38" height="14" rx="6"/><rect class="f" x="9" y="31" width="6" height="6" rx="2"/><rect x="17" y="31" width="6" height="6" rx="2"/><rect x="25" y="31" width="6" height="6" rx="2"/><rect x="33" y="31" width="6" height="6" rx="2"/><path d="M12 20V8M24 22V6M36 20V8"/>']].forEach(([k,n,d,cat,c1,c2,gly])=>{
  if(!TW.some(t=>t[0]===k))TW.push([k,n,d]);
  CAT[k]=cat;AVC[k]=[c1,c2];if(!GL[k])GL[k]=gly;
  if(window.__PM&&!window.__PM[k]){
    const AU=['Havoc Team','Sileo Team','Сообщество Sileo'],h=k.split('').reduce((a,c)=>a+c.charCodeAt(0),0);
    window.__PM[k]={id:'com.sandbox.'+k,ver:'1.'+(1+h%8)+'.'+(h%7),author:AU[h%3],repo:'Havoc',size:14+h%96,long:d+'. Твик для iOS 18 (arm64e). Меняет интерфейс в этой имитации и никак не затрагивает настоящий iPhone.'};
  }
});
TS.earlydock=[Rg('d','Задержка значков',0,240,20,100,' мс')];
TS.moredock=[Rg('n','Слотов в доке',5,8,1,6),Bn('Сбросить док','Вернуть стандартные 4 значка',()=>{S.wdock=null;S.adock=null;save();icons();try{note('MoreDock','Док сброшен')}catch(e){}})];

/* ---------- MoreDock: логика дока ---------- */
const DEF_DOCK=['notes','calc','store','set'];
window.__dockMax=()=>{try{if(S.t&&S.t.moredock){const n=+cf('moredock','n');return Math.max(5,Math.min(8,isNaN(n)?6:n))}}catch(e){}return 4};
window.__dockIds=()=>{
  const max=window.__dockMax();
  const all=[...Object.keys(APPS).map(id=>id),...(S.apps||[]).map(n=>'app:'+n)];
  let d=Array.isArray(S.wdock)?S.wdock.slice():DEF_DOCK.slice();
  d=d.filter((k,i,a)=>all.includes(k)&&a.indexOf(k)===i).slice(0,max);
  return d;
};
window.__dockMenuItems=b=>{
  try{
    const inD=!!b.closest('#dock');
    if(window.__andMode){
      const pkg=b.dataset&&b.dataset.p;if(!pkg)return [];
      if(!S.t||!S.t.moredock)return [['MoreDock','Включите твик MoreDock в Sileo, чтобы менять док',()=>{try{note('MoreDock','Твик MoreDock выключен')}catch(e){}}]];
      const max=window.__dockMax(),cur=()=>Array.isArray(S.adock)?S.adock.slice():[...dock.querySelectorAll('.ic')].map(x=>x.dataset.p).filter(Boolean);
      if(inD)return [['Убрать из дока',()=>{const a=cur().filter(p=>p!==pkg);S.adock=a.length?a.slice(0,max):null;save();icons();try{note('MoreDock','Значок убран из дока')}catch(e){}}]];
      if(cur().length>=max)return [['Док заполнен',()=>{try{note('MoreDock','В доке уже '+max+' значков — увеличьте число слотов в настройках твика')}catch(e){}}]];
      return [['Добавить в док',()=>{const a=cur();if(a.indexOf(pkg)<0)a.push(pkg);S.adock=a.slice(0,max);save();icons();try{note('MoreDock','Значок добавлен в док')}catch(e){}}]];
    }
    const k=b.dataset&&b.dataset.k;if(!k)return [];
    if(!S.t||!S.t.moredock)return [['MoreDock','Включите твик MoreDock в Sileo, чтобы менять док',()=>{try{note('MoreDock','Твик MoreDock выключен')}catch(e){}}]];
    const max=window.__dockMax();
    if(inD)return [['Убрать из дока',()=>{const a=window.__dockIds().filter(x=>x!==k);S.wdock=a.length?a.slice(0,max):null;save();icons();try{note('MoreDock','Значок убран из дока')}catch(e){}}]];
    if(window.__dockIds().length>=max)return [['Док заполнен',()=>{try{note('MoreDock','В доке уже '+max+' значков — увеличьте число слотов в настройках твика')}catch(e){}}]];
    return [['Добавить в док',()=>{const a=window.__dockIds();if(a.indexOf(k)<0)a.push(k);S.wdock=a.slice(0,max);save();icons();try{note('MoreDock','Значок добавлен в док')}catch(e){}}]];
  }catch(e){return []}
};
let lastDn='',lastDsz='';
const syncDock=()=>{
  try{
    const W=ph.clientWidth||390,max=window.__dockMax(),on=!!(S.t&&S.t.moredock);
    const dn=String(on?max:4);
    const sz=Math.max(36,Math.min(66,Math.floor((W-40)/(+dn))-5))+'px';
    if(dn!==lastDn){lastDn=dn;ph.style.setProperty('--dn',dn)}
    if(sz!==lastDsz){lastDsz=sz;ph.style.setProperty('--dicsz',sz)}
  }catch(e){}
};

/* ---------- подпрыгивание значков (bounce) ---------- */
window.__iconBounce=()=>{
  try{
    if(!S.ln||S.ln.wave===false)return;
    if(window.__gvUnhinged&&window.__gvUnhinged())return;
    const sp=window.__lnSpd?window.__lnSpd():1;if(sp<=0.01)return;
    if(!lock.classList.contains('off'))return;
    if(app.classList.contains('on'))return;
    if(!pages||!pages.children.length)return;
    const pg=pages.children[Math.max(0,Math.min(pages.children.length-1,Math.round(pages.scrollLeft/Math.max(1,pages.clientWidth))))];
    const gr=pg?pg.querySelector('#grid,.xg'):null;
    const cols=(()=>{if(!gr)return 4;const cs=getComputedStyle(gr).gridTemplateColumns;const n=(cs||'').trim().split(/\s+/).filter(x=>x&&x!=='none'&&x!=='0px').length;return n>=2?n:4})();
    document.querySelectorAll('#pages .ic,#dock .ic').forEach(b=>{try{(b.getAnimations?b.getAnimations():[]).forEach(a=>{if(a.id==='icb')a.cancel()})}catch(e){}});
    const kf=[{transform:'translateY(30px) scale(.3)',opacity:0,offset:0},{transform:'translateY(-10px) scale(1.1)',opacity:1,offset:.32},{transform:'translateY(5px) scale(.95)',opacity:1,offset:.52},{transform:'translateY(-3px) scale(1.04)',opacity:1,offset:.7},{transform:'translateY(1px) scale(.99)',opacity:1,offset:.86},{transform:'none',opacity:1,offset:1}];
    const base=830*sp,list=pg?[...pg.querySelectorAll('.ic')]:[];
    list.forEach((b,i)=>{const r=Math.floor(i/cols),c=i%cols;try{b.animate(kf,{duration:base,delay:(r*29+c*14)*sp,easing:'linear',fill:'backwards',id:'icb'})}catch(e){}});
    const rows=Math.ceil(list.length/cols);
    [...dock.querySelectorAll('.ic')].forEach((b,c)=>{try{b.animate(kf,{duration:base,delay:(rows*29+16+c*15)*sp,easing:'linear',fill:'backwards',id:'icb'})}catch(e){}});
  }catch(e){}
};

/* ---------- EarlyDock ---------- */
const edProps=['display','gridTemplateColumns','justifyContent','alignItems','justifyItems','paddingTop','paddingRight','paddingBottom','paddingLeft','borderTopLeftRadius','borderTopRightRadius','borderBottomLeftRadius','borderBottomRightRadius','background','backgroundColor','backgroundImage','boxShadow','columnGap','rowGap','boxSizing','backdropFilter','webkitBackdropFilter'];
const copyDock=(src,dst)=>{
  const cs=getComputedStyle(src);edProps.forEach(p=>{try{if(cs[p]!=null&&cs[p]!=='')dst.style[p]=cs[p]}catch(e){}});
  dst.style.position='absolute';dst.style.pointerEvents='none';dst.style.zIndex='5';dst.style.margin='0';dst.style.transform='none';
  [...src.children].forEach((c,i)=>{const t=dst.children[i];if(!t)return;const ci=c.querySelector('i'),ti=t.querySelector('i'),cl=c.querySelector('.icl'),tl=t.querySelector('.icl'),cc=getComputedStyle(c);
    if(ti&&ci){const s=getComputedStyle(ci);['width','height','borderTopLeftRadius','borderTopRightRadius','borderBottomLeftRadius','borderBottomRightRadius','background','backgroundImage','backgroundSize','backgroundPosition','backgroundColor','color','display','placeItems','alignItems','justifyContent','fontSize','fontWeight','boxShadow','border','transform','overflow'].forEach(p=>{try{if(s[p]!=null&&s[p]!=='')ti.style[p]=s[p]}catch(e){}});ti.style.margin='0';
      ti.querySelectorAll('svg').forEach(sv=>{sv.style.width='100%';sv.style.height='100%'});
      ti.querySelectorAll('img').forEach(im=>{im.style.width='100%';im.style.height='100%';im.style.objectFit='cover';im.style.borderRadius='inherit';im.style.display='block'});
      ti.querySelectorAll('span.bd').forEach(bd=>{bd.style.display='none'});
    }
    if(tl)tl.style.display='none';
    t.style.margin='0';t.style.maxWidth='none';t.style.pointerEvents='none';t.style.fontSize=cc.fontSize;t.style.display='flex';t.style.flexDirection='column';t.style.alignItems='center';t.style.justifyContent='center';t.style.transform='none';
  });
};
let edTimer=null;
const earlyDockWeb=()=>{
  try{
    if(!S.t||!S.t.earlydock)return;
    if(!lock.classList.contains('off'))return;
    if(!dock.children.length)return;
    const P=ph.getBoundingClientRect(),r=dock.getBoundingClientRect();if(!r.width||!r.height)return;
    const old=q('#edDock');if(old)old.remove();clearTimeout(edTimer);
    const c=dock.cloneNode(true);c.id='edDock';copyDock(dock,c);
    c.style.left=(r.left-P.left)+'px';c.style.top=(r.top-P.top)+'px';c.style.width=r.width+'px';c.style.height=r.height+'px';c.style.visibility='visible';c.style.opacity='1';
    ph.append(c);dock.style.visibility='hidden';
    const sp=window.__lnSpd?window.__lnSpd():1,D=Math.max(140,420*sp);
    const kf=[{transform:'translateY(46px) scale(.72)',opacity:0,offset:0},{transform:'translateY(-6px) scale(1.06)',opacity:1,offset:.45},{transform:'translateY(2px) scale(.99)',opacity:1,offset:.7},{transform:'none',opacity:1,offset:1}];
    try{c.animate(kf,{duration:D,easing:'cubic-bezier(.2,.9,.25,1)',fill:'both'})}catch(e){}
    edTimer=setTimeout(()=>{try{c.remove()}catch(e){};try{dock.style.visibility=''}catch(e){};edTimer=null},Math.max(200,400*sp));
  }catch(e){try{dock.style.visibility='';const o=q('#edDock');if(o)o.remove()}catch(_){}}
};

/* ---------- Gravitation (как оригинальный твик Kritanta) ---------- */
const GV={unhinged:false,bodies:[],raf:0,last:0,acc:0,gx:0,gy:0,hasTilt:false,manual:false,fg:true,finger:null,scroll:0,listeners:0,lastShake:-1e9,prevAcc:null,W:0,H:0};
const gvEnabled=()=>!!(S.t&&S.t.gravitation);
const gvFg=()=>{try{return cf('gravitation','fg')!==false}catch(e){return true}};
const gvCanUnhinge=()=>{try{
  if(!gvEnabled())return false;
  if(!lock.classList.contains('off'))return false;
  if(app.classList.contains('on'))return false;
  if(ph.classList.contains('edit'))return false;
  const sws=q('#sws');if(sws&&sws.style.display==='flex')return false;
  const mnu=q('#mnu');if(mnu&&mnu.style.display==='block')return false;
  return true;
}catch(e){return false}};
const gvCollect=()=>{
  const P=ph.getBoundingClientRect(),W=P.width,H=P.height;
  const pg=pages.children[Math.max(0,Math.min(pages.children.length-1,Math.round(pages.scrollLeft/Math.max(1,pages.clientWidth))))];
  const els=[...(pg?pg.querySelectorAll('.ic'):[]),...dock.querySelectorAll('.ic')],out=[];
  els.forEach((b,idx)=>{
    const i=b.querySelector('i');if(!i)return;
    const br=b.getBoundingClientRect(),ir=i.getBoundingClientRect();if(!br.width||!ir.width)return;
    const cx=ir.left-P.left+ir.width/2,cy=ir.top-P.top+ir.height/2,size=Math.min(ir.width,ir.height);
    out.push({b,i,x:cx,y:cy,dx:0,dy:0,vx:0,vy:0,ang:0,va:0,r:size*0.46,size,ox:ir.left-br.left+ir.width/2,oy:ir.top-br.top+ir.height/2,homeX:cx,homeY:cy,idx});
  });
  return {bodies:out,W,H};
};
const gvRender=()=>{
  for(const o of GV.bodies){
    o.dx=o.x-o.homeX;o.dy=o.y-o.homeY;
    o.b.style.transform='translate3d('+o.dx.toFixed(2)+'px,'+o.dy.toFixed(2)+'px,0) rotate('+o.ang.toFixed(2)+'deg)';
  }
};
const gvStep=(dt)=>{
  const G=1000,W=GV.W,H=GV.H,top=26,bot=H-6,left=4,right=W-4;
  const fg=GV.fg&&GV.finger?GV.finger:null;
  let gx=GV.gx,gy=GV.gy;
  if(!GV.hasTilt&&!GV.manual){const t=performance.now()/1000;gx=0.18*Math.sin(t*0.9)+0.12*Math.cos(t*1.7);gy=0.55+0.1*Math.sin(t*1.3)}
  GV.acc+=dt;const h=1/120;let n=0;
  while(GV.acc>=h&&n<8){
    GV.acc-=h;n++;const s=h,B=GV.bodies;
    for(const o of B){
      o.vx+=gx*3*G*s;o.vy+=gy*3*G*s;
      if(fg){
        const ddx=fg.x-o.x,ddy=fg.y-o.y,r=Math.hypot(ddx,ddy);
        if(r>1&&r<420){
          const force=Math.max(0.5,Math.min(6,fg.force)),strength=50*force,minR=100,rr=Math.max(r,minR);
          const a=strength*25*(minR/rr)*(minR/rr)*(r>minR?1:0.55);
          o.vx+=ddx/r*a*s;o.vy+=ddy/r*a*s;
          const fd=Math.exp(-1.6*s);o.vx*=fd;o.vy*=fd;
        }
      }
      const damp=Math.exp(-0.35*s);o.vx*=damp;o.vy*=damp;
      const sp=Math.hypot(o.vx,o.vy);if(sp>2600){o.vx*=2600/sp;o.vy*=2600/sp}
      o.x+=o.vx*s;o.y+=o.vy*s;
      const want=(o.vx/o.size)*72;o.va+=(want-o.va)*Math.min(1,6*s);o.ang+=o.va*s;
    }
    for(const o of B){
      const r=o.r;
      if(o.x<left+r){o.x=left+r;if(o.vx<0){o.vx=-o.vx*0.45;o.va*=0.8}}
      if(o.x>right-r){o.x=right-r;if(o.vx>0){o.vx=-o.vx*0.45;o.va*=0.8}}
      if(o.y<top+r){o.y=top+r;if(o.vy<0){o.vy=-o.vy*0.45;o.va*=0.8}}
      if(o.y>bot-r){o.y=bot-r;if(o.vy>0){o.vy=-o.vy*0.45;o.va*=0.8}}
    }
    for(let a=0;a<B.length;a++)for(let c=a+1;c<B.length;c++){
      const A=B[a],C=B[c];const dx=C.x-A.x,dy=C.y-A.y,d=Math.hypot(dx,dy),min=A.r+C.r;
      if(d<min&&d>0.0001){
        const nx=dx/d,ny=dy/d,pen=min-d;
        A.x-=nx*pen*0.5;A.y-=ny*pen*0.5;C.x+=nx*pen*0.5;C.y+=ny*pen*0.5;
        const rvx=C.vx-A.vx,rvy=C.vy-A.vy,vn=rvx*nx+rvy*ny;
        if(vn<0){
          const j=-(1+0.42)*vn/2;
          A.vx-=nx*j;A.vy-=ny*j;C.vx+=nx*j;C.vy+=ny*j;
          const tx=-ny,ty=nx,vt=rvx*tx+rvy*ty,jt=Math.max(-200,Math.min(200,vt*0.12));
          A.vx+=tx*jt*0.3;A.vy+=ty*jt*0.3;C.vx-=tx*jt*0.3;C.vy-=ty*jt*0.3;
          A.va+=vt*0.5;C.va-=vt*0.5;
        }
      }
    }
  }
};
const gvLoop=ts=>{
  if(!GV.unhinged)return;
  GV.raf=requestAnimationFrame(gvLoop);
  if(!GV.last){GV.last=ts;return}
  let dt=(ts-GV.last)/1000;GV.last=ts;if(dt<=0)return;if(dt>0.05)dt=0.05;
  if(pages.scrollLeft!==GV.scroll)pages.scrollLeft=GV.scroll;
  gvStep(dt);gvRender();
};
const gvUnhinge=()=>{
  if(GV.unhinged||!gvCanUnhinge())return false;
  const col=gvCollect();if(!col.bodies.length)return false;
  GV.bodies=col.bodies;GV.W=col.W;GV.H=col.H;GV.unhinged=true;GV.scroll=pages.scrollLeft;GV.finger=null;GV.last=0;GV.acc=0;GV.fg=gvFg();
  GV.bodies.forEach((o,k)=>{
    try{o.b.getAnimations().forEach(a=>{if(a.id==='icb')a.cancel()})}catch(e){}
    o.b.style.transition='none';o.b.style.translate='';
    o.b.style.transformOrigin=o.ox.toFixed(1)+'px '+o.oy.toFixed(1)+'px';
    o.b.style.willChange='transform';o.b.style.zIndex=String(30+((k*7)%20));
    o.b.style.transform='translate3d(0px,0px,0) rotate(0deg)';
  });
  ph.classList.add('gv-on');
  try{GV.bodies.forEach((o,k)=>{o.i.animate([{transform:'scale(1)'},{transform:'scale(1.12)'},{transform:'scale(1)'}],{duration:260,delay:k*8,easing:'ease-out'})})}catch(e){}
  try{cancelAnimationFrame(GV.raf)}catch(e){}GV.raf=requestAnimationFrame(gvLoop);
  return true;
};
const gvRehinge=instant=>{
  try{ph.classList.remove('gv-on')}catch(e){}
  if(!GV.unhinged)return;
  GV.unhinged=false;try{cancelAnimationFrame(GV.raf)}catch(e){}GV.raf=0;
  const sp=window.__lnSpd?window.__lnSpd():1;
  const dur=instant?1:Math.max(520,1000*Math.min(1.4,Math.max(.55,sp)));
  const B=GV.bodies;GV.bodies=[];GV.finger=null;
  B.forEach((o,k)=>{
    const from='translate3d('+o.dx.toFixed(2)+'px,'+o.dy.toFixed(2)+'px,0) rotate('+o.ang.toFixed(2)+'deg)',to='translate3d(0px,0px,0) rotate(0deg)';
    let cleared=false;
    const clear=()=>{if(cleared)return;cleared=true;try{o.b.style.transform='';o.b.style.transformOrigin='';o.b.style.willChange='';o.b.style.zIndex='';o.b.style.transition='';o.b.style.translate=''}catch(e){}};
    if(instant){clear();return}
    try{
      const a=o.b.animate([{transform:from},{transform:to}],{duration:dur,delay:k*10,easing:'cubic-bezier(.22,1.22,.36,1)',fill:'forwards'});
      a.onfinish=()=>{try{a.cancel()}catch(e){};clear()};
      a.oncancel=()=>{clear()};
      setTimeout(()=>{if(!cleared){try{a.cancel()}catch(e){};clear()}},dur+k*10+160);
    }catch(e){clear()}
  });
};
const gvToggle=()=>{
  if(!gvEnabled()){try{note('Gravitation','Включите твик в Sileo')}catch(e){};return false}
  if(GV.unhinged){gvRehinge();return false}
  if(!gvCanUnhinge())return false;
  const ok=gvUnhinge();
  if(ok){try{navigator.vibrate?.(18)}catch(e){};try{note('Gravitation','Значки отцеплены — наклоняйте телефон')}catch(e){}}
  return ok;
};
window.__gvShake=()=>{try{return gvToggle()}catch(e){return false}};
window.__gvUnhinged=()=>GV.unhinged;
window.__gvRehinge=gvRehinge;
window.__gvTilt=(beta,gamma)=>{const b=(+beta||0)*Math.PI/180,g=(+gamma||0)*Math.PI/180;GV.gx=Math.sin(g);GV.gy=Math.sin(b)*Math.cos(g);GV.hasTilt=true;GV.manual=true};
window.__gvFinger=(x,y,force)=>{GV.finger=(x==null)?null:{x:+x,y:+y,force:force==null?2:+force}};
window.__gvState=()=>({on:gvEnabled(),unhinged:GV.unhinged,n:GV.bodies.length,gx:GV.gx,gy:GV.gy,fg:GV.fg,hasTilt:GV.hasTilt,finger:!!GV.finger,bodies:GV.bodies.map(o=>({x:+o.x.toFixed(1),y:+o.y.toFixed(1),vx:+o.vx.toFixed(1),vy:+o.vy.toFixed(1),ang:+o.ang.toFixed(1)}))});
window.__gvStepFor=ms=>{try{if(!GV.unhinged)return;const n=Math.max(1,Math.min(1200,Math.round((+ms||0)/1000*120)));for(let i=0;i<n;i++)gvStep(1/120);gvRender()}catch(e){}};
const gvOrient=e=>{
  if(!gvEnabled())return;
  if(e.beta==null&&e.gamma==null)return;
  const b=(+e.beta||0)*Math.PI/180,g=(+e.gamma||0)*Math.PI/180;
  GV.gx=Math.sin(g);GV.gy=Math.sin(b)*Math.cos(g);GV.hasTilt=true;
};
const gvMotion=e=>{
  if(!gvEnabled())return;
  const now=performance.now();let mag=0,delta=0;
  const a=e.acceleration;
  if(a&&(a.x!=null||a.y!=null||a.z!=null))mag=Math.hypot(a.x||0,a.y||0,a.z||0);
  const g=e.accelerationIncludingGravity;
  if(g&&(g.x!=null||g.y!=null||g.z!=null)){
    if(GV.prevAcc)delta=Math.hypot((g.x||0)-GV.prevAcc.x,(g.y||0)-GV.prevAcc.y,(g.z||0)-GV.prevAcc.z);
    GV.prevAcc={x:g.x||0,y:g.y||0,z:g.z||0};
  }
  if(now-GV.lastShake<1200)return;
  if(mag>13||delta>24){GV.lastShake=now;if(GV.unhinged||gvCanUnhinge())gvToggle()}
};
const gvPos=e=>{const P=ph.getBoundingClientRect();return{x:e.clientX-P.left,y:e.clientY-P.top}};
const gvDown=e=>{
  if(!GV.unhinged||!gvFg()||GV.finger)return;
  const p=gvPos(e);let force=2;
  if(e.pointerType==='mouse')force=1.2;else if(e.pressure>0&&Math.abs(e.pressure-0.5)>0.01)force=Math.max(1,Math.min(6,e.pressure*3));
  GV.finger={x:p.x,y:p.y,force,id:e.pointerId};
};
const gvMove=e=>{
  if(!GV.unhinged||!GV.finger)return;
  if(e.pointerId===GV.finger.id){const p=gvPos(e);GV.finger.x=p.x;GV.finger.y=p.y;if(e.pointerType!=='mouse'&&e.pressure>0&&Math.abs(e.pressure-0.5)>0.01)GV.finger.force=Math.max(1,Math.min(6,e.pressure*3))}
};
const gvUp=e=>{if(GV.finger&&(e.pointerId==null||e.pointerId===GV.finger.id))GV.finger=null};
const gvPrevent=e=>{if(GV.unhinged){try{e.preventDefault()}catch(_){}}};
const gvBlockClick=e=>{if(GV.unhinged){e.stopPropagation();e.preventDefault()}};
const gvAttach=()=>{
  if(GV.listeners)return;GV.listeners=1;
  window.addEventListener('deviceorientation',gvOrient,true);
  window.addEventListener('devicemotion',gvMotion,true);
  ph.addEventListener('pointerdown',gvDown,true);
  window.addEventListener('pointermove',gvMove,true);
  window.addEventListener('pointerup',gvUp,true);
  window.addEventListener('pointercancel',gvUp,true);
  window.addEventListener('touchmove',gvPrevent,{capture:true,passive:false});
  ph.addEventListener('click',gvBlockClick,true);
  ph.addEventListener('contextmenu',gvBlockClick,true);
};
const gvDetach=()=>{
  if(!GV.listeners)return;GV.listeners=0;
  window.removeEventListener('deviceorientation',gvOrient,true);
  window.removeEventListener('devicemotion',gvMotion,true);
  ph.removeEventListener('pointerdown',gvDown,true);
  window.removeEventListener('pointermove',gvMove,true);
  window.removeEventListener('pointerup',gvUp,true);
  window.removeEventListener('pointercancel',gvUp,true);
  window.removeEventListener('touchmove',gvPrevent,{capture:true,passive:false});
  ph.removeEventListener('click',gvBlockClick,true);
  ph.removeEventListener('contextmenu',gvBlockClick,true);
};
window.__gvAsk=()=>{
  try{
    const req=[];
    if(typeof DeviceOrientationEvent!=='undefined'&&typeof DeviceOrientationEvent.requestPermission==='function')req.push(DeviceOrientationEvent.requestPermission().catch(()=>'denied'));
    if(typeof DeviceMotionEvent!=='undefined'&&typeof DeviceMotionEvent.requestPermission==='function')req.push(DeviceMotionEvent.requestPermission().catch(()=>'denied'));
    if(req.length)Promise.all(req).then(()=>{try{window.__gvRefresh&&window.__gvRefresh()}catch(e){}}).catch(()=>{});
  }catch(e){}
};
window.__gvRefresh=()=>{
  try{
    const en=gvEnabled();
    if(en){gvAttach();GV.fg=gvFg()}
    else{if(GV.unhinged)gvRehinge(true);gvDetach();try{ph.classList.remove('gv-on')}catch(e){}GV.finger=null}
  }catch(e){}
};
const gvPill=document.createElement('div');gvPill.id='gvPill';gvPill.innerHTML='<b>GRAVITATION</b> · встряхните устройство, чтобы вернуть значки';ph.append(gvPill);
try{new MutationObserver(()=>{if(!lock.classList.contains('off')&&GV.unhinged)gvRehinge(true)}).observe(lock,{attributes:true,attributeFilter:['class']})}catch(e){}

/* ---------- Gravitation: подсказка в карточке твика ---------- */
const tvG=tview;tview=(k,box,full)=>{
  tvG(k,box,full);
  if(k!=='gravitation'||!box)return;
  try{
    const h=document.createElement('div');h.className='gv-head';h.innerHTML='GRAVITATION'.split('').map((c,i)=>'<span style="--i:'+i+'">'+c+'</span>').join('');
    box.insertBefore(h,box.firstChild);
    const p=box.querySelector('p.td');
    if(p){const w=document.createElement('div');w.className='gv-notes';w.innerHTML='<p class="gv-warn"><b>Finger Gravity will disable page scrolling while icons are unhinged.</b><small>Finger Gravity отключит прокрутку страниц, пока значки отцеплены.</small></p><p class="gv-hint"><b>SHAKE YOUR DEVICE TO UNHINGE YOUR ICONS!</b><small>Встряхните устройство, чтобы отцепить значки. На компьютере или без датчика используйте кнопку «Встряхнуть значки» в меню рабочего стола (долгое нажатие) или в настройках ниже.</small></p>';p.after(w)}
  }catch(e){}
};

/* ---------- обёртки: icons/apply/home/open_ и возврат на стол Android ---------- */
const dockSig=()=>(S.t&&S.t.moredock?1:0)+'|'+(window.__dockMax?window.__dockMax():4)+'|'+(Array.isArray(S.adock)?S.adock.join(','):'');
let lastDockSig='';
const icWrap=icons;icons=()=>{
  try{if(GV.unhinged)gvRehinge(true)}catch(e){}
  icWrap();try{syncDock()}catch(e){}
};
const apWrap=apply;apply=()=>{
  apWrap();try{syncDock()}catch(e){}
  try{window.__gvRefresh&&window.__gvRefresh()}catch(e){}
  try{const sg=dockSig();if(sg!==lastDockSig){lastDockSig=sg;if(window.__andMode){window.__andBuild&&window.__andBuild()}else{icons()}}}catch(e){}
};
const homeG=home;home=()=>{
  const was=app.classList.contains('on');homeG();
  if(GV.unhinged)gvRehinge();
  if(was)setTimeout(earlyDockWeb,0);
};
const openG=open_;open_=(id,name)=>{if(GV.unhinged)gvRehinge(true);openG(id,name)};
const orhG=window.__onReturnHome;
window.__onReturnHome=()=>{
  try{
    const l=window.__lnAnim?window.__lnAnim():{};
    if(S.t&&S.t.earlydock&&l.anim!==false&&dock&&dock.children.length){
      const sp=window.__lnSpd?window.__lnSpd():1,D=Math.max(120,360*sp);
      try{dock.querySelectorAll('.ic').forEach((b,i)=>{const ic=b.querySelector('i');if(ic&&ic.animate)ic.animate([{transform:'translateY(26px) scale(.6)',opacity:0},{transform:'translateY(-5px) scale(1.06)',opacity:1,offset:.5},{transform:'translateY(2px) scale(.98)',opacity:1,offset:.75},{transform:'none',opacity:1}],{duration:D,delay:i*24*sp,easing:'cubic-bezier(.2,.9,.25,1)',fill:'backwards'})})}catch(e){}
      const delay=Math.max(0,Math.min(240,+cf('earlydock','d')||0));
      if(delay>0){setTimeout(()=>{try{typeof orhG==='function'&&orhG()}catch(e){};setTimeout(()=>{try{window.__iconBounce&&window.__iconBounce()}catch(e){}},140)},delay);return}
    }
  }catch(e){}
  try{typeof orhG==='function'&&orhG()}catch(e){}
  setTimeout(()=>{try{window.__iconBounce&&window.__iconBounce()}catch(e){}},140);
};
window.addEventListener('resize',()=>{try{syncDock()}catch(e){}});
/* начальная синхронизация */
try{lastDockSig=dockSig();syncDock();icons();window.__gvRefresh&&window.__gvRefresh()}catch(e){}
})();
