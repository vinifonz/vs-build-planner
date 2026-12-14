// Run: node quick-guide/test-engine.mjs  (tests the level-up pick rules in index.html)
import {readFileSync} from "node:fs";
const s=readFileSync(new URL("./index.html",import.meta.url),"utf8");
const recs=s.match(/const RECS=(\[[\s\S]*?\n\]);/)[1];
const eng=s.slice(s.indexOf("/*ENGINE*/"),s.indexOf("/*END ENGINE*/"));
const decide=new Function(`const RECS=${recs};\n${eng}\nreturn decide;`)();
const W=["Song of Mana","Whip","King Bible"];
const cases=[
 ["mistake 1: owned Hollow Heart lv3 vs King Bible", {screen:"levelup",options:[{name:"King Bible",level:3},{name:"Hollow Heart",level:3},{name:"Pentagram",isNew:true}],ownedWeapons:W,ownedPassives:["Hollow Heart"]},"King Bible"],
 ["mistake 2: Candelabrador lv5 vs new Clover/Attractorb", {screen:"levelup",options:[{name:"Candelabrador",level:5},{name:"Clover",isNew:true},{name:"Attractorb",isNew:true}],ownedWeapons:W,ownedPassives:["Hollow Heart","Candelabrador"]},"Candelabrador"],
 ["main weapon beats new stuff", {screen:"levelup",options:[{name:"Song of Mana",level:2},{name:"Bracer",isNew:true},{name:"Peachone",isNew:true},{name:"Knife",isNew:true}],ownedWeapons:["Song of Mana","Whip","King Bible"],ownedPassives:["Hollow Heart"]},"Song of Mana"],
 ["new partner passive beats owned weapon", {screen:"levelup",options:[{name:"Whip",level:4},{name:"Spellbinder",isNew:true}],ownedWeapons:W,ownedPassives:["Hollow Heart"]},"Spellbinder"],
 ["owned partner passive is NOT rule 2", {screen:"levelup",options:[{name:"Hollow Heart",level:2},{name:"Whip",level:3}],ownedWeapons:W,ownedPassives:["Hollow Heart"]},"Whip"],
 ["no 5th weapon with 4 owned", {screen:"levelup",options:[{name:"Knife",isNew:true},{name:"Empty Tome",isNew:true}],ownedWeapons:["Song of Mana","Whip","King Bible","Garlic"],ownedPassives:[]},"Empty Tome"],
 ["real 08:51 misread: Magic Wand owned+new, Pentagram goal wins", {screen:"levelup",options:[{name:"Magic Wand",level:0,isNew:true},{name:"Pentagram",level:0,isNew:true},{name:"Garlic",level:0,isNew:true}],ownedWeapons:["Whip","Magic Wand","King Bible"],ownedPassives:["Hollow Heart","Candelabrador"]},"Pentagram"],
 ["main weapon counted owned even if not read", {screen:"levelup",options:[{name:"Song of Mana",level:5},{name:"Garlic",isNew:true}],ownedWeapons:["Whip"],ownedPassives:[]},"Song of Mana"],
 ["goal does not override a 5th weapon cap", {screen:"levelup",options:[{name:"Pentagram",isNew:true},{name:"Spinach",isNew:true}],ownedWeapons:["Song of Mana","Whip","King Bible","Garlic"],ownedPassives:[]},"Spinach"],
];
let bad=0;for(const [n,rd,want] of cases){const d=decide(rd,"Poppea");const ok=d.pick===want;if(!ok)bad++;console.log((ok?"PASS":"FAIL")+"  "+n+" -> "+d.pick+" | "+d.rule+" | need: "+d.need.join("; "))}
process.exit(bad?1:0);
