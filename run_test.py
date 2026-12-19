import sys, subprocess, shutil, os, re
from PIL import Image
name = sys.argv[1]
body = sys.argv[2]
budget = sys.argv[3] if len(sys.argv) > 3 else '6000'
base = '/data/data/com.termux/files/home/sandbox16/'
tmp = '/data/data/com.termux/files/usr/tmp/opencode/'
s = open(base + 'index.new.html').read()
head = '<script>Element.prototype.animate=function(){return{cancel(){},finish(){},play(){},pause(){},finished:Promise.resolve()}}</script><style id="tnoanim">*,*::before,*::after{transition:none!important;animation:none!important}.jbd-li{opacity:.9!important;transform:none!important}.jbd-li.done{opacity:.5!important}</style></head>'
inj = '<script>window.addEventListener("error",e=>console.log("JSERR:"+e.message));lock.classList.add("off");' + body + '</script></body></html>'
open(base + 't_' + name + '.html', 'w').write(s.replace('</head>', head, 1).replace('</body></html>', inj))
prof = tmp + 'cr_' + name
shutil.rmtree(prof, ignore_errors=True)
raw = tmp + name + '_raw.png'
cmd = ['chromium-browser', '--headless=new', '--no-sandbox', '--hide-scrollbars', '--force-prefers-reduced-motion',
       '--user-data-dir=' + prof, '--window-size=500,1027', '--force-device-scale-factor=1',
       '--enable-logging=stderr', '--v=0', '--virtual-time-budget=' + budget, '--screenshot=' + raw,
       'file://' + base + 't_' + name + '.html']
p = subprocess.run(cmd, capture_output=True, text=True)
for line in (p.stdout + p.stderr).splitlines():
    if 'CONSOLE' in line and ('JSERR' in line or not 'AudioContext' in line):
        m = re.search(r'"CONSOLE[^"]*" "(.*?)", source', line)
        print(m.group(1) if m else line)
if os.path.exists(raw):
    im = Image.open(raw)
    l = (im.width - 440) // 2
    im = im.crop((l, 0, l + 440, im.height))
    if im.height != 940:
        im = im.resize((440, 940), Image.LANCZOS)
    im.save(tmp + name + '.png')
os.remove(base + 't_' + name + '.html')
shutil.rmtree(prof, ignore_errors=True)
