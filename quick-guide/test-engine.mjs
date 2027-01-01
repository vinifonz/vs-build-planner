// Run: node quick-guide/test-engine.mjs  (tests the level-up pick rules in index.html)
import {readFileSync} from "node:fs";
const s=readFileSync(new URL("./index.html",import.meta.url),"utf8");
const recs=s.match(/const RECS=(\[[\s\S]*?\n\]);/)[1];
const eng=s.slice(s.indexOf("/*ENGINE*/"),s.indexOf("/*END ENGINE*/"));
const {decide,inventory,partners,inferTaken,decideArcana,decideLimit,runArcanas,suggestArcanas}=new Function(`const RECS=${recs};\n${eng}\nreturn {decide,inventory,partners,inferTaken,decideArcana:typeof decideArcana==='function'?decideArcana:()=>({}),decideLimit:typeof decideLimit==='function'?decideLimit:()=>({pick:'',rule:''}),runArcanas:typeof runArcanas==='function'?runArcanas:()=>[],suggestArcanas:typeof suggestArcanas==='function'?suggestArcanas:()=>[]};`)();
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
 // Red Death starts with Death Spiral; a second Axe cannot evolve into another (wiki Death_Spiral, Tips, read 2026-12-16).
 ["Red Death: new Axe gets no Death Spiral credit", {options:[{name:"Axe",isNew:true},{name:"Garlic",isNew:true}],ownedWeapons:["Death Spiral"],ownedPassives:[]},{char:"Red Death"}, "Garlic"],
 // Real miss 2026-12-17 00:50 Gallo Tower (Red Death, r31): panel showed Death Spiral + 2 weapons, reader said 1 weapon / 2 passives.
 ["real Gallo 12-17: misread count, Axe beside Death Spiral is not a new weapon", {options:[{name:"Wings",isNew:true,kind:"passive"},{name:"Candelabrador",isNew:true,kind:"passive"},{name:"Axe",isNew:true,kind:"weapon"}],ownedWeapons:[],ownedPassives:[],weaponCount:1,passiveCount:2},{char:"Red Death",objective:"r31",arcanas:["Wicked Season"]}, "Candelabrador"],
 ["real Gallo 12-17: correct read, 3 weapons", {options:[{name:"Wings",isNew:true,kind:"passive"},{name:"Candelabrador",isNew:true,kind:"passive"},{name:"Axe",isNew:true,kind:"weapon"}],ownedWeapons:["Death Spiral","Santa Water"],ownedPassives:[],weaponCount:3,passiveCount:0},{char:"Red Death",objective:"r31",arcanas:["Wicked Season"]}, "Candelabrador"],
 ["Red Death: a taken Axe still fills a weapon slot", {options:[{name:"Knife",isNew:true},{name:"Garlic",isNew:true}],ownedWeapons:["Death Spiral","Axe","Whip","Cross"],ownedPassives:[]},{char:"Red Death",goalsDone:true}, "Skip"],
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

// --- Three-reviewer pass (Fable, Astra, Neon), 2026-12-14 ---
const N=(n,k)=>({name:n,isNew:true,...(k?{kind:k}:{})}),L=(n,l)=>({name:n,level:l});
const W4=["Song of Mana","King Bible","Pentagram","Whip"];
const inv1={w:["songofmana"],p:[],lv:{}};
const rc=[
 ["skipped screenshots keep read weapons (partner for Whip)", {options:[N("Hollow Heart"),N("Knife"),N("Axe")],ownedWeapons:W4,ownedPassives:[]},{inv:inv1}, "Hollow Heart"],
 ["skipped screenshots: 4 read weapons, no 5th", {options:[N("Axe"),N("Santa Water"),N("Clover")],ownedWeapons:["Song of Mana","Whip","King Bible","Garlic"],ownedPassives:[]},{inv:inv1}, "Clover"],
 ["evolved weapons count as weapons", {options:[N("Axe"),N("Knife"),N("Garlic")],ownedWeapons:["Song of Mana","Bloody Tear","Unholy Vespers","Pentagram"],ownedPassives:["Hollow Heart","Spellbinder"]},{inv:inv1}, "Skip"],
 ["evolved main weapon does not take two slots", {options:[N("Pentagram"),N("Axe"),N("Garlic")],ownedWeapons:["Bloody Tear","King Bible","Santa Water"],ownedPassives:["Hollow Heart"]},{char:"Antonio"}, "Pentagram"],
 ["weapons outside the recipe list still count", {options:[N("Axe"),N("Santa Water"),N("Clover")],ownedWeapons:["Song of Mana","Whip","King Bible","Peachone"],ownedPassives:[]},{inv:{w:["songofmana","whip","kingbible","peachone"],p:[],lv:{}}}, "Clover"],
 ["only unknown new weapons with 2 weapons: still a pick", {options:[N("Peachone"),N("Ebony Wings"),N("Laurel")],ownedWeapons:["Song of Mana","Whip"],ownedPassives:["Hollow Heart"]},{}, "Peachone"],
 ["keep the last free slots for missing partners", {options:[N("Axe"),N("Santa Water"),N("Wings")],ownedWeapons:W4,ownedPassives:["Hollow Heart","Candelabrador","Clover","Bracer","Empty Tome"]},{goalsDone:true}, "Skip"],
 ["owned Attractorb loses to new Empty Tome", {options:[L("Attractorb",2),N("Empty Tome"),N("Clover")],ownedWeapons:["Song of Mana","Whip","King Bible"],ownedPassives:["Hollow Heart","Attractorb"]},{}, "Empty Tome"],
 ["Torrona's Box is a top passive", {options:[N("Torrona's Box"),N("Bracer")],ownedWeapons:W4,ownedPassives:["Hollow Heart"]},{goalsDone:true}, "Torrona's Box"],
 ["real 11:57 with reader misreads: Clover over Bracer", {options:[L("Bracer",2),L("Clover",2),N("Crown")],ownedWeapons:["Song of Mana","Empty Tome","Pentagram","Whip"],ownedPassives:["Hollow Heart","Candelabrador","Clover","Tome","Bracer"]},{inv:{w:["songofmana","whip","kingbible","pentagram"],p:["hollowheart","candelabrador","clover","emptytome","bracer"],lv:{}}}, "Clover"],
 ["11:57 order swapped gives the same pick", {options:[L("Clover",2),L("Bracer",2),N("Crown")],ownedWeapons:W4,ownedPassives:["Hollow Heart","Candelabrador","Clover","Empty Tome","Bracer"]},{}, "Clover"],
 ["passive misread 'Tome' does not fill a slot", {options:[N("Axe"),N("Garlic"),N("Wings")],ownedWeapons:W4,ownedPassives:["Hollow Heart","Candelabrador","Clover","Tome","Bracer"]},{goalsDone:true,inv:{w:[],p:["emptytome"],lv:{}}}, "Skip"],
 ["new goal beats an owned passive level (3 weapons)", {options:[L("Hollow Heart",2),N("Pentagram"),N("Garlic")],ownedWeapons:["Song of Mana","Whip","King Bible"],ownedPassives:["Hollow Heart"]},{}, "Pentagram"],
 ["partner of a level-7+ weapon beats the main weapon", {options:[L("Song of Mana",4),N("Spellbinder")],ownedWeapons:W4,ownedPassives:["Hollow Heart"]},{inv:{w:["songofmana","whip","kingbible","pentagram"],p:["hollowheart"],lv:{kingbible:8}}}, "Spellbinder"],
 ["Gatti Amari is not auto-evolved (Stone Mask skipped)", {options:[L("Whip",7),N("Stone Mask"),N("Empty Tome")],ownedWeapons:["Gatti Amari","Whip"],ownedPassives:["Hollow Heart"]},{char:"Giovanna"}, "Whip"],
 ["missing New! flag at level 0 counts as new", {options:[{name:"Knife",level:0,isNew:false},N("Empty Tome")],ownedWeapons:W4,ownedPassives:["Hollow Heart"]},{goalsDone:true}, "Empty Tome"],
 ["string 'false' is not New!", {options:[{name:"Hollow Heart",level:3,isNew:"false"},{name:"King Bible",level:8,isNew:false},N("Pentagram")],ownedWeapons:["Song of Mana","Whip","King Bible"],ownedPassives:["Hollow Heart"]},{}, "King Bible"],
 ["no skips left: reroll", {options:[N("Axe"),N("Santa Water"),N("Garlic")],ownedWeapons:W4,ownedPassives:["Hollow Heart"],controls:{reroll:1,skip:0,banish:0}},{goalsDone:true}, "Reroll"],
 ["no skips or rerolls: still a card", {options:[N("Axe"),N("Santa Water"),N("Garlic")],ownedWeapons:W4,ownedPassives:["Hollow Heart"],controls:{reroll:0,skip:0,banish:0}},{goalsDone:true}, "Axe"],
 ["full passives: new weapon whose partner is owned", {options:[N("Axe"),N("Santa Water"),N("Knife")],ownedWeapons:["Song of Mana"],ownedPassives:["Empty Tome","Duplicator","Spinach","Attractorb","Clover","Hollow Heart"]},{goalsDone:true}, "Santa Water"],
 ["stale history: a New! card is not owned (Magic Wand)", {options:[N("Magic Wand"),N("Pentagram"),N("Garlic")],ownedWeapons:["Song of Mana","Whip","King Bible"],ownedPassives:["Hollow Heart"]},{inv:{w:["songofmana","whip","kingbible","magicwand"],p:["hollowheart"],lv:{}}}, "Pentagram"],
 ["evolution ready now beats a partner for a level-7 weapon", {options:[L("Whip",8),N("Spellbinder"),L("Clover",2)],ownedWeapons:["Whip","King Bible"],ownedPassives:["Hollow Heart","Clover"]},{char:"Antonio",inv:{w:["whip","kingbible"],p:["hollowheart","clover"],lv:{whip:7,kingbible:7}}}, "Whip"],
 ["real 20:12: skip unread (used up), full passives, Axe evolves with owned Candelabrador", {options:[N("Garlic","weapon"),N("Axe","weapon"),N("Knife","weapon")],ownedWeapons:["Song of Mana","Whip","King Bible","Pentagram"],ownedPassives:["Hollow Heart","Candelabrador","Clover","Empty Tome","Bracer","Spinach"],controls:{reroll:1,skip:null,banish:4}},{}, "Axe"],
 ["skip unread but reroll read: Reroll, never Skip", {options:[N("Garlic"),N("Runetracer")],ownedWeapons:W4,ownedPassives:["Hollow Heart","Candelabrador","Clover","Empty Tome","Bracer","Spinach"],controls:{reroll:1,skip:null,banish:4}},{goalsDone:true}, "Reroll"],
 ["real 16:47: full passives, Axe evolves with owned Candelabrador (old engine said Skip)", {options:[N("Axe","weapon"),N("Knife","weapon"),N("Lifesign Scan","weapon")],ownedWeapons:["Song of Mana","King Bible","Pentagram","Whip"],ownedPassives:["Hollow Heart","Candelabrador","Clover","Empty Tome","Bracer","Spinach"]},{}, "Axe"],
 ["real 18:08: full passives, Knife evolves with owned Bracer (old engine said Skip)", {options:[N("Lightning Ring","weapon"),N("Sharp Tongue","weapon"),N("Knife","weapon")],ownedWeapons:["Song of Mana","King Bible","Pentagram","Whip"],ownedPassives:["Hollow Heart","Candelabrador","Clover","Empty Tome","Bracer","Spinach"]},{}, "Knife"],
 ["real Christine Gallo 10:36: game marks Cross evo, Clover owned, 5 weapons + 1 free passive slot -> Cross (old engine spent both skips)", {options:[{name:"Spinach",isNew:true,kind:"passive"},{name:"Cross",isNew:true,kind:"weapon",evo:true},N("Whip","weapon"),N("Knife","weapon")],ownedWeapons:["Pentagram","King Bible","Magic Wand","Santa Water","Runetracer"],ownedPassives:["Empty Tome","Crown","Attractorb","Clover","Candelabrador"],weaponCount:5,passiveCount:5,controls:{reroll:null,skip:2,banish:6}},{char:"Christine",goalsDone:true}, "Cross"],
 ["same screen without the game's evo label: still Skip (keep the 4-weapon default)", {options:[{name:"Spinach",isNew:true,kind:"passive"},N("Whip","weapon"),N("Knife","weapon")],ownedWeapons:["Pentagram","King Bible","Magic Wand","Santa Water","Runetracer"],ownedPassives:["Empty Tome","Crown","Attractorb","Clover","Candelabrador"],weaponCount:5,passiveCount:5,controls:{reroll:null,skip:2,banish:6}},{char:"Christine",goalsDone:true}, "Skip"],
 ["real Christine 00:00: Pentagram is her main weapon; a 2nd weapon is right", {options:[N("Garlic","weapon"),N("Laurel","passive"),N("Axe","weapon"),N("Cross","weapon")],ownedWeapons:["Pentagram"],ownedPassives:[],controls:{reroll:null,skip:2,banish:4}},{char:"Christine",goalsDone:true}, "Axe"],
 ["1 weapon: a new weapon beats a passive level", {options:[L("Clover",2),N("King Bible"),N("Whip")],ownedWeapons:["Song of Mana"],ownedPassives:["Clover"]},{goalsDone:true}, "Whip"],
];
for(const [n,rd,ctx,want] of rc){const d=decide({screen:"levelup",...rd},ctx.char||"Poppea",ctx);const ok=d.pick===want;if(!ok)bad++;console.log((ok?"PASS":"FAIL")+"  "+n+" -> "+d.pick+" | "+d.rule)}
chk("Christine counts Pentagram as owned, not Song of Mana", (()=>{const d=decide({screen:"levelup",options:[N("Axe")],ownedWeapons:["Song of Mana"],ownedPassives:[]},"Christine",{goalsDone:true});return d.ow.includes("pentagram")})());
chk("real Christine 00:26: Garlic read in the passive row still counts, Axe is kept", (()=>{const h=[{pick:"Axe",verdict:"",read:J({options:[{name:"Axe",isNew:true}],ownedWeapons:["Pentagram"]})},{pick:"Garlic",verdict:"followed",read:J({options:[{name:"Garlic",isNew:true,kind:"weapon"}],ownedWeapons:["Pentagram","Axe"]})}];
  const d=decide({screen:"levelup",options:[N("King Bible","weapon"),{name:"Pentagram",level:2,isNew:false,kind:"weapon"},N("Knife","weapon")],ownedWeapons:["Pentagram","Axe"],ownedPassives:["Garlic"]},"Christine",{inv:inventory(h,P),goalsDone:true});
  return d.pick==="Pentagram"&&["pentagram","axe","garlic"].every(x=>d.ow.includes(x))&&d.ow.length===3&&!d.op.includes("garlic")})());
