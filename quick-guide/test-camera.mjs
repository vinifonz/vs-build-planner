// Run: node quick-guide/test-camera.mjs  (tests the in-page camera of index.html with fake lenses, in plain Node)
import {readFileSync} from "node:fs";
const s=readFileSync(new URL("./index.html",import.meta.url),"utf8");
const code=s.slice(s.indexOf("let camStream=null"),s.indexOf('$("file").addEventListener("change"'));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
// lens: {id,label,facing,modes,late}. late = ms before the browser reports what the lens can do.
function phone(lenses,{focusApi=true,slow=0}={}){
  const els={},log=[],live=new Set();let clicked=0;
  const $=id=>els[id]??={id,style:{},hidden:false,textContent:"",on:{},addEventListener(t,f){this.on[t]=f},click(){clicked++},play:()=>Promise.resolve(),
    videoWidth:1920,videoHeight:1080,getBoundingClientRect:()=>({left:0,top:0,width:400,height:800})};
  const md={getSupportedConstraints:()=>focusApi?{focusMode:true}:{},enumerateDevices:async()=>lenses.map(l=>({kind:"videoinput",deviceId:l.id,label:l.label})),
    getUserMedia:async({video:v})=>{if(slow)await wait(slow);const l=v.deviceId?lenses.find(x=>x.id===v.deviceId.exact):lenses.find(x=>x.facing==="environment")||lenses[0],t0=Date.now();
      const t={label:l.label,stop(){live.delete(t)},getSettings:()=>({deviceId:l.id,facingMode:l.facing}),
        getCapabilities:()=>l.modes&&Date.now()-t0>=(l.late||0)?{focusMode:l.modes}:{},applyConstraints:async c=>{log.push({lens:l.id,...c.advanced[0]})}};
      t.lens=l.id;live.add(t);return {getTracks:()=>[t],getVideoTracks:()=>[t]}}};
  const api=new Function("$","navigator","picking","setShot","readShot","document",code+"\nreturn {camOpen,camClose};")($,{mediaDevices:md},()=>{},()=>{},()=>{},{});
  return {...api,$,log,on:()=>[...live].map(t=>t.lens),clicked:()=>clicked};
}
let bad=0;const chk=(n,ok,x)=>{if(!ok)bad++;console.log(ok?"ok  ":"FAIL",n,ok?"":JSON.stringify(x))};
const main={id:"main",label:"camera2 0, facing back",facing:"environment",modes:["manual","single-shot","continuous"]},wide={id:"wide",label:"camera2 2, facing back",facing:"environment"},front={id:"front",label:"camera2 1, facing front",facing:"user"};
let p=phone([{...main,late:300},front]);await p.camOpen();
chk("turns continuous focus on, even when reported late",p.log.at(-1)?.focusMode==="continuous"&&p.on()+""==="main",p.log);
await p.$("camV").on.click({clientX:200,clientY:400});let l=p.log.at(-1);
chk("tap in the middle focuses the middle",l.focusMode==="single-shot"&&l.pointsOfInterest[0].x===.5&&l.pointsOfInterest[0].y===.5,l);
await p.$("camV").on.click({clientX:400,clientY:10});l=p.log.at(-1);
chk("tap on the black bar stays inside the picture",l.pointsOfInterest[0].x===1&&l.pointsOfInterest[0].y===0,l);
await wait(4100);chk("goes back to continuous focus after a tap",p.log.at(-1).focusMode==="continuous",p.log.at(-1));
p.camClose();chk("cancel turns the camera off",p.on().length===0,p.on());
p=phone([wide,front,main]);await p.camOpen();
chk("wide lens that cannot focus: moves to the main back lens",p.on()+""==="main"&&p.log.at(-1)?.lens==="main",p.on());
p=phone([wide,front]);await p.camOpen();
chk("no lens can focus: keeps the back lens and says so",p.on()+""==="wide"&&/cannot focus/.test(p.$("camHint").textContent),p.on());
p=phone([wide,front,{...wide,id:"macro"}]);await p.camOpen();
chk("no back lens can focus: returns to the first one",p.on()+""==="wide",p.on());
p=phone([wide],{focusApi:false});await p.camOpen();
chk("no focus control in the browser: no warning, no lens change",p.on()+""==="wide"&&p.$("camHint").textContent==="",p.$("camHint").textContent);
p=phone([wide,main],{slow:50});let o=p.camOpen();await wait(1080);p.camClose();await o;await wait(100);
chk("cancel during the lens search leaves no camera on",p.on().length===0&&p.$("camBox").style.display==="none"&&!p.clicked(),p.on());
p=phone([main],{slow:50});o=p.camOpen();p.camClose();await o;await wait(100);
chk("cancel while the camera is opening leaves it off",p.on().length===0&&!p.clicked(),p.on());
p=phone([main,front]);await p.camOpen();await p.$("camFlip").on.click();
chk("Flip changes lens with one camera on",p.on()+""==="front",p.on());
process.exit(bad?1:0);
