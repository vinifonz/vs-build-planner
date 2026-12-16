// Builds quick-guide/icons.css: item and Arcana icons from the upstream planner (icons.css + data.js),
// one class per item, named .ic-<name lowercased, letters and digits only>. Personal use only (upstream has no license).
//   node quick-guide/make-icons.mjs
import {readFileSync,writeFileSync} from "node:fs";
const root=new URL("../",import.meta.url);
const css=readFileSync(new URL("icons.css",root),"utf8");
const window={};new Function("window",readFileSync(new URL("data.js",root),"utf8"))(window);
const norm=x=>{const n=String(x||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"");return n==="tirajisu"?"tiragisu":n};
const uri={};for(const m of css.matchAll(/\.icon-([A-Za-z0-9_-]+)\s*\{\s*background-image:\s*url\("([^"]+)"\)/g))uri[m[1]]=m[2];
const out=[],seen=new Set();
for(const k of ["weapons","evolutions","counterparts","passives","arcanas"])for(const it of window.vs[k]){
  const n=norm(it.name);if(seen.has(n)||!uri[it.id])continue;seen.add(n);out.push(`.ic-${n}{background-image:url("${uri[it.id]}")}`);}
// The page shows letters in each slot; with an icon loaded, hide them.
out.push([...seen].map(n=>`.ic-${n} .ab`).join(",")+"{display:none}");
writeFileSync(new URL("quick-guide/icons.css",root),out.join("\n")+"\n");
console.log(`${out.length} icons, ${Math.round(out.join("").length/1024)} KB`);
