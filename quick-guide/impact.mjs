// Update map for the quick guide: what else to check when something is added.
//   node quick-guide/impact.mjs                      check everything (exit 1 = work left)
//   node quick-guide/impact.mjs character "Red Death"  checklist + where the name appears now
//   node quick-guide/impact.mjs arcana|item|goal|stage <name>
// Hard checks catch broken links between tables. The review ledger (reviewed.json) makes
// every owned character and Arcana carry a review against every goal: add a goal or buy a
// character and the check fails until each pair has been looked at.
import {readFileSync} from "node:fs";
const here=p=>new URL(p,import.meta.url);
const html=readFileSync(here("./index.html"),"utf8");
const ledger=JSON.parse(readFileSync(here("./reviewed.json"),"utf8"));

// Read `const NAME=<literal>` out of the page without running the page.
function grab(name){
  const i=html.indexOf(`const ${name}=`);if(i<0)throw new Error(`no const ${name} in index.html`);
  let j=i+`const ${name}=`.length,d=0,q="",k=j;
  for(;k<html.length;k++){const c=html[k],n=html[k+1];
    if(q){if(c==="\\"){k++;continue}if(c===q)q="";continue}
    if(c==='"'||c==="'"||c==="`"){q=c;continue}
    if(c==="/"&&n==="/"){k=html.indexOf("\n",k);continue}
    if("[{(".includes(c))d++;else if("]})".includes(c)){d--;if(!d){k++;break}}}
  const src=html.slice(j,k);
  return name==="PASS"?null:new Function(`return (${src})`)();
}
const norm=x=>String(x||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"");
const T=Object.fromEntries(["RECS","RANK","EXTRA_W","START","OBJ","OBJ_CHR","OWNED_CHR","PLAY","STG","CHR","ARC_ORDER","ARC_LIST","ARC_NUM","ARC_SYN","OWNED_ARC","TIER_S_EVO","TIER_P","NOEVO","COVER","LB_CAT","UNLOCKS"].map(n=>[n,grab(n)]));
const GOALS=Object.keys(T.OBJ);

// The update tree: for each kind of addition, every table to look at and the question to answer.
const TREE={
 character:[
  ["OWNED_CHR","add the name (only when bought)"],
  ["START","starting weapon; key = name lowercased without spaces"],
  ["OBJ_CHR","for EVERY goal: suggest it (with a reason, in order) or not"],
  ["PLAY","goal routes (Play this): should a route use this character?"],
  ["UNLOCKS","does this purchase finish or change an unlock step?"],
  ["ARC_SYN / suggestArcanas","does its starting weapon change the Arcana order (like Sarabande)?"],
  ["KNOW + research/playbook.md","character facts and the owned list"],
 ],
 arcana:[
  ["OWNED_ARC","add the name (only when unlocked)"],
  ["ARC_LIST + ARC_NUM","name on the board and its roman numeral"],
  ["ARC_ORDER + arcOrder()","for EVERY goal: where it ranks, or never (ledger 'never')"],
  ["ARC_SYN","items that pair with it"],
  ["UNLOCKS","does this finish an unlock step?"],
  ["KNOW + research/playbook.md","effect and the owned list"],
 ],
 item:[
  ["RECS","evolution recipe (weapon + passive = evolution)"],
  ["RANK / EXTRA_W","passive rank, or a weapon with no recipe"],
  ["TIER_S_EVO / TIER_P / NOEVO","tier, or better left unevolved"],
  ["COVER + LB_CAT","where it hits; Limit Break category"],
  ["OBJ want/boost/avoid/kit","does any goal want it or avoid it?"],
  ["START","does a character start with it?"],
 ],
 goal:[
  ["OBJ","label, want, boost, avoid, tip"],
  ["OBJ_CHR","characters for it (re-review every owned character: the check forces this)"],
  ["arcOrder()","Arcana order for it (re-review every owned Arcana: the check forces this)"],
  ["PLAY + UNLOCKS","routes that should start with this goal"],
  ["test-engine.mjs","at least one pick case for the goal"],
 ],
 stage:[
  ["STG + STAGES","name and its tip"],
  ["PLAY + UNLOCKS","routes and unlocks on it"],
  ["OBJ tips","stage-specific advice (floor items like the Metaglios exist on some stages only)"],
 ],
};

const known=new Set([...T.RECS.flat(),...T.RANK,...T.EXTRA_W,...T.TIER_S_EVO,...Object.values(T.TIER_P).flat(),...T.NOEVO,
  ...Object.values(T.START).flatMap(v=>v.split(" + ")),...Object.values(T.LB_CAT).flat()].map(norm));
const startOf=c=>{const t=norm(c);return Object.keys(T.START).filter(k=>t.includes(k)).sort((a,b)=>b.length-a.length)[0]};
const isChr=c=>T.CHR.some(x=>norm(c).includes(norm(x)))||T.OWNED_CHR.includes(c);

