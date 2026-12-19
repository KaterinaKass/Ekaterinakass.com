// Headless Chrome через DevTools protocol, без зависимостей
const {spawn}=require('child_process'),os=require('os'),path=require('path'),fs=require('fs');
exports.open=async(port,w,h,dpr=1)=>{const dir=fs.mkdtempSync(path.join(os.tmpdir(),'snet-'));
 const ch=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port='+port,'--user-data-dir='+dir,'--no-first-run','--hide-scrollbars','--use-angle=metal','--allow-file-access-from-files','about:blank'],{stdio:'ignore'});
 let t;for(let i=0;i<80&&!t;i++){try{t=(await(await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x=>x.type==='page')}catch{}if(!t)await new Promise(r=>setTimeout(r,150))}
 const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0,onload;const p={};
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id)p[m.id](m);else if(m.method==='Page.loadEventFired')onload?.();else if(/exceptionThrown/.test(m.method)||m.method==='Log.entryAdded')console.log(JSON.stringify(m.params).slice(0,600))};
 const s=(method,params={})=>new Promise(r=>{p[++id]=r;ws.send(JSON.stringify({id,method,params}))});
 await s('Page.enable');await s('Runtime.enable');await s('Log.enable');await s('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:dpr,mobile:false});
 return{s,goto:async u=>{const l=new Promise(r=>onload=r);await s('Page.navigate',{url:u});await l},ev:async x=>{const r=await s('Runtime.evaluate',{expression:x,awaitPromise:true,returnByValue:true});if(r.result.exceptionDetails)throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0,600));return r.result.result.value},
 shot:async f=>fs.writeFileSync(f,Buffer.from((await s('Page.captureScreenshot',{format:'png'})).result.data,'base64')),close:()=>{ws.close();ch.kill()}}};