chk("malformed options do not crash", (()=>{try{return decide({options:{}},"Poppea",{}).pick===""&&decide({options:[null]},"Poppea",{}).pick===""}catch(e){return false}})());
chk("'took X instead of Y' records X", (()=>{const i=inventory([{verdict:"other",other:"I took Whip instead of King Bible",pick:"King Bible",read:""}],P);return i.w.includes("whip")&&!i.w.includes("kingbible")})());
chk("fenced JSON in a stored read still feeds inventory", inventory([{verdict:"",pick:"",read:"```json\n"+J({options:[{name:"Whip",level:3}]})+"\n```"}],P).w.includes("whip"));
chk("evolved weapon replaces its base in inventory", (()=>{const i=inventory([{verdict:"",read:J({options:[{name:"Whip",level:5}]})},{verdict:"followed",pick:"Bloody Tear",read:J({options:[{name:"Bloody Tear",level:2}]})}],P);return i.w.includes("bloodytear")&&!i.w.includes("whip")})());
chk("same card at the same level is NOT marked taken", !inferTaken({pick:"Whip",verdict:"",read:J({options:[{name:"Whip",level:3},{name:"Garlic",isNew:true}]})},{options:[{name:"Whip",level:3},{name:"Garlic",level:2}]}));
chk("card level went up: marked taken", inferTaken({pick:"Whip",verdict:"",read:J({options:[{name:"Whip",level:3}]})},{options:[{name:"Whip",level:4}]}));
// Real Poppea 08:51 -> 09:10: "Magic Wand" was already a misread icon in the row before the pick, so it proves nothing.
chk("a misread icon row never marks a pick taken", !inferTaken({pick:"Magic Wand",verdict:"",read:J({options:[{name:"Magic Wand",isNew:true},{name:"Pentagram",isNew:true},{name:"Garlic",isNew:true}],ownedWeapons:["Whip","Magic Wand","King Bible"]})},{options:[{name:"Pentagram",level:2},{name:"Duplicator",isNew:true}],ownedWeapons:["Magic Wand","Whip","King Bible","Pentagram"]}));
// Real Christine 00:00 -> 00:19: Axe was New!, then appears in the weapon row.
chk("a New! pick that appears in the icon row is marked taken", inferTaken({pick:"Axe",verdict:"",read:J({options:[{name:"Garlic",isNew:true},{name:"Axe",isNew:true}],ownedWeapons:["Pentagram"]})},{options:[{name:"Peachone",isNew:true}],ownedWeapons:["Pentagram","Axe"]}));
chk("a pick still offered as New! is not marked taken", !inferTaken({pick:"Axe",verdict:"",read:J({options:[{name:"Axe",isNew:true}],ownedWeapons:["Pentagram"]})},{options:[{name:"Axe",isNew:true}],ownedWeapons:["Pentagram","Axe"]}));
// Replay of the real Gallo Tower / Poppea run: inventory comes only from earlier rows, as in the page.
const R=(opts,W,Pp,want,took)=>({opts,W,Pp,want:[].concat(want),took:took||[].concat(want)[0]});
const replay=[
 R([L("Song of Mana",2),N("Bracer"),N("Peachone"),N("Knife")],["Song of Mana"],[],"Song of Mana"),
 R([L("Whip",2),N("Attractorb"),N("Santa Water")],["Song of Mana","Whip"],[],"Whip"),
 R([L("King Bible",2),N("Wings"),N("Santa Water")],["Song of Mana","Whip","King Bible"],["Hollow Heart"],"King Bible"),
 R([N("Pentagram"),N("Fire Wand"),L("Whip",3)],["Song of Mana","Whip","King Bible"],["Hollow Heart"],"Whip"),
 R([L("King Bible",3),L("Hollow Heart",3),N("Pentagram")],["Whip","King Bible","Song of Mana"],["Hollow Heart"],"King Bible"),
 R([L("King Bible",8),N("Pentagram"),N("Attractorb"),N("Ebony Wings")],["Song of Mana","Whip","King Bible"],["Hollow Heart"],"King Bible"),
 R([N("Candelabrador"),N("Pentagram"),N("Clover")],["Song of Mana","Whip","King Bible"],["Hollow Heart"],["Pentagram","Candelabrador"],"Candelabrador"),
 R([L("Candelabrador",4),N("Sharp Tongue"),N("Clock Lancet")],["Song of Mana","Whip","King Bible"],["Hollow Heart","Candelabrador"],"Candelabrador"),
 R([L("Candelabrador",5),N("Clover"),N("Attractorb")],["Song of Mana","Whip","King Bible"],["Hollow Heart","Candelabrador"],"Candelabrador"),
 R([N("Magic Wand","weapon"),N("Pentagram","weapon"),N("Garlic","weapon")],["Whip","Magic Wand","King Bible"],["Hollow Heart","Candelabrador"],"Pentagram"),
 R([L("Pentagram",2),N("Duplicator"),N("Clover")],["Magic Wand","Whip","King Bible","Pentagram"],["Hollow Heart","Candelabrador"],"Pentagram"),
 R([N("Axe"),N("Santa Water"),N("Clover")],W4,["Hollow Heart","Candelabrador"],"Clover"),
 R([L("Clover",2),N("Crown"),N("Empty Tome"),N("Ebony Wings","weapon")],W4,["Hollow Heart","Candelabrador","Clover"],"Empty Tome"),
 R([L("Bracer",2),L("Clover",2),N("Crown")],["Song of Mana","Empty Tome","Pentagram","Whip"],["Hollow Heart","Candelabrador","Clover","Tome","Bracer"],"Clover"),
];
const rows=[];let rbad=0;
for(const [i,s] of replay.entries()){const rd={screen:"levelup",options:s.opts,ownedWeapons:s.W,ownedPassives:s.Pp};
  const d=decide(rd,"Poppea",{inv:inventory(rows,P)});const ok=s.want.includes(d.pick);if(!ok)rbad++;
  if(!ok)console.log("FAIL  replay screen "+(i+1)+" -> "+d.pick+" (want "+s.want.join(" or ")+")");
  rows.push({pick:s.took,verdict:"followed",read:J(rd)});}
