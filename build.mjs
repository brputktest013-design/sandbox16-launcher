import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url)) + path.sep;
let html = fs.readFileSync(dir + 'index.html', 'utf8');
const cssFiles = ['plus1.css', 'plus2.css', 'plus3.css', 'plus4.css', 'plus5.css', 'plus6.css', 'plus7.css', 'plus9.css'];
const jsFiles = ['plus1.js', 'plus2.js', 'plus3.js', 'plus4.js', 'plus5.js', 'plus6.js', 'plus7.js', 'plus9.js'];
const css = cssFiles.map(f => fs.readFileSync(dir + f, 'utf8')).join('\n');
let js = jsFiles.map(f => fs.readFileSync(dir + f, 'utf8')).join('\n');
const dopAssets = fs.readFileSync(dir + 'dop_ui/dop_assets.json', 'utf8').trim();
if (!js.includes('__DOP_ASSETS__')) throw new Error('no dop assets placeholder');
js = js.replace('__DOP_ASSETS__', dopAssets);
const ttIcon = 'data:image/jpeg;base64,' + fs.readFileSync(dir + 'icons3/tt.jpg').toString('base64');
if (!js.includes('__TT_ICON__')) throw new Error('no tt icon placeholder');
js = js.split('__TT_ICON__').join(ttIcon);
const extraCss = `
.sil-scroll.nopad{padding:0;display:flex;flex-direction:column}
`;
const fontsCss = fs.readFileSync(dir + 'fonts_embed.css', 'utf8');
const wp18 = JSON.parse(fs.readFileSync(dir + 'wp18.json', 'utf8'));
html = html.replace('__WP18_DARK__', wp18.wp18_dark).replace('__WP18_LIGHT__', wp18.wp18_light).replace('__WP18_COLOR__', wp18.wp18_color);
if (!html.includes('</head>')) throw new Error('no head');
html = html.replace('</head>', '<style id="fonts-embed">\n' + fontsCss + '\n</style>\n<style id="ios16plus">\n' + css + extraCss + '\n</style>\n</head>');
const anchor = 'onresize=snow;icons();apply();tick();setInterval(tick,500);';
if (!html.includes(anchor)) throw new Error('no anchor');
html = html.replace(anchor, '/* ===== iOS 16+ launcher layer (start) ===== */\n' + js + '\n/* ===== iOS 16+ launcher layer (end) ===== */\n' + anchor);
fs.writeFileSync(dir + 'index.new.html', html);
const m = html.match(/<script>([\s\S]*)<\/script>/);
try { new Function(m[1]); console.log('JS syntax OK, bytes:', html.length); }
catch (e) { console.error('JS SYNTAX ERROR:', e.message); process.exit(1); }