function check(){
  const bad=[],todo=[];
  for(const c of T.OWNED_CHR)if(!startOf(c))bad.push(`START has no starting weapon for owned "${c}"`);
  for(const [k,v] of Object.entries(T.START))for(const w of v.split(" + "))if(!known.has(norm(w)))bad.push(`START.${k}: "${w}" is not a known item`);
  for(const g of GOALS)if(!T.OBJ_CHR[g])bad.push(`goal "${g}" has no OBJ_CHR list`);
  for(const [g,l] of Object.entries(T.OBJ_CHR)){if(!T.OBJ[g])bad.push(`OBJ_CHR.${g}: no such goal`);
    for(const [c] of l){if(!isChr(c))bad.push(`OBJ_CHR.${g}: unknown character "${c}"`);else if(!T.OWNED_CHR.includes(c))bad.push(`OBJ_CHR.${g}: "${c}" is not owned, so it never shows`)}}
  for(const [g,o] of Object.entries(T.OBJ)){
    const items=[...(o.want||[]),...(o.boost||[]),...(o.avoid||[]),...(o.floor||[]),...Object.keys(o.ingr||{}),...Object.values(o.ingr||{}).flat(),...(o.kit||[]).map(x=>x[0])];
    for(const it of items)if(!known.has(norm(it)))bad.push(`OBJ.${g}: "${it}" is not a known item`);}
  for(const [id,[g,s,c]] of Object.entries(T.PLAY)){
    if(!T.OBJ[g])bad.push(`PLAY.${id}: no goal "${g}"`);
    if(s&&!T.STG.includes(s))bad.push(`PLAY.${id}: no stage "${s}"`);
    if(c&&!T.OWNED_CHR.includes(c))bad.push(`PLAY.${id}: "${c}" is not owned`);
    if(!T.UNLOCKS.some(u=>u[0]===id))bad.push(`PLAY.${id}: no UNLOCKS step with that id`);}
  for(const a of T.OWNED_ARC){
    if(!T.ARC_LIST.includes(a))bad.push(`owned Arcana "${a}" missing from ARC_LIST`);
    if(!T.ARC_NUM[a])bad.push(`owned Arcana "${a}" missing from ARC_NUM`);
    if(!T.ARC_ORDER.includes(a)&&!(ledger.arcanas[a]||{}).never)bad.push(`owned Arcana "${a}" is not in ARC_ORDER and not marked never in reviewed.json`);}
  // Review ledger: every owned thing reviewed against every goal.
  for(const [kind,owned] of [["characters",T.OWNED_CHR],["arcanas",T.OWNED_ARC]])for(const n of owned){
    const e=ledger[kind][n],miss=GOALS.filter(g=>!e||!(e.goals||[]).includes(g));
    if(miss.length)todo.push(`${kind==="characters"?"character":"arcana"} "${n}": not reviewed for goal(s) ${miss.join(", ")}`);}
  for(const kind of ["characters","arcanas"])for(const n of Object.keys(ledger[kind]))
    if(!(kind==="characters"?T.OWNED_CHR:T.OWNED_ARC).includes(n))bad.push(`reviewed.json ${kind}: "${n}" is not owned`);
  return {bad,todo};
}

function show(kind,name){
  const steps=TREE[kind];if(!steps){console.log(`kinds: ${Object.keys(TREE).join(", ")}`);process.exit(2)}
  console.log(`Adding ${kind} "${name}". Check each place:`);
  steps.forEach(([w,q],i)=>console.log(`  ${i+1}. ${w}: ${q}`));
  if(kind==="character"){
    console.log(`\nNow: owned=${T.OWNED_CHR.includes(name)}, START=${startOf(name)?T.START[startOf(name)]:"missing"}`);
    for(const g of GOALS){const l=T.OBJ_CHR[g]||[],i=l.findIndex(([c])=>c===name);console.log(`  goal ${g}: ${i<0?"not suggested":"suggested #"+(i+1)} (list: ${l.map(x=>x[0]).join(", ")||"empty"})`)}}
  if(kind==="arcana")console.log(`\nNow: owned=${T.OWNED_ARC.includes(name)}, ARC_ORDER #${T.ARC_ORDER.indexOf(name)+1||"none"}, numeral=${T.ARC_NUM[name]||"missing"}`);
  const key=norm(name).slice(0,8),hits=[];
  html.split("\n").forEach((l,i)=>{if(norm(l).includes(key))hits.push(`  index.html:${i+1}: ${l.trim().slice(0,150)}`)});
  console.log(`\nWhere "${name}" appears now (${hits.length} lines; read each, then decide):`);console.log(hits.join("\n")||"  nowhere");
  console.log(`\nWhen done: record the review in quick-guide/reviewed.json, then run node quick-guide/impact.mjs`);
}

const [kind,...rest]=process.argv.slice(2);
if(kind){show(kind,rest.join(" "));process.exit(0)}
const {bad,todo}=check();
for(const b of bad)console.log("BROKEN "+b);
for(const t of todo)console.log("REVIEW "+t);
if(todo.length)console.log(`\nFor each REVIEW line: node quick-guide/impact.mjs <character|arcana> "<name>"`);
if(!bad.length&&!todo.length)console.log(`OK: ${T.OWNED_CHR.length} characters and ${T.OWNED_ARC.length} Arcanas reviewed for ${GOALS.length} goals; tables consistent.`);
process.exit(bad.length||todo.length?1:0);