chk("replay of the real run: all "+replay.length+" level-up screens", rbad===0);
// Replay of the real Christine / Inlaid Library run (ddba995e, cleared at 31:00). Picks were rarely marked
// "Took it", so ownership must come from inference; misread evolved icons (Whip, Bow) must not distort slots.
const chr=[
 ["00:00", {"screen": "levelup", "options": [{"name": "Garlic", "level": 0, "isNew": true, "kind": "weapon"}, {"name": "Laurel", "level": 0, "isNew": true, "kind": "passive"}, {"name": "Axe", "level": 0, "isNew": true, "kind": "weapon"}, {"name": "Cross", "level": 0, "isNew": true, "kind": "weapon"}], "ownedWeapons": ["Pentagram"], "ownedPassives": [], "controls": {"reroll": null, "skip": 2, "banish": 4}}, "Axe", "", "Axe"],
 ["00:19", {"screen": "levelup", "options": [{"name": "Peachone", "level": 0, "isNew": true, "kind": "weapon"}, {"name": "Song of Mana", "level": 0, "isNew": true, "kind": "weapon"}, {"name": "Garlic", "level": 0, "isNew": true, "kind": "weapon"}, {"name": "Sharp Tongue", "level": 0, "isNew": true, "kind": "weapon"}], "ownedWeapons": ["Pentagram", "Axe"], "ownedPassives": [], "controls": {"reroll": null, "skip": 2, "banish": 4}}, "Garlic", "followed", "Garlic"],
 ["00:26", {"screen": "levelup", "options": [{"name": "King Bible", "level": 0, "isNew": true, "kind": "weapon"}, {"name": "Pentagram", "level": 2, "isNew": false, "kind": "weapon"}, {"name": "Knife", "level": 0, "isNew": true, "kind": "weapon"}], "ownedWeapons": ["Pentagram", "Axe"], "ownedPassives": ["Garlic"], "controls": {"reroll": null, "skip": 2, "banish": 4}}, "Pentagram", "", "Pentagram"],
 ["01:11", {"screen": "levelup", "options": [{"name": "Magic Wand", "level": 0, "isNew": true, "kind": "weapon"}, {"name": "Knife", "level": 0, "isNew": true, "kind": "weapon"}, {"name": "Crown", "level": 0, "isNew": true, "kind": "passive"}], "ownedWeapons": ["Pentagram", "Garlic", "Pummarola"], "ownedPassives": [], "controls": {"reroll": null, "skip": 2, "banish": 4}}, "Crown", "followed", "Crown"],
 ["02:39", {"screen": "levelup", "options": [{"name": "Garlic", "level": 3, "isNew": false, "kind": "weapon"}, {"name": "Crown", "level": 2, "isNew": false, "kind": "passive"}, {"name": "Lightning Ring", "level": 0, "isNew": true, "kind": "weapon"}, {"name": "Cross", "level": 0, "isNew": true, "kind": "weapon"}], "ownedWeapons": ["Pentagram", "Axe", "Garlic"], "ownedPassives": ["Crown"], "controls": {"reroll": null, "skip": 2, "banish": 4}}, "Garlic", "", "Garlic"],
 ["04:10", {"screen": "levelup", "options": [{"name": "Cross", "level": 0, "isNew": true, "kind": "weapon"}, {"name": "Empty Tome", "level": 0, "isNew": true, "kind": "passive"}, {"name": "Candelabrador", "level": 0, "isNew": true, "kind": "passive"}, {"name": "Hollow Heart", "level": 0, "isNew": true, "kind": "passive"}], "ownedWeapons": ["Pentagram", "Axe", "Garlic"], "ownedPassives": ["Crown"], "controls": {"reroll": null, "skip": 2, "banish": 4}}, "Candelabrador", "", "Candelabrador"],
 ["04:56", {"screen": "levelup", "options": [{"name": "Lightning Ring", "level": 0, "isNew": true, "kind": "weapon"}, {"name": "Knife", "level": 0, "isNew": true, "kind": "weapon"}, {"name": "King Bible", "level": 0, "isNew": true, "kind": "weapon"}], "ownedWeapons": ["Pentagram", "Axe", "Garlic"], "ownedPassives": ["Crown", "Candelabrador"], "controls": {"reroll": null, "skip": 2, "banish": 4}}, "Knife", "", "Knife"],
 ["09:30", {"screen": "levelup", "options": [{"name": "Clover", "level": 0, "isNew": true, "kind": "passive"}, {"name": "Bracer", "level": 0, "isNew": true, "kind": "passive"}, {"name": "Santa Water", "level": 0, "isNew": true, "kind": "weapon"}], "ownedWeapons": ["Pentagram", "Axe", "Garlic", "Knife"], "ownedPassives": ["Crown", "Candelabrador"], "controls": {"reroll": null, "skip": 2, "banish": 4}}, "Bracer", "", "Bracer"],
 ["12:35", {"screen": "levelup", "options": [{"name": "Sharp Tongue", "level": 0, "isNew": true, "kind": "weapon"}, {"name": "Santa Water", "level": 0, "isNew": true, "kind": "weapon"}, {"name": "Magic Wand", "level": 0, "isNew": true, "kind": "weapon"}], "ownedWeapons": ["Garlic", "Pentagram", "Sharp Tongue", "Lightning Ring"], "ownedPassives": ["Crown", "Candelabrador", "Bracer"], "controls": {"reroll": null, "skip": 2, "banish": 4}}, "Magic Wand", "", "Skip"],
 ["13:58", {"screen": "levelup", "options": [{"name": "Clover", "level": 0, "isNew": true, "kind": "passive"}, {"name": "Song of Mana", "level": 0, "isNew": true, "kind": "weapon"}, {"name": "Clock Lancet", "level": 0, "isNew": true, "kind": "weapon"}], "ownedWeapons": ["Garlic", "Pentagram", "Whip", "Magic Wand"], "ownedPassives": ["Crown", "Candelabrador", "Empty Tome", "Stone Mask"], "controls": {"reroll": null, "skip": 2, "banish": 4}}, "Skip", "", "Skip"],
 ["14:34", {"screen": "levelup", "options": [{"name": "Report!", "level": 0, "isNew": true, "kind": "weapon"}, {"name": "Laurel", "level": 0, "isNew": true, "kind": "passive"}, {"name": "Cross", "level": 0, "isNew": true, "kind": "weapon"}, {"name": "Ebony Wings", "level": 0, "isNew": true, "kind": "passive"}], "ownedWeapons": ["Garlic", "Pentagram", "Cross", "Magic Wand", "Peachone"], "ownedPassives": ["Crown", "Candelabrador", "Spellbinder", "Empty Tome"], "controls": {"reroll": null, "skip": 1, "banish": 4}}, "Skip", "", "Skip"],
 ["14:42", {"screen": "levelup", "options": [{"name": "Laurel", "level": 0, "isNew": true, "kind": "passive"}, {"name": "Attractorb", "level": 0, "isNew": true, "kind": "passive"}, {"name": "Lifesign Scan", "level": 0, "isNew": true, "kind": "weapon"}], "ownedWeapons": ["Garlic", "Pentagram", "Pummarola", "Magic Wand", "Lifesign Scan"], "ownedPassives": ["Crown", "Candelabrador", "Spinach", "Helmet"], "controls": {"reroll": null, "skip": null, "banish": 4}}, "Attractorb", "", "Attractorb"],
 ["15:59", {"screen": "levelup", "options": [{"name": "Peachone", "level": 0, "isNew": true, "kind": "weapon"}, {"name": "Gatti Amari", "level": 0, "isNew": true, "kind": "weapon"}, {"name": "Report!", "level": 0, "isNew": true, "kind": "weapon"}], "ownedWeapons": ["Garlic", "Pentagram", "Bow", "Candelabrador", "Magic Wand"], "ownedPassives": ["Crown", "Candelabrador", "Empty Tome", "Spinach", "Duplicator", "Torrona's Box"], "controls": {"reroll": null, "skip": null, "banish": 4}}, "Peachone", "", "Peachone"]
];
const crows=[];let cbad=0,c1358=null;
for(const [t,rd,took,ver,want] of chr){const prev=crows[crows.length-1];if(prev&&!prev.verdict&&inferTaken(prev,rd))prev.verdict="followed";
  const d=decide(rd,"Christine",{inv:inventory(crows,P),goalsDone:true});if(t==="13:58")c1358=d;
  if(d.pick!==want){cbad++;console.log("FAIL  christine "+t+" -> "+d.pick+" (want "+want+")")}
  crows.push({pick:took,verdict:ver,read:J(rd)});}
