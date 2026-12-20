import sys, subprocess, shutil, os, re, json
# usage: python3 run_and.py <name> '<js body>' <budget> [napps] [w] [h]
name = sys.argv[1]
body = sys.argv[2]
budget = sys.argv[3] if len(sys.argv) > 3 else '3000'
napps = int(sys.argv[4]) if len(sys.argv) > 4 else 60
W = int(sys.argv[5]) if len(sys.argv) > 5 else 412
H = int(sys.argv[6]) if len(sys.argv) > 6 else 915
base = '/data/data/com.termux/files/home/sandbox16/'
tmp = '/data/data/com.termux/files/usr/tmp/opencode/'
s = open(base + 'index.new.html').read()
names = ['Камера', 'Часы', 'Галерея', 'Карты', 'Погода', 'Заметки', 'Калькулятор', 'Настройки', 'Телефон', 'Сообщения', 'Браузер', 'Музыка', 'Почта', 'Календарь', 'Файлы', 'Контакты', 'Видео', 'Подкасты', 'Переводчик', 'Компас', 'Диктофон', 'Здоровье', 'Кошелёк', 'Игры', 'Магазин', 'Помощник', 'Банк', 'Доставка', 'Такси', 'Мессенджер']
apps = [{'n': (names[i % len(names)] + ('' if i < len(names) else ' ' + str(i // len(names) + 1))), 'p': 'com.example.app%d' % i} for i in range(napps)]
andjs = '<script>window.Android={apps:function(){return ' + json.dumps(json.dumps(apps, ensure_ascii=False)) + ';},icon:function(p){return "";},launch:function(p){console.log("LAUNCH "+p);},battery:function(){return 87;}};</script>'
head = '<script>Element.prototype.animate=function(){return{cancel(){},finish(){},play(){},pause(){},finished:Promise.resolve()}}</script><style id="tnoanim">*,*::before,*::after{transition:none!important;animation:none!important}</style>' + andjs + '</head>'
inj = '<script>window.addEventListener("error",e=>console.log("JSERR:"+e.message));window.__NOBOOT=1;S.seen={firstboot:1};save();lock.classList.add("off");' + body + '</script></body></html>'
open(base + 'ta_' + name + '.html', 'w').write(s.replace('</head>', head, 1).replace('</body></html>', inj))
prof = tmp + 'cra_' + name
shutil.rmtree(prof, ignore_errors=True)
raw = tmp + name + '_raw.png'
cmd = ['chromium-browser', '--headless=new', '--no-sandbox', '--hide-scrollbars', '--force-prefers-reduced-motion',
       '--user-data-dir=' + prof, '--window-size=%d,%d' % (W, H), '--force-device-scale-factor=1',
       '--enable-logging=stderr', '--v=0', '--virtual-time-budget=' + budget, '--screenshot=' + raw,
       'file://' + base + 'ta_' + name + '.html']
p = subprocess.run(cmd, capture_output=True, text=True)
for line in (p.stdout + p.stderr).splitlines():
    if 'CONSOLE' in line and ('JSERR' in line or not 'AudioContext' in line):
        m = re.search(r'"CONSOLE[^"]*" "(.*?)", source', line)
        print(m.group(1) if m else line)
if os.path.exists(raw):
    shutil.move(raw, tmp + name + '.png')
os.remove(base + 'ta_' + name + '.html')
shutil.rmtree(prof, ignore_errors=True)
