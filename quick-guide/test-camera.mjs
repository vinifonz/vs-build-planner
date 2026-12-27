// Run: node quick-guide/test-camera.mjs  (tests the in-page camera of index.html with fake lenses, in plain Node)
import {readFileSync} from "node:fs";
const s=readFileSync(new URL("./index.html",import.meta.url),"utf8");
const code=s.slice(s.indexOf("let camStream=null"),s.indexOf('$("file").addEventListener("change"'));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
// lens: {id,label,facing,modes,late}. late = ms before the browser reports what the lens can do.
function phone(lenses,{focusApi=true,slow=0,store={},deny=false}={}){
  const els={},log=[],live=new Set(),sizes=[],ev={},why=[],sent=[],doc={hidden:false,addEventListener:(k,f)=>ev[k]=f,createElement:()=>({getContext:()=>({drawImage(){}}),toBlob(f){sent.push([this.width,this.height]);f({})}})};let clicked=0;
  const $=id=>els[id]??={id,style:{},hidden:false,textContent:"",on:{},addEventListener(t,f){this.on[t]=f},click(){clicked++},play:()=>Promise.resolve(),
    videoWidth:1920,videoHeight:1080,getBoundingClientRect:()=>({left:0,top:0,width:400,height:800})};
  const md={getSupportedConstraints:()=>focusApi?{focusMode:true}:{},enumerateDevices:async()=>lenses.map(l=>({kind:"videoinput",deviceId:l.id,label:l.label})),
    getUserMedia:async({video:v})=>{sizes.push(v.width?.ideal);if(deny)throw Object.assign(new Error("x"),{name:"NotReadableError"});if(slow)await wait(slow);const l=v.deviceId?lenses.find(x=>x.id===v.deviceId.exact):lenses.find(x=>x.facing==="environment")||lenses[0],t0=Date.now();
      const t={label:l.label,stop(){live.delete(t)},getSettings:()=>({deviceId:l.id,facingMode:l.facing}),
        getCapabilities:()=>l.modes&&Date.now()-t0>=(l.late||0)?{focusMode:l.modes}:{},applyConstraints:async c=>{log.push({lens:l.id,...c.advanced[0]})}};
      t.lens=l.id;live.add(t);return {getTracks:()=>[t],getVideoTracks:()=>[t]}}};
  const api=new Function("$","navigator","picking","setShot","readShot","document","window","lsGet","lsSet",code+"\nreturn {camOpen,camClose};")($,{mediaDevices:md},w=>why.push(w),()=>{},(i,ph,b)=>sent.push(b),doc,{addEventListener:(k,f)=>ev[k]=f},k=>store[k]??null,(k,v)=>{v==null?delete store[k]:store[k]=v});
  return {...api,$,log,store,sizes,ev,doc,why,sent,on:()=>[...live].map(t=>t.lens),clicked:()=>clicked};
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
// 2026-12-27: Vini's phone closed the page with the camera on ("memory issues"); no photo ever arrived.
const mk=q=>q.store.qg_cam?JSON.parse(q.store.qg_cam).stage:null;
p=phone([main]);await p.camOpen();
chk("camera on: leaves a mark for the next load",mk(p)==="viewfinder",p.store);
chk("normal day: full-size picture",p.sizes[0]===1920,p.sizes);
p.camClose();chk("cancel clears the mark and lets go of the video",mk(p)===null&&p.$("camV").srcObject===null,p.store);
await p.camOpen();p.doc.hidden=true;p.ev.visibilitychange();
chk("leaving the page turns the camera off",p.on().length===0&&mk(p)===null,p.on());
await p.camOpen();p.ev.pagehide();chk("a normal reload is not taken for a crash",mk(p)===null,p.store);
p=phone([main]);await p.camOpen();p.$("camSnap").on.click();
chk("photo leaves at reading size, marked small, camera off, mark cleared",p.sent[0]+""==="1800,1013"&&p.sent[1].small===true&&p.on().length===0&&mk(p)===null,p.sent);
p=phone([main],{store:{qg_camlow:String(Date.now()-1000)}});await p.camOpen();
chk("after a crash: smaller picture",p.sizes[0]===1280,p.sizes);
p=phone([main],{store:{qg_camlow:String(Date.now()-9e7)}});await p.camOpen();
chk("a day later: full size again",p.sizes[0]===1920,p.sizes);
p=phone([main],{deny:true});await p.camOpen();
chk("in-page camera refused: records why before opening the camera app",/NotReadableError/.test(p.why[0]||"")&&p.clicked()===1&&mk(p)===null,p.why);
process.exit(bad?1:0);