chk("replay of the Christine run: all "+chr.length+" screens", cbad===0);
chk("Christine 13:58: slots reserved for the real partners (Pummarola, Empty Tome), not Hollow Heart for a misread Whip", c1358&&c1358.need.join().startsWith("Pummarola (for Soul Eater),Empty Tome")&&!/Hollow/.test(c1358.rule));
// Starting weapons read off the character-select screen (2026-12-14).
const dc=decide({screen:"levelup",options:[{name:"Shadow Pinion",level:2},{name:"Axe",isNew:true}],ownedWeapons:["Shadow Pinion"],ownedPassives:[]},"Concetta",{inv:{w:[],p:[],lv:{}},goalsDone:true});
chk("Concetta's main weapon is Shadow Pinion", dc.pick==="Shadow Pinion"&&/Main weapon/.test(dc.rule));
const dpo=decide({screen:"levelup",options:[{name:"Garlic",level:2},{name:"Song of Mana",level:2}],ownedWeapons:["Song of Mana","Garlic"],ownedPassives:[]},"Poppea",{inv:{w:[],p:[],lv:{}},goalsDone:true});
chk("Poppea is not mistaken for Poe (Garlic)", dpo.pick==="Song of Mana");
const dos=decide({screen:"levelup",options:[{name:"Celestial Dusting",level:2},{name:"Axe",isNew:true}],ownedWeapons:["Celestial Dusting"],ownedPassives:[]},"O'Sole",{inv:{w:[],p:[],lv:{}},goalsDone:true});
chk("O'Sole's main weapon is Celestial Dusting", dos.pick==="Celestial Dusting"&&/Main weapon/.test(dos.rule));
// Real Concetta 00:23: Clock Lancet needs two maxed rings, so it is no evolution plan; Shadow Pinion's partner is Wings.
const dcl=decide({screen:"levelup",options:[{name:"Laurel",isNew:true,kind:"passive"},{name:"Clover",isNew:true,kind:"passive"},{name:"Clock Lancet",isNew:true,kind:"weapon"}],ownedWeapons:["Shadow Pinion"],ownedPassives:[],controls:{reroll:null,skip:2,banish:4}},"Concetta",{inv:{w:[],p:[],lv:{}},goalsDone:true});
chk("Concetta 00:23: not Clock Lancet (two maxed rings is no plan)", dcl.pick!=="Clock Lancet");
chk("Concetta 00:23: Shadow Pinion's partner Wings is on the look-for list", dcl.need.some(n=>/^Wings/.test(n)));
// Real Concetta 00:06 -> 00:23: Cross was taken, but the reader named only Shadow Pinion; it counted 2 slots.
const r006={screen:"levelup",options:[{name:"King Bible",isNew:true,kind:"weapon"},{name:"Cross",isNew:true,kind:"weapon"},{name:"Santa Water",isNew:true,kind:"weapon"}],ownedWeapons:["Shadow Pinion"],ownedPassives:[]};
const r023={screen:"levelup",options:[{name:"Laurel",isNew:true,kind:"passive"},{name:"Clover",isNew:true,kind:"passive"},{name:"Clock Lancet",isNew:true,kind:"weapon"}],ownedWeapons:["Shadow Pinion"],ownedPassives:[],weaponCount:2,passiveCount:0,controls:{reroll:null,skip:2,banish:4}};
const p006={pick:"Cross",verdict:"",read:J(r006)};
chk("slot count up by one after a New! pick: marked taken", inferTaken(p006,r023));
chk("slot count unchanged: not marked taken", !inferTaken(p006,{...r023,weaponCount:1}));
chk("another card from last screen showed up instead: not marked taken", !inferTaken(p006,{...r023,ownedWeapons:["Shadow Pinion","King Bible"]}));
if(inferTaken(p006,r023))p006.verdict="followed";
const d023=decide(r023,"Concetta",{inv:inventory([p006],P),goalsDone:true});
chk("Concetta 00:23 with Cross owned: Clover (Cross's partner), never 'only 1 weapon'", d023.pick==="Clover"&&!/only have 1 weapon/.test(d023.rule));
const d023b=decide({...r023,ownedWeapons:["Shadow Pinion"]},"Concetta",{inv:{w:[],p:[],lv:{}},goalsDone:true});
chk("weaponCount alone stops 'you only have 1 weapon'", !/only have 1 weapon/.test(d023b.rule));
// Real Concetta 02:45 (Inlaid Library): Cross misread as King Bible, Magic Wand as Holy Wand; Clover carried the game's "evo:" label.
const r245={screen:"levelup",options:[{name:"Clover",isNew:true,kind:"passive",evo:true},{name:"Lightning Ring",isNew:true,kind:"weapon",evo:true},{name:"Spinach",isNew:true,kind:"passive"}],ownedWeapons:["Shadow Pinion","Holy Wand","King Bible"],ownedPassives:["Empty Tome","Duplicator"],weaponCount:3,passiveCount:2,timer:"02:45",controls:{reroll:null,skip:2,banish:4}};
const d245=decide(r245,"Concetta",{inv:{w:[],p:[],lv:{}},goalsDone:true});
chk("Concetta 02:45: the game's evo: label on Clover wins over Spinach", d245.pick==="Clover");
chk("before 10:00 an evolved name (Holy Wand) counts as its base (Magic Wand)", d245.ow.includes("magicwand")&&!d245.ow.includes("holywand"));
const d245b=decide({...r245,timer:"12:10"},"Concetta",{inv:{w:[],p:[],lv:{}},goalsDone:true});
chk("after 10:00 an evolved name stays evolved", d245b.ow.includes("holywand"));
// Tiers and Arcana synergy (2026-12-14).
const rnd={screen:"arcana",options:[{name:"VI - Sarabande of Healing",isNew:true,kind:"other"},{name:"XIII - Wicked Season",isNew:true,kind:"other"},{name:"XVII - Lost & Found Painting",isNew:true,kind:"other"},{name:"XVIII - Boogaloo of Illusions",isNew:true,kind:"other"}]};
chk("Randomazzo with VI, XIII, XVII, XVIII face up: Wicked Season", /Wicked Season/.test(decideArcana(rnd).pick||""));
chk("Randomazzo without Wicked Season: Boogaloo over Sarabande and Lost & Found", /Boogaloo/.test(decideArcana({screen:"arcana",options:rnd.options.filter(o=>!/Wicked/.test(o.name))}).pick||""));
const base={screen:"levelup",ownedWeapons:["Shadow Pinion","Cross"],ownedPassives:["Clover","Wings"],weaponCount:2,passiveCount:2,timer:"06:00",controls:{skip:2}};
const i0={w:["shadowpinion","cross"],p:["clover","wings"],lv:{}};
const pc=(opts,arc)=>decide({...base,options:opts},"Concetta",{inv:i0,goalsDone:true,arcanas:arc}).pick;
chk("no Arcana: Attractorb over Crown", pc([N("Crown","passive"),N("Attractorb","passive")],[])==="Attractorb");
chk("with Wicked Season: Crown over Attractorb", pc([N("Attractorb","passive"),N("Crown","passive")],["Wicked Season"])==="Crown");
chk("with Boogaloo: Candelabrador over Duplicator", pc([N("Duplicator","passive"),N("Candelabrador","passive")],["Boogaloo of Illusions"])==="Candelabrador");
chk("no Arcana: Duplicator over Candelabrador", pc([N("Candelabrador","passive"),N("Duplicator","passive")],[])==="Duplicator");
const pw=decide({screen:"levelup",options:[N("Santa Water","weapon"),N("Garlic","weapon"),N("Santa Javelin","weapon")],ownedWeapons:["Shadow Pinion"],ownedPassives:[],weaponCount:1,timer:"00:20",controls:{skip:2}},"Concetta",{inv:{w:[],p:[],lv:{}},goalsDone:true});
// 2026-12-15: S tier no longer decides alone. Shadow Pinion only hits ahead, so Santa Water (close defense, Attractorb a top
// passive) beats Santa Javelin.
chk("new weapons, no partner owned: Santa Water fills the close gap and a second choice is named", pw.pick==="Santa Water"&&/Second choice: /.test(pw.rule));
chk("run Arcanas come from the run's Arcana screens and the note", runArcanas([{pick:"XIII - Wicked Season",read:J({screen:"arcana",options:[{name:"XIII - Wicked Season"}]})}],"took Boogaloo of Illusions").join()==="Wicked Season,Boogaloo of Illusions");
// Slot counts never drop in a run (Impostor, Dairy Plant, 2026-12-15): 07:19 read 4 weapons, 08:09 the reader dropped one.
const imp719={screen:"levelup",options:[N("Mini Impostor","weapon"),N("Cross","weapon"),N("Song of Mana","weapon")],ownedWeapons:["Mini Impostor","Magic Wand","Shadow Pinion","Axe"],ownedPassives:["Wings","Empty Tome","Duplicator","Candelabrador"],weaponCount:4,passiveCount:4,timer:"07:19",controls:{reroll:1,skip:1,banish:6}};
const imp809={screen:"levelup",options:[N("Mini Impostor","weapon"),N("Hollow Heart","passive"),{name:"Knife",level:0,isNew:true,kind:"weapon",evo:false},N("Whip","weapon")],ownedWeapons:["Magic Wand","Shadow Pinion","Axe"],ownedPassives:["Wings","Duplicator","Candelabrador"],weaponCount:3,passiveCount:5,timer:"08:09",controls:{reroll:1,skip:null,banish:6}};
const invImp=inventory([{read:J(imp719),pick:"Skip",verdict:""}]);
chk("inventory keeps the highest slot count seen", invImp.maxW===4&&invImp.maxP===4);
const d809=decide(imp809,"Impostor",{inv:invImp,goalsDone:true});
chk("08:09 after a 4-weapon screen: no new weapon while 4 slots are known full", !["Knife","Whip","Mini Impostor"].includes(d809.pick));
// Full starting-weapon list from the wiki (2026-12-15).
const impS={screen:"levelup",options:[N("Crown","passive"),N("Wings","passive"),N("Fire Wand","weapon")],ownedWeapons:["Sharp Tongue"],ownedPassives:[],weaponCount:1,passiveCount:0,timer:"00:38",controls:{skip:2}};
const dImp=decide(impS,"Impostor",{inv:{w:[],p:[],lv:{}},goalsDone:true});
chk("Impostor: Sharp Tongue (his own weapon, no recipe) counts as owned, not a misread", dImp.ow.includes("sharptongue")&&!(dImp.misread||[]).includes("sharptongue"));
const dRam=decide({...impS,ownedWeapons:["Carrello"],options:[{name:"Carréllo",level:2,isNew:false,kind:"weapon"},N("Spinach","passive")]},"Ramba",{inv:{w:[],p:[],lv:{}},goalsDone:true});
chk("accents: Carréllo on a card and Carrello in the row are one weapon, picked as main", dRam.pick==="Carréllo"&&dRam.ow.length===1);
const dQS=decide({...impS,ownedWeapons:["Victory Sword"],options:[{name:"Victory Sword",level:3,isNew:false,kind:"weapon"},N("Spinach","passive")]},"Queen Sigma",{inv:{w:[],p:[],lv:{}},goalsDone:true});
chk("Queen Sigma: her Victory Sword is the main weapon", dQS.pick==="Victory Sword"&&/Main weapon/i.test(dQS.rule||dQS.why||""));
// Run objectives (2026-12-15).
const pop={screen:"levelup",ownedWeapons:["Song of Mana"],ownedPassives:[],weaponCount:1,passiveCount:0,timer:"02:00",controls:{skip:2}};
const inv0={w:[],p:[],lv:{}};
const dob=(opts,ob,extra)=>decide({...pop,...(extra||{}),options:opts},"Poppea",{inv:inv0,goalsDone:true,objective:ob});
chk("survive-31: a new Clock Lancet is grabbed", dob([N("Santa Water","weapon"),N("Clock Lancet","weapon"),N("Spinach","passive")],"r31").pick==="Clock Lancet");
chk("strongest build: Clock Lancet is not picked", dob([N("Santa Water","weapon"),N("Clock Lancet","weapon"),N("Spinach","passive")],"strong").pick!=="Clock Lancet");
chk("survive-31: Spellbinder over Empty Tome and Duplicator", dob([N("Duplicator","passive"),N("Empty Tome","passive"),N("Spellbinder","passive")],"r31").pick==="Spellbinder");
chk("survive-31: never Skull O'Maniac, even as Song of Mana's partner", dob([N("Skull O'Maniac","passive"),N("Armor","passive")],"r31").pick==="Armor");
chk("strongest build: Skull O'Maniac as Song of Mana's partner", dob([N("Skull O'Maniac","passive"),N("Armor","passive")],"strong").pick==="Skull O'Maniac");
chk("survive-31: an owned Laurel is levelled before the main weapon's partner search", dob([{name:"Laurel",level:3,isNew:false,kind:"weapon"},N("Spinach","passive")],"r31",{ownedWeapons:["Song of Mana","Laurel"],weaponCount:2}).pick==="Laurel");
chk("level-up goal: Crown over Empty Tome", dob([N("Empty Tome","passive"),N("Crown","passive")],"lvl").pick==="Crown");
chk("gold goal: Stone Mask first, and the reason names the goal", (d=>d.pick==="Stone Mask"&&/Run goal/.test(d.rule))(dob([N("Empty Tome","passive"),N("Stone Mask","passive")],"gold")));
// Arcana suggestion at run start (Vini owns VI, XIII, XVII, XVIII).
const OWN=["Wicked Season","Boogaloo of Illusions","Sarabande of Healing","Lost & Found Painting"];
chk("Concetta: Wicked Season first, then Boogaloo; never Lost & Found", suggestArcanas("Concetta",OWN,[]).join()==="Wicked Season,Boogaloo of Illusions,Sarabande of Healing");
chk("Antonio (Whip, on Sarabande's card): Sarabande right after Wicked Season", suggestArcanas("Antonio",OWN,[]).slice(0,2).join()==="Wicked Season,Sarabande of Healing");
chk("ticked Arcanas drop out of the suggestion", suggestArcanas("Poppea",OWN,["Wicked Season"])[0]==="Boogaloo of Illusions");

