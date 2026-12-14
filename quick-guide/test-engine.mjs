// Run: node quick-guide/test-engine.mjs  (tests the level-up pick rules in index.html)
import {readFileSync} from "node:fs";
const s=readFileSync(new URL("./index.html",import.meta.url),"utf8");
const recs=s.match(/const RECS=(\[[\s\S]*?\n\]);/)[1];
const eng=s.slice(s.indexOf("/*ENGINE*/"),s.indexOf("/*END ENGINE*/"));
const {decide,inventory,partners}=new Function(`const RECS=${recs};\n${eng}\nreturn {decide,inventory,partners};`)();
const P=partners();
const W=["Song of Mana","Whip","King Bible"];
const J=o=>JSON.stringify(o);
// Real run history (Gallo Tower, Poppea), shaped like the log rows.
const hist=[
 {pick:"Song of Mana",verdict:"followed",read:J({options:[{name:"Song of Mana",level:2}]})},
 {pick:"Whip",verdict:"followed",read:J({options:[{name:"Whip",level:2}]})},
 {pick:"King Bible",verdict:"followed",read:J({options:[{name:"King Bible",level:2}]})},
 {pick:"Hollow Heart",verdict:"",read:J({options:[{name:"Hollow Heart",level:3}]})},
 {pick:"Candelabrador",verdict:"",read:J({options:[{name:"Candelabrador",level:5}]})},
 {pick:"Pentagram",verdict:"followed",read:J({options:[{name:"Pentagram",isNew:true}]})},
];
const inv=inventory(hist,P);
const cases=[
 ["real miss: owned Hollow Heart lv3 vs King Bible", {options:[{name:"King Bible",level:3},{name:"Hollow Heart",level:3},{name:"Pentagram",isNew:true}],ownedWeapons:W,ownedPassives:["Hollow Heart"]},{}, "King Bible"],
 ["real miss: Candelabrador lv5 vs new Clover/Attractorb", {options:[{name:"Candelabrador",level:5},{name:"Clover",isNew:true},{name:"Attractorb",isNew:true}],ownedWeapons:W,ownedPassives:["Hollow Heart","Candelabrador"]},{}, "Candelabrador"],
 ["main weapon beats new stuff", {options:[{name:"Song of Mana",level:2},{name:"Bracer",isNew:true},{name:"Peachone",isNew:true},{name:"Knife",isNew:true}],ownedWeapons:W,ownedPassives:["Hollow Heart"]},{}, "Song of Mana"],
 ["new partner passive beats owned weapon", {options:[{name:"Whip",level:4},{name:"Spellbinder",isNew:true}],ownedWeapons:W,ownedPassives:["Hollow Heart"]},{}, "Spellbinder"],
 ["owned partner passive is NOT the partner rule", {options:[{name:"Hollow Heart",level:2},{name:"Whip",level:3}],ownedWeapons:W,ownedPassives:["Hollow Heart"]},{}, "Whip"],
 ["no 5th weapon with 4 owned", {options:[{name:"Knife",isNew:true},{name:"Empty Tome",isNew:true}],ownedWeapons:["Song of Mana","Whip","King Bible","Garlic"],ownedPassives:[]},{}, "Empty Tome"],
 ["real 08:51: Magic Wand read as owned and new -> Pentagram goal", {options:[{name:"Magic Wand",isNew:true},{name:"Pentagram",isNew:true},{name:"Garlic",isNew:true}],ownedWeapons:["Whip","Magic Wand","King Bible"],ownedPassives:["Hollow Heart","Candelabrador"]},{}, "Pentagram"],
 ["goal does not override a 5th weapon cap", {options:[{name:"Pentagram",isNew:true},{name:"Spinach",isNew:true}],ownedWeapons:["Song of Mana","Whip","King Bible","Garlic"],ownedPassives:[]},{}, "Spinach"],
 ["real 09:10: owned Pentagram lv2 is the unlock goal", {options:[{name:"Pentagram",level:2},{name:"Duplicator",isNew:true},{name:"Clover",isNew:true}],ownedWeapons:["Magic Wand","Whip","King Bible","Pentagram"],ownedPassives:["Hollow Heart","Candelabrador"]},{inv}, "Pentagram"],
 ["goal done: Pentagram is just another weapon, partner-owned Whip first", {options:[{name:"Pentagram",level:3},{name:"Whip",level:5}],ownedWeapons:W.concat("Pentagram"),ownedPassives:["Hollow Heart"]},{inv,goalsDone:true}, "Whip"],
 ["goal past level 7 sorts last among owned weapons", {options:[{name:"Pentagram",level:8},{name:"King Bible",level:4}],ownedWeapons:W.concat("Pentagram"),ownedPassives:[]},{inv}, "King Bible"],
 ["owned weapons: evolution passive owned wins, then higher level", {options:[{name:"King Bible",level:6},{name:"Whip",level:3}],ownedWeapons:W,ownedPassives:["Hollow Heart"]},{}, "Whip"],
 ["real 09:42: only new Axe/Santa Water/Clover -> Clover fills a passive slot", {options:[{name:"Axe",isNew:true},{name:"Santa Water",isNew:true},{name:"Clover",isNew:true}],ownedWeapons:["Song of Mana","Whip","King Bible","Pentagram"],ownedPassives:["Hollow Heart","Candelabrador"]},{inv}, "Clover"],
 ["4 weapons and only new weapons -> Skip", {options:[{name:"Axe",isNew:true},{name:"Santa Water",isNew:true},{name:"Garlic",isNew:true}],ownedWeapons:["Song of Mana","Whip","King Bible","Pentagram"],ownedPassives:["Hollow Heart"]},{inv,goalsDone:true}, "Skip"],
 ["real 09:54: Crown only evolves the goal Pentagram -> Empty Tome", {options:[{name:"Clover",level:2},{name:"Crown",isNew:true},{name:"Empty Tome",isNew:true},{name:"Ebony Wings",isNew:true}],ownedWeapons:["Song of Mana","Whip","King Bible","Pentagram"],ownedPassives:["Hollow Heart","Candelabrador","Clover"]},{inv}, "Empty Tome"],
 ["goal done: Crown is a real partner again", {options:[{name:"Crown",isNew:true},{name:"Empty Tome",isNew:true}],ownedWeapons:["Song of Mana","Whip","King Bible","Pentagram"],ownedPassives:["Hollow Heart"]},{inv,goalsDone:true}, "Crown"],
 ["character found inside a note", {options:[{name:"Song of Mana",level:3},{name:"Whip",level:6}],ownedWeapons:W,ownedPassives:[]},{char:"Poppea, 12:00"}, "Song of Mana"],
];
let bad=0;
for(const [n,rd,ctx,want] of cases){const d=decide({screen:"levelup",...rd},ctx.char||"Poppea",ctx);const ok=d.pick===want;if(!ok)bad++;console.log((ok?"PASS":"FAIL")+"  "+n+" -> "+d.pick+" | "+d.rule)}
// Inventory checks
const chk=(n,c)=>{if(!c)bad++;console.log((c?"PASS":"FAIL")+"  "+n)};
chk("inventory has the real weapons", ["songofmana","whip","kingbible","pentagram"].every(x=>inv.w.includes(x)));
chk("inventory has the real passives", ["hollowheart","candelabrador"].every(x=>inv.p.includes(x)));
chk("inventory never invents Magic Wand", !inv.w.includes("magicwand"));
const d910=decide({screen:"levelup",options:[{name:"Duplicator",isNew:true}],ownedWeapons:["Magic Wand","Whip","King Bible","Pentagram"],ownedPassives:[]},"Poppea",{inv});
chk("unconfirmed Magic Wand icon dropped from weapon count", !d910.ow.includes("magicwand")&&d910.ow.length===4);
chk("'took something else' text is matched", inventory([{verdict:"other",other:"I took garlic instead",pick:"Whip",read:""}],P).w.includes("garlic"));
process.exit(bad?1:0);
