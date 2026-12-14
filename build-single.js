// 打包成單檔（three.min.js 內嵌）→ finger-basketball.html，離線／GitHub Pages 直接開
// 用法：node build-single.js
const fs = require('fs');
const path = require('path');
const dir = __dirname;
const rd = f => fs.readFileSync(path.join(dir, f), 'utf8');

let html = rd('index.html');
const three = rd('three.min.js');
if (/<\/script/i.test(three)) throw new Error('three.min.js 含 </script，要轉義');

html = html.replace('<script src="three.min.js"></script>', '<script>\n' + three + '\n</script>');
if (/src="[^"]*\.js"/.test(html)) throw new Error('仍有外部 script 未內嵌');

fs.writeFileSync(path.join(dir, 'finger-basketball.html'), html);
console.log('OK ' + (html.length / 1048576).toFixed(2) + ' MB → finger-basketball.html');