// Limit Break cards (2026-12-15): wiki Limit_Break table; Might is only +0.3-1% a pick, Amount +1 is big,
// and evolving a limit-broken weapon wipes its bonus stats.
const lb=(opts,extra)=>({screen:"limitbreak",options:opts.map(([w,st,v,l])=>({name:w,stat:st,value:v,level:l||12,kind:"limit"})),ownedWeapons:[],ownedPassives:[],...extra});
let LB=decideLimit(lb([["Mannajja","Might","+0.5%"],["Mannajja","Amount","+1"],["Unholy Vespers","Area","+2.5%"]]),"Poppea",{});
chk("Limit Break: Amount beats Might and Area on the main weapon", /Mannajja/.test(LB.pick)&&/Amount/.test(LB.pick));
LB=decideLimit(lb([["Whip","Amount","+1"],["Unholy Vespers","Speed","+5%"]],{ownedPassives:["Hollow Heart"]}),"Poppea",{});
chk("Limit Break: skip a weapon that will still evolve (stats reset)", /Unholy Vespers/.test(LB.pick)&&!/Whip/.test(LB.pick));
LB=decideLimit(lb([["Whip","Amount","+1"],["Unholy Vespers","Might","+0.5%"]],{ownedPassives:["Spinach","Clover","Armor","Wings","Attractorb","Spellbinder"],passiveCount:6}),"Poppea",{});
chk("Limit Break: a base weapon that can never evolve (partner missing, passives full) is safe", /Whip/.test(LB.pick)&&/Amount/.test(LB.pick));
// Real miss 2026-12-16 18:58 (Red Death, Inlaid Library): photo showed only the RANDOM buttons, and the reader's fallback said "RANDOM always".
LB=decideLimit({screen:"limitbreak",options:[],ownedWeapons:["Death Spiral"],ownedPassives:[],fallbackPick:"RANDOM always"},"Red Death",{});
chk("Limit Break with no readable cards: retake, never RANDOM", /retake/i.test(LB.pick)&&!/random always/i.test(LB.pick));
LB=decideLimit(lb([["Soul Eater","Might","+0.5%"],["Soul Eater","Area","+2%"],["Soul Eater","Speed","+5%"]]),"Poe Ratcho",{});
chk("Limit Break: aura weapon takes Area", /Area/.test(LB.pick));
LB=decideLimit(lb([["La Borra","Duration","+100ms"],["La Borra","Might","+0.5%"]]),"Clerici",{});
chk("Limit Break: zone weapon takes Duration over Might", /Duration/.test(LB.pick));
LB=decideLimit(lb([["Thousand Edge","Pierce","+1"],["Thousand Edge","Might","+0.5%"]]),"Gennaro",{});
chk("Limit Break: projectile weapon takes Pierce over Might", /Pierce/.test(LB.pick));
LB=decideLimit(lb([["Mannajja","Amount","+1"]]),"Poppea",{objective:"gold"});
chk("Limit Break on a gold run says to turn it off", /off/i.test(LB.rule));
LB=decideLimit(lb([["Mannajja","Amount","+1"]]),"Poppea",{});
chk("Limit Break: never tap RANDOM", /RANDOM/.test(LB.rule));
LB=decideLimit({screen:"limitbreak",options:[{name:"Bloody Tear",stat:"Might +0.5%",level:14},{name:"Bloody Tear Area +2.5%",level:14}]},"Antonio",{});
chk("Limit Break: stat read from the name or a combined stat text", /Area/.test(LB.pick));


// Smarter new-weapon choice (2026-12-15): coverage synergy, phone aiming, runner-up, r31 slot reserve.
const nw=(opts,ow,op,extra)=>({screen:"levelup",options:opts.map(n=>({name:n,level:0,isNew:true,kind:"weapon"})),ownedWeapons:ow,ownedPassives:op||[],weaponCount:ow.length,passiveCount:(op||[]).length,timer:"00:10",controls:{reroll:null,skip:2,banish:6},...extra});
let NW=decide(nw(["Cross","Knife","Lightning Ring"],["Song of Mana"]),"Poppea",{objective:"r31"});
chk("real Poppea Mad Forest 00:00 r31: Cross, Knife, Lightning Ring -> not Knife", NW.pick&&NW.pick!=="Knife");
chk("new-weapon answer names a second choice", /Second choice: /.test(NW.rule));
NW=decide(nw(["Axe","Knife","Lightning Ring"],["Pentagram","Whip"]),"Christine",{});
chk("real Christine 00:10 (Pentagram, Whip): Knife not picked (Whip already covers the front)", NW.pick!=="Knife");
NW=decide(nw(["Garlic","Magic Wand","Knife"],["Whip"]),"Antonio",{});
chk("nothing guards close (Whip only): Garlic or Magic Wand, not Knife", NW.pick!=="Knife"&&/Second choice/.test(NW.rule));
NW=decide(nw(["Knife","Santa Water"],["Axe","Magic Wand","Holy Wand"],["Empty Tome","Candelabrador","Clover","Armor","Attractorb"]),"",{});
chk("both evo-ready (Bracer missing, Attractorb owned): Santa Water", NW.pick==="Santa Water");
NW=decide((()=>{const r=nw(["Fire Wand","Knife"],["Song of Mana","Cross","Santa Water","Whip"],["Spinach"]);r.options[0].evo=true;return r})(),"Poppea",{objective:"r31"});
chk("r31 with 4 weapons: even an evo-ready Fire Wand waits, the last 2 slots are for Laurel and Clock Lancet", NW.pick!=="Knife"&&NW.pick!=="Fire Wand");
NW=decide((()=>{const r=nw(["Fire Wand","Knife"],["Song of Mana","Cross","Santa Water","Whip"],["Spinach"]);r.options[0].evo=true;return r})(),"Poppea",{});
chk("same screen without the r31 goal: evo-ready Fire Wand is fine", NW.pick==="Fire Wand");


// Partner passive before main-weapon levels (Vini 2026-12-15): weapon levels come often, a given passive may not.
const pp=(t,lv)=>({screen:"levelup",options:[{name:"Pentagram",level:lv,isNew:false,kind:"weapon"},{name:"Crown",level:0,isNew:true,kind:"passive"},{name:"Spinach",level:0,isNew:true,kind:"passive"}],ownedWeapons:["Pentagram","Whip"],ownedPassives:["Clover"],weaponCount:2,passiveCount:1,timer:t,controls:{skip:2}});
chk("main weapon level 5 vs its partner Crown at 05:00: take Crown", decide(pp("05:00",5),"Christine",{goalsDone:true}).pick==="Crown");
chk("main weapon level 2 vs Crown at 00:40: main weapon first (early damage)", decide(pp("00:40",2),"Christine",{goalsDone:true}).pick==="Pentagram");


