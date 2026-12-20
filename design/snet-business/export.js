// Готовые файлы для сайта: out → public/images/cases/snet
const sharp=require('../../node_modules/sharp'),fs=require('fs'),D=__dirname+'/../../public/images/cases/snet/',O=__dirname+'/out/';
(async()=>{for(const f of fs.readdirSync(O)){if(/^icon-.*png$/.test(f))await sharp(O+f).resize(900).webp({quality:88}).toFile(D+f.replace('.png','-v5.webp'));else if(/^(monitor|open|close|access)(\.mp4|-poster\.jpg)$/.test(f))fs.copyFileSync(O+f,D+f.replace(/^(monitor|open|close|access)/,'$1-v2'))}
for(const s of ['main','imports','acc'])await sharp(O+s+'.png').webp({quality:90}).toFile(D+`screen-${s}-v2.webp`);
await sharp(O+'test-monitor-0.12.jpg').jpeg({quality:88,mozjpeg:true}).toFile(D+'snet-cover-v2.jpg')})()