// Real Poppea Mad Forest 06:04 / 06:46 (2026-12-15): Wicked Season items must not outrank Duplicator (+1 Amount to every weapon).
const ws=(opts,t)=>({screen:"levelup",options:opts,ownedWeapons:["Song of Mana","Knife","Lightning Ring","Cross"],ownedPassives:["Clover","Duplicator","Crown"],weaponCount:4,passiveCount:3,timer:t,controls:{skip:2}});
const O=(n,l)=>({name:n,level:l,isNew:!l,kind:"passive"});
chk("real 06:04: Duplicator lv2 over Clover lv5 (Wicked Season)", decide(ws([O("Clover",5),O("Duplicator",2),O("Candelabrador",0),O("Crown",2)],"06:04"),"Poppea",{objective:"r31",arcanas:["Wicked Season"],goalsDone:true}).pick==="Duplicator");
chk("real 06:46: Duplicator lv2 over Crown lv3 (Wicked Season)", decide(ws([O("Crown",3),O("Bracer",2),{name:"Pentagram",level:0,isNew:true,kind:"weapon",evo:true},O("Duplicator",2)],"06:46"),"Poppea",{objective:"r31",arcanas:["Wicked Season"],goalsDone:true}).pick==="Duplicator");
chk("Wicked Season still lifts Clover over Candelabrador", decide(ws([O("Clover",3),O("Candelabrador",0)],"05:25"),"Poppea",{arcanas:["Wicked Season"],goalsDone:true}).pick==="Clover");


// Real Poppea Mad Forest r31 12:05-12:44 (2026-12-15): a slot was kept for Skull O'Maniac, which r31 avoids, and Tirajisu was not recognised.
const r31=(opts,t,c)=>({screen:"levelup",options:opts.map(n=>({name:n,level:0,isNew:true,kind:"passive"})),ownedWeapons:["Song of Mana","Knife","Lightning Ring","Cross","Laurel","Pentagram"],ownedPassives:["Clover","Duplicator","Crown","Bracer","Empty Tome"],weaponCount:6,passiveCount:5,timer:t,controls:c||{reroll:1,skip:2,banish:8}});
let RR=decide(r31(["Spinach","Armor","Stone Mask","Candelabrador"],"12:05"),"Poppea",{objective:"r31",arcanas:["Wicked Season"],goalsDone:true});
chk("real 12:05 r31: no slot kept for the avoided Skull O'Maniac; take a passive", RR.pick!=="Skip"&&!/Skull/.test(RR.need.join()));
RR=decide(r31(["Spinach","Armor","Tirajisú","Stone Mask"],"12:44",{reroll:1,skip:null,banish:8}),"Poppea",{objective:"r31",arcanas:["Wicked Season"],goalsDone:true});
chk("real 12:44 r31: Tirajisú (read with a j) is the revival the goal wants", RR.pick==="Tirajisú");


// Crimson Shroud plan for minute 31 (2026-12-15, Yellow Sign owned): Laurel + Metaglio Left + Right (floor items) caps
// damage at 10, even the Reaper's 65,535 (wiki Crimson_Shroud, Metaglio_Left/Right, The_Reaper).
const cs=(opts,op,t)=>({screen:"levelup",options:opts,ownedWeapons:["Song of Mana","Cross","Laurel"],ownedPassives:op,weaponCount:3,passiveCount:op.length,timer:t,controls:{skip:2}});
const P0=(n,l)=>({name:n,level:l||0,isNew:!l,kind:"passive"});
let CS=decide(cs([P0("Candelabrador"),P0("Spinach")],["Empty Tome","Clover","Duplicator","Crown"],"05:00"),"Poppea",{objective:"r31",goalsDone:true});
chk("r31 before 15:00: the last 2 passive slots wait for Metaglio Left and Right", CS.pick==="Skip"&&/Metaglio/.test(CS.need.join()));
CS=decide(cs([P0("Metaglio Left",3),P0("Empty Tome",4)],["Empty Tome","Clover","Duplicator","Crown","Metaglio Left"],"12:00"),"Poppea",{objective:"r31",goalsDone:true});
chk("r31: level Metaglio Left over Empty Tome (Crimson Shroud needs it maxed)", CS.pick==="Metaglio Left");
CS=decide(cs([P0("Candelabrador"),P0("Spinach")],["Empty Tome","Clover","Duplicator","Crown"],"16:00"),"Poppea",{objective:"r31",goalsDone:true});
chk("r31 after 15:00 without Metaglios: stop holding slots", CS.pick!=="Skip");

// Audit of the Poppea Mad Forest r31 run (2026-12-15). Real 16:06 Limit Break screen: Heaven Sword can crit
// (data.js: "Evolved Cross. Can deal critical damage."), so Crit +2.5% beats a +0.5% Might card.
LB=decideLimit(lb([["Thunder Loop","Might","+0.5%",5],["Thousand Edge","Might","+0.5%",8],["Heaven Sword","Crit","+2.5%",5]],{ownedWeapons:["Song of Mana","Laurel","Pentagram","Thousand Edge","Thunder Loop","Heaven Sword"]}),"Poppea",{objective:"r31"});
chk("real 16:06 LB: Heaven Sword Crit over Might", LB.pick==="Heaven Sword: Crit +2.5%");
// When a Might card does win, the reason must not say it "comes last".
LB=decideLimit(lb([["Song of Mana","Might","+0.5%",20],["Pentagram","Chance","+5%",9]]),"Poppea",{});
chk("Might pick does not call itself last", LB.pick==="Song of Mana: Might +0.5%"&&!/comes last/.test(LB.rule));
// Vini (2026-12-15): a tap by accident takes another card. The guide said Cross; he took Pentagram instead and sent
// the next screen without marking anything. The guide must go on from what the screen shows.
{const acc=[{pick:"Cross",verdict:"",read:J({screen:"levelup",options:[{name:"Cross",level:0,isNew:true,kind:"weapon"},{name:"Pentagram",level:0,isNew:true,kind:"weapon"}],ownedWeapons:["Song of Mana","Knife"],ownedPassives:[],weaponCount:2})}];
 const nxt={screen:"levelup",options:[{name:"Cross",level:0,isNew:true,kind:"weapon"},{name:"Pentagram",level:2,isNew:false,kind:"weapon"},{name:"Spinach",level:0,isNew:true,kind:"passive"}],ownedWeapons:["Song of Mana","Knife","Pentagram"],ownedPassives:[],weaponCount:3,timer:"01:10"};
 const tk=inferTaken(acc[0],nxt),ai=inventory(acc,P),ad=decide(nxt,"Poppea",{inv:ai,goalsDone:true});
 chk("accidental pick: guide's card is not counted as taken", !tk&&!ai.w.includes("cross"));
 chk("accidental pick: the weapon on screen is kept as owned", !(ad.misread||[]).includes("pentagram")&&!/ignored/.test(ad.rule||""));}
// Vini (2026-12-15): on a minute-31 run the guide never told him to look for Laurel, Clock Lancet or the Metaglios.
// The Next line must carry the Reaper kit that is still missing, first, for the whole run.
{const r31=(w,p,t,o)=>decide({screen:"levelup",options:o||[P0("Spinach"),P0("Attractorb")],ownedWeapons:w,ownedPassives:p,weaponCount:w.length,passiveCount:p.length,timer:t,controls:{skip:2}},"Poppea",{objective:"r31",goalsDone:true});
 let k=r31(["Song of Mana","Knife"],["Clover"],"05:00");
 chk("r31 Next leads with the missing kit: Laurel first", /^Laurel/.test(k.need[0]||""));
 chk("r31 Next lists Clock Lancet and both Metaglios", k.need.some(x=>/^Clock Lancet/.test(x))&&k.need.some(x=>/^Metaglio Left/.test(x))&&k.need.some(x=>/^Metaglio Right/.test(x)));
 k=r31(["Song of Mana","Knife","Laurel"],["Clover"],"05:00");
 chk("r31 Next drops what you own (Laurel)", !k.need.some(x=>/^Laurel/.test(x)));
 // Real 12:05 screen: 6 weapons without Clock Lancet, 5 passives: Metaglios no longer fit, one slot left.
 k=r31(["Song of Mana","Knife","Lightning Ring","Cross","Laurel","Pentagram"],["Clover","Duplicator","Crown","Bracer","Empty Tome"],"12:05");
 chk("r31 late: no Metaglio when both no longer fit", !k.need.some(x=>/Metaglio/.test(x)));
 chk("r31 late: Tiragisu (extra life) when a passive slot is free", k.need.some(x=>/Tira[gj]is[uú]/i.test(x)));
 chk("r31 late: no Clock Lancet when weapon slots are full", !k.need.some(x=>/^Clock Lancet/.test(x)));
 k=r31(["Song of Mana","Knife","Laurel","Pentagram","Cross","Garlic"],["Clover","Tirajisú"],"12:05");
 chk("r31: owned Tirajisú (reader spelling) is not asked for again", !k.need.some(x=>/Tira[gj]is/i.test(x)));
 k=decide({screen:"levelup",options:[P0("Spinach")],ownedWeapons:["Song of Mana","Knife"],ownedPassives:["Clover"],weaponCount:2,passiveCount:1,timer:"05:00",controls:{skip:2}},"Poppea",{goalsDone:true});
 chk("strong build: no Reaper kit in Next", !k.need.some(x=>/Laurel|Metaglio|Clock Lancet/.test(x)));}

// Vini (2026-12-16) cleared minute 31 with Crimson Shroud and Infinite Corridor, then set the rule: on a minute-31 run
// both evolutions are the goal, so their ingredients come before anything else.
{const W=(n,l)=>({name:n,level:l||0,isNew:!l,kind:"weapon"});
 const k31=(opts,w,p,t)=>decide({screen:"levelup",options:opts,ownedWeapons:w,ownedPassives:p,weaponCount:w.length,passiveCount:p.length,timer:t,controls:{skip:2}},"Poppea",{objective:"r31",goalsDone:true});
 const wl=["Song of Mana","Cross","Laurel","Clock Lancet"];
 let k=k31([W("Song of Mana",4),P0("Silver Ring"),P0("Spinach")],wl,["Empty Tome","Metaglio Left","Metaglio Right"],"08:00");
 chk("r31: new Silver Ring beats the main weapon (Infinite Corridor ingredient)", k.pick==="Silver Ring"&&/Infinite Corridor/.test(k.rule));
 k=k31([W("Song of Mana",5),P0("Gold Ring",5),P0("Spinach")],wl,["Empty Tome","Metaglio Left","Metaglio Right","Gold Ring"],"12:00");
 chk("r31: level owned Gold Ring over the main weapon", k.pick==="Gold Ring");
 k=k31([W("Song of Mana",5),W("Laurel",6),P0("Spinach")],wl,["Empty Tome","Metaglio Left","Metaglio Right"],"12:00");
 chk("r31: level owned Laurel over the main weapon", k.pick==="Laurel");
 k=k31([P0("Candelabrador"),P0("Spinach")],wl,["Empty Tome","Clover","Metaglio Left","Metaglio Right"],"10:00");
 chk("r31: last 2 passive slots wait for Silver Ring and Gold Ring", k.pick==="Skip"&&k.need.some(x=>/^Silver Ring/.test(x))&&k.need.some(x=>/^Gold Ring/.test(x)));
 k=k31([P0("Silver Ring"),P0("Spinach")],["Song of Mana","Knife","Cross","Laurel","Pentagram","Garlic"],["Empty Tome","Clover"],"10:00");
 chk("r31: no Clock Lancet possible (6 weapons): Silver Ring is not chased", k.pick!=="Silver Ring"&&!k.need.some(x=>/Ring/.test(x)));
 k=k31([P0("Silver Ring"),P0("Spinach")],["Song of Mana","Knife"],["Clover"],"03:00");
 chk("r31: Silver Ring taken early while Clock Lancet can still come", k.pick==="Silver Ring");}

// Vini's Randomazzo, 2026-12-16: 7/22 owned, now with 0 Game Killer, IV Awake and XV Disco of Gold.
// Awake: +3 Revivals, each one used adds Max Health, Armor, Might, Area, Duration, Speed. Game Killer stops all XP:
// never suggested. Disco of Gold: gold heals, the gold-run Arcana.
{const OWN7=["Wicked Season","Boogaloo of Illusions","Sarabande of Healing","Lost & Found Painting","Awake","Disco of Gold","Game Killer"];
 const s=suggestArcanas("Concetta",OWN7,[]);
 chk("7 Arcanas: never Game Killer or Lost & Found", !s.includes("Game Killer")&&!s.includes("Lost & Found Painting"));
 chk("7 Arcanas: Awake and Disco of Gold are suggested", s.includes("Awake")&&s.includes("Disco of Gold"));
 chk("minute 31: Awake (3 extra lives) right after Wicked Season", suggestArcanas("Poppea",OWN7,[],"r31").slice(0,2).join()==="Wicked Season,Awake");
 chk("gold goal: Disco of Gold first", suggestArcanas("Poppea",OWN7,[],"gold")[0]==="Disco of Gold");
 const rz=n=>({screen:"arcana",options:n.map(x=>({name:x,level:0,isNew:true,kind:"other"}))});
 chk("Randomazzo: Awake over Game Killer", /Awake/.test(decideArcana(rz(["0 - Game Killer","IV - Awake"])).pick||""));
 chk("Randomazzo: Game Killer alone is not picked", !/Game Killer/.test(decideArcana(rz(["0 - Game Killer"])).pick||""));
 chk("Randomazzo on a gold run: Disco of Gold over Wicked Season", /Disco/.test(decideArcana(rz(["XIII - Wicked Season","XV - Disco of Gold"]),"gold").pick||""));
 chk("run log recognises Game Killer", runArcanas([{pick:"0 - Game Killer",read:J(rz(["0 - Game Killer"]))}],"").includes("Game Killer"));}
// Silent Old Sanctuary unlocked 2026-12-16 (Dairy Plant minute 31): pays only for empty weapon slots, so last.
{const OWN8=["Wicked Season","Boogaloo of Illusions","Sarabande of Healing","Lost & Found Painting","Awake","Disco of Gold","Game Killer","Silent Old Sanctuary"];
 for(const g of [undefined,"r31","gold","lvl"]){const s=suggestArcanas("Red Death",OWN8,[],g);chk("SOS last on goal "+g, s[s.length-1]==="Silent Old Sanctuary");}
 const rz=n=>({screen:"arcana",options:n.map(x=>({name:x,level:0,isNew:true,kind:"other"}))});
 chk("Randomazzo: Awake over Silent Old Sanctuary", /Awake/.test(decideArcana(rz(["XX - Silent Old Sanctuary","IV - Awake"]),"r31").pick||""));}

// Randomazzo 2026-12-18: 10/22, now with XVI Slash and VII Iron Blue Will. Both only help their listed weapons.
{const OWN10=["Wicked Season","Boogaloo of Illusions","Sarabande of Healing","Lost & Found Painting","Awake","Disco of Gold","Game Killer","Silent Old Sanctuary","Slash","Iron Blue Will"];
 const p=suggestArcanas("Poppea",OWN10,[]);
 chk("10 Arcanas: Poppea (Song of Mana) keeps Slash and Iron Blue Will low, SOS last", p.indexOf("Slash")>p.indexOf("Disco of Gold")&&p[p.length-1]==="Silent Old Sanctuary");
 chk("Red Death (Death Spiral): Slash right after Wicked Season", suggestArcanas("Red Death",OWN10,[]).slice(0,2).join()==="Wicked Season,Slash");
 chk("Red Death r31: Wicked Season, Awake, then Slash", suggestArcanas("Red Death",OWN10,[],"r31").slice(0,3).join()==="Wicked Season,Awake,Slash");
 chk("Red Death: Iron Blue Will stays low (Death Spiral bounces once)", suggestArcanas("Red Death",OWN10,[]).indexOf("Iron Blue Will")>4);
 chk("Antonio (Whip): Wicked Season, Sarabande, Slash", suggestArcanas("Antonio",OWN10,[]).slice(0,3).join()==="Wicked Season,Sarabande of Healing,Slash");
 chk("Gennaro (Knife): Slash and Iron Blue Will both early", suggestArcanas("Gennaro",OWN10,[]).slice(1,3).sort().join()==="Iron Blue Will,Slash");
 chk("gold goal: Disco of Gold still first for Red Death", suggestArcanas("Red Death",OWN10,[],"gold")[0]==="Disco of Gold");
 const rz=n=>({screen:"arcana",options:n.map(x=>({name:x,level:0,isNew:true,kind:"other"}))});
 chk("Randomazzo: Wicked Season over Slash", /Wicked/.test(decideArcana(rz(["XVI - Slash","XIII - Wicked Season"])).pick||""));
 chk("Randomazzo: Slash over Silent Old Sanctuary", /Slash/.test(decideArcana(rz(["XX - Silent Old Sanctuary","XVI - Slash"])).pick||""));
 chk("run log recognises Iron Blue Will", runArcanas([{pick:"VII - Iron Blue Will",read:J(rz(["VII - Iron Blue Will"]))}],"").includes("Iron Blue Will"));}

// Collection photos 2026-12-27: 12/22, now with XII Out of Bounds and XIV Jail of Crystal (both about freezing).
{const OWN12=["Wicked Season","Boogaloo of Illusions","Sarabande of Healing","Lost & Found Painting","Awake","Disco of Gold","Game Killer","Silent Old Sanctuary","Slash","Iron Blue Will","Out of Bounds","Jail of Crystal"];
 const top=(c,o,n)=>suggestArcanas(c,OWN12,[],o).slice(0,n).join();
 chk("Poppea r31: Out of Bounds third (the kit has Clock Lancet)", top("Poppea","r31",3)==="Wicked Season,Awake,Out of Bounds");
 chk("Poppea strong: both freeze Arcanas stay behind Boogaloo and Sarabande", ["Out of Bounds","Jail of Crystal"].every(a=>{const s=suggestArcanas("Poppea",OWN12,[],"strong");return s.includes(a)&&s.indexOf(a)>s.indexOf("Sarabande of Healing")}));
 chk("Pasqualina (Runetracer): Jail of Crystal, then Out of Bounds", top("Pasqualina","strong",3)==="Wicked Season,Jail of Crystal,Out of Bounds");
 chk("Imelda (Magic Wand) r31: Awake stays second", top("Imelda","r31",4)==="Wicked Season,Awake,Jail of Crystal,Out of Bounds");
 chk("Silent Old Sanctuary still last with 12", suggestArcanas("Poppea",OWN12,[],"strong").at(-1)==="Silent Old Sanctuary");
 chk("Lama (Axe): Slash still early", suggestArcanas("Lama",OWN12,[]).indexOf("Slash")<3);
 const rz=n=>({screen:"arcana",options:n.map(x=>({name:x,level:0,isNew:true,kind:"other"}))});
 const J2=rz(["XVIII - Boogaloo of Illusions","XIV - Jail of Crystal"]);
 chk("Arcana screen agrees with the run board: Imelda takes Jail of Crystal", /Jail/.test(decideArcana(J2,"strong","Imelda").pick||""));
 chk("Arcana screen: Poppea takes Boogaloo over Jail of Crystal", /Boogaloo/.test(decideArcana(J2,"strong","Poppea").pick||""));
 chk("Arcana screen: no character still works", /Boogaloo/.test(decideArcana(J2,"strong").pick||""));
 chk("Arcana screen names the starting weapon as the reason", /Magic Wand/.test(decideArcana(J2,"strong","Imelda").rule||""));
 chk("run log recognises Out of Bounds", runArcanas([{pick:"XII - Out of Bounds",read:J(rz(["XII - Out of Bounds"]))}],"").includes("Out of Bounds"));}

// 14/22 on 2026-12-27 (Unlocks screen photos: VIII and IX are no longer on the to-do list).
{const O14=["Wicked Season","Boogaloo of Illusions","Sarabande of Healing","Lost & Found Painting","Awake","Disco of Gold","Game Killer","Silent Old Sanctuary","Slash","Iron Blue Will","Out of Bounds","Jail of Crystal","Mad Groove","Divine Bloodline"];
 const s=(c,o)=>suggestArcanas(c,O14,[],o);
 chk("Poppea r31: Divine Bloodline and Mad Groove come right after Out of Bounds", s("Poppea","r31").slice(0,5).join()==="Wicked Season,Awake,Out of Bounds,Divine Bloodline,Mad Groove",s("Poppea","r31"));
 chk("gold: Mad Groove second, behind Disco of Gold", s("Poppea","gold").slice(0,2).join()==="Disco of Gold,Mad Groove",s("Poppea","gold"));
 chk("strong: the two new Arcanas stay behind Boogaloo and Sarabande", ["Mad Groove","Divine Bloodline"].every(a=>s("Poppea","strong").indexOf(a)>s("Poppea","strong").indexOf("Sarabande of Healing")));
 chk("Silent Old Sanctuary still last with 14", s("Poppea","strong").at(-1)==="Silent Old Sanctuary");
 const g=decideArcana({screen:"arcana",options:["VIII - Mad Groove","XVIII - Boogaloo of Illusions"].map(x=>({name:x,level:0,isNew:true,kind:"other"}))},"gold","Poppea");
 chk("Arcana screen: Mad Groove over Boogaloo on a gold run", /Mad Groove/.test(g.pick||""),g);
 chk("run log recognises Divine Bloodline", runArcanas([],"IX Divine Bloodline").includes("Divine Bloodline"));}

// 15/22 on 2027-01-01 (Unlocks and character screens): Gemini, and characters whose starting weapon was unknown before.
{const O15=["Wicked Season","Boogaloo of Illusions","Sarabande of Healing","Lost & Found Painting","Awake","Disco of Gold","Game Killer","Silent Old Sanctuary","Slash","Iron Blue Will","Out of Bounds","Jail of Crystal","Mad Groove","Divine Bloodline","Gemini"];
 const s=(c,o)=>suggestArcanas(c,O15,[],o);
 chk("Gemini: Pugnala and Giovanna take it right after Wicked Season", ["Pugnala","Giovanna"].every(c=>s(c,"strong").slice(0,2).join()==="Wicked Season,Gemini"),s("Pugnala","strong"));
 chk("Gemini stays low for Poppea", s("Poppea","strong").indexOf("Gemini")>s("Poppea","strong").indexOf("Boogaloo of Illusions"),s("Poppea","strong"));
 chk("Gallo r31: Awake before Out of Bounds, no Gemini early", s("Gallo","r31").slice(0,3).join()==="Wicked Season,Awake,Out of Bounds",s("Gallo","r31"));
 chk("run log recognises Gemini", runArcanas([],"I Gemini").includes("Gemini"));
 const sc=(opts,w)=>({screen:"levelup",options:opts,ownedWeapons:[w],ownedPassives:[],timer:"02:00",weaponCount:1,passiveCount:0});
 const nw=(name,kind)=>({name,level:0,isNew:true,kind,evo:false});
 const own=(name,level)=>({name,level,isNew:false,kind:"weapon",evo:false});
 for(const [c,w] of [["Maruto","Eskizzibur"],["Leon","Alchemy Whip"],["Eleanor","SpellString"]]){
  const d=decide(sc([own(w,2),nw("Wings","passive"),nw("Bone","weapon")],w),c,{objective:"strong"});
  chk(`${c}: starting weapon ${w} is known and levelled first`, d.pick===w,d);}
 for(const [w,p] of [["eskizzibur","Armor"],["alchemywhip","Tiragis\u00fa"],["glassfandango","Wings"]])chk(`${w} evolves with ${p}`, (partners()[w]||{}).passive===p,partners()[w]);
 const g=decide(sc([nw("Laurel","weapon"),nw("Silver Ring","passive"),nw("Bone","weapon")],"Clock Lancet"),"Gallo",{objective:"r31"});
 chk("Gallo r31: a kit piece beats a random weapon", ["Laurel","Silver Ring"].includes(g.pick),g);}

// Real run 2026-12-16 Dairy Plant (Red Death, r31, Wicked Season): died at 21:20 on revivals, with no Armor,
// Hollow Heart or Pummarola; Spinach and Crown took the passive slots. On a survival goal, defense comes first.
const DP=(opts,w,p,t)=>({screen:"levelup",options:opts,ownedWeapons:w,ownedPassives:p,timer:t,weaponCount:w.length,passiveCount:p.length});
chk("real Dairy 02:44: Hollow Heart over owned Spinach on r31", decide(DP([{name:"Spinach",level:3,kind:"passive"},{name:"Fire Wand",isNew:true,kind:"weapon",evo:true},{name:"Garlic",isNew:true,kind:"weapon"},{name:"Hollow Heart",isNew:true,kind:"passive"}],["Death Spiral","Cross","Clock Lancet"],["Spinach","Empty Tome","Clover"],"02:44"),"Red Death",{objective:"r31",arcanas:["Wicked Season"]}).pick==="Hollow Heart");
chk("r31: Armor over a Wicked Season Crown", decide(DP([{name:"Crown",isNew:true,kind:"passive"},{name:"Armor",isNew:true,kind:"passive"},{name:"Whip",isNew:true,kind:"weapon"}],["Death Spiral","Cross","Clock Lancet"],["Spinach","Empty Tome","Clover"],"05:30"),"Red Death",{objective:"r31",arcanas:["Wicked Season"]}).pick==="Armor");
chk("r31: Empty Tome still beats Armor", decide(DP([{name:"Spinach",level:2,kind:"passive"},{name:"Empty Tome",isNew:true,kind:"passive"},{name:"Armor",isNew:true,kind:"passive"}],["Death Spiral","Cross"],["Spinach","Clover"],"01:13"),"Red Death",{objective:"r31",arcanas:["Wicked Season"]}).pick==="Empty Tome");
// Real run 2026-12-24 Green Acres (Cavallo, r31): the reader took Clock Lancet for a Cross and the guide kept asking for it.
const GA={screen:"levelup",options:[{name:"King Bible",isNew:true},{name:"Clover",isNew:true},{name:"Attractorb",isNew:true}],controls:{reroll:2,skip:2,banish:10}};
const gaGood={...GA,ownedWeapons:["Cherry Bomb","Holy Wand","Laurel","Clock Lancet","Hellfire"],ownedPassives:["Armor","Empty Tome","Spinach","Tiragisu"],weaponCount:5,passiveCount:4};
const gaBad={...GA,ownedWeapons:["Cherry Bomb","Magic Wand","Laurel","Cross","Garlic"],ownedPassives:["Armor","Crown","Spinach","Pummarola"],weaponCount:5,passiveCount:4};
const asks=(rd,inv)=>decide(rd,"Cavallo",{objective:"r31",arcanas:["Wicked Season"],inv}).need.some(x=>x.startsWith("Clock Lancet"));
chk("real Green Acres: icons read right, Clock Lancet no longer asked for",!asks(gaGood,inventory([])),"");
chk("real Green Acres: the misread photo alone still asks for it",asks(gaBad,inventory([])),"");
chk("Clock Lancet marked 'I have it' stops the ask even on a misread photo",!asks(gaBad,inventory([],["Clock Lancet"])),"");
// Real run 2026-12-24 (same run): skips and rerolls ran out with all 10 banishes unused.
const gaCtx={objective:"r31",arcanas:["Wicked Season"],inv:inventory([])};
const gaScreen=(names,controls)=>({...gaGood,options:names.map(n=>({name:n,isNew:true})),controls});
let bd=decide(gaScreen(["Wings","Sharp Tongue","Bracer"],{reroll:2,skip:1,banish:10}),"Cavallo",gaCtx);
chk("banish: junk cards named before the skip",bd.pick==="Skip"&&/First banish Wings and Sharp Tongue:/.test(bd.rule),bd);
bd=decide(gaScreen(["Lightning Ring","Peachone","Wings"],{reroll:2,skip:null,banish:10}),"Cavallo",gaCtx);
chk("banish: named before the reroll, never more than 2",bd.pick==="Reroll"&&/First banish Lightning Ring and Peachone:/.test(bd.rule),bd);
bd=decide(gaScreen(["Lightning Ring","Peachone","Wings"],{reroll:2,skip:2,banish:1}),"Cavallo",gaCtx);
chk("banish: only as many as are left",/First banish Lightning Ring:/.test(bd.rule),bd);
bd=decide(gaScreen(["Wings","Bracer"],{reroll:2,skip:2,banish:0}),"Cavallo",gaCtx);
chk("banish: never suggested with none left",bd.pick==="Skip"&&!/banish/i.test(bd.rule),bd);
bd=decide(gaScreen(["Clover","Crown","King Bible"],{reroll:2,skip:2,banish:10}),"Cavallo",gaCtx);
chk("banish: keeps this Arcana's items (Clover, Crown)",bd.pick==="Skip"&&!/banish[^:]*(Clover|Crown)/.test(bd.rule),bd);
for(const n of ["Metaglio Left","Silver Ring","Tiragisu","Hollow Heart","Pummarola","Spellbinder","Empty Tome"]){
  const b=decide({...gaScreen([n,"Wings"],{reroll:0,skip:2,banish:10}),ownedPassives:["Armor","Spinach","Duplicator","Attractorb"]},"Cavallo",gaCtx);
  chk("banish: never "+n+" on a minute-31 run",!new RegExp("banish[^:]*"+n).test(b.rule),b)}
chk("Tiramisu is read as Tiragisu",decide({...gaGood,ownedPassives:["Armor","Tiramisu"]},"Cavallo",gaCtx).op.includes("tiragisu"),"");
chk("skip reason names the Metaglios it keeps slots for",/kept for Metaglio Left, Metaglio Right\./.test(decide(gaScreen(["Wings","Bracer"],{skip:2,reroll:2,banish:0}),"Cavallo",gaCtx).rule),"");
const early={...gaGood,timer:"09:50"};
chk("evolved weapon before 10:00: trusted when read with the icon sheet",decide({...early,sheet:true},"Cavallo",gaCtx).ow.includes("hellfire"),"");
chk("evolved weapon before 10:00: taken as its base without the sheet",!decide(early,"Cavallo",gaCtx).ow.includes("hellfire"),"");
process.exit(bad?1:0);
