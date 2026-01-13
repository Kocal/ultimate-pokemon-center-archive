/* global GEN_LASTGENERATION, abilitynames, advCalcHP, advCalcStat, array, arrayIndexOf, basespecial, basestats, cloneArray, getActiveTab, getNameOfMove, getNameOfPokemon, getPageY, getStats, getViewport, gettypedamage, gsCalcHP, gsCalcStat, hash, hiddenabilities, hiddenpowers, isLegalCombination, isValidPokemonMoveGeneration, is_array, islegalability, itemCount, log2, moveCount, movechk, movechkex2, movenames, numberToIndex, parsePokemon, pokemonToString, pokemonnames, pokemontypes, radio, sprintf, subclass, usualabilities, writeFragment, getPossibleValues */
function fixEVTotal(evs){
    "use strict";
var evtotal=0;
    // ensure EV total doesn't exceed 510
    for(var i=0;i<6;i++){
      evs[i]=Math.max(0,Math.min(255,evs[i]));
      evtotal+=evs[i];
      evs[i]-=Math.max(evtotal-510,0);
      evs[i]=Math.max(0,Math.min(255,evs[i]));
    }
}

var altforms={
"Giratina-O":"Giratina Origin Forme",
"Shaymin-S":"Shaymin Sky Forme",
"Rotom-H":"Rotom Heat",
"Rotom-W":"Rotom Wash",
"Rotom-F":"Rotom Frost",
"Rotom-S":"Rotom Fan",
"Rotom-Mow":"Rotom Mow",
"Nidoran-M":"Nidoran\u2642",
"Nidoran-F":"Nidoran\u2640",
"Rotom-C":"Rotom Mow",
"Basculin-A":"Basculin Blue-Striped Form",
"Wormadam-G":"Wormadam Sandy Cloak",
"Wormadam-S":"Wormadam Trash Cloak",
"Deoxys-A":"Deoxys Attack Forme",
"Deoxys-D":"Deoxys Defense Forme",
"Deoxys-S":"Deoxys Speed Forme",
"Deoxys-Attack":"Deoxys Attack Forme",
"Deoxys-Speed":"Deoxys Speed Forme",
"Burmy-G":"Burmy Sandy Cloak",
"Burmy-S":"Burmy Trash Cloak",
"Keldeo-R":"Keldeo Resolute Form",
"Tornadus-Therian":"Tornadus Therian Forme",
"Thundurus-Therian":"Thundurus Therian Forme",
"Landorus-Therian":"Landorus Therian Forme",
"Tornadus-T":"Tornadus Therian Forme",
"Thundurus-T":"Thundurus Therian Forme",
"Landorus-T":"Landorus Therian Forme",
"Kyurem-W":"Kyurem White",
"Kyurem-B":"Kyurem Black"
};

function trimandcompactstrings(arr){
 "use strict";
var a=array();
 for(var i=0;i<arr.length;i++){
  if(arr[i]){
   var ts=arr[i].replace(/^\s+|\s+$/g,"");
   a.push(ts);
  } else {
   a.push("");
  }
 }
 return a;
}

function getImportableName(name){
 "use strict";
if(name==="Rotom-Mow")return "Rotom-M";
 for(var i in altforms){
  if(altforms[i]===name && i.indexOf("-Therian")<0){
   return i;
  }
 }
 return name;
}

function generatePokemon(name,ability,item,nature,bases,moves,hiddenpower){
 "use strict";
var ret={};
 ret.shiny=0;
 ret.level=100;
 ret.nickname=getImportableName(getNameOfPokemon(name));
 ret.name=name;
 ret.item=item;
 ret.ability=ability;
 if(ret.ability===0){
  ret.ability=usualabilities[ret.name][0];
 }
 ret.ivs=[31,31,31,31,31,31];
 ret.evs=cloneArray(bases);
 ret.gender=0;
 ret.nature=(nature||0)+1;
 if(arrayIndexOf([0,6,12,18,24,9,21],nature-1)>=0){ // check for neutral natures, lax, and gentle
  var mainevs=[ret.evs[1],ret.evs[2],ret.evs[3],ret.evs[4],ret.evs[5]];
  var maxstat=mainevs.max();
  var minstat=mainevs.min();
  var m1=0;
  var m2=0;
  var ja=[1,3,5,2,4];
  for(var j=0;j<5;j++){
   if(ret.evs[ja[j]]===maxstat){ m1=[0,0,1,3,4,2][ja[j]]; break; } // find best stat
  }
  for(j=0;j<5;j++){
   if(ret.evs[ja[j]]===minstat && m1!==[0,0,1,3,4,2][ja[j]]){
    m2=[0,0,1,3,4,2][ja[j]]; break; // find worst stat
   }
  }
  nature=m1*5+m2;
  if(nature===9)nature=7; // change lax to relaxed
  if(nature===21)nature=22; // change gentle to sassy
  ret.nature=nature+1;
 }
 ret.moves=cloneArray(moves);
 ret.hptype=((hiddenpower===null || typeof hiddenpower==="undefined")) ? null : ["Normal","Fighting","Flying","Poison","Ground","Rock",
     "Bug","Ghost","Steel","Fire","Water","Grass","Electric","Psychic",
     "Ice","Dragon","Dark"][hiddenpower];
 fixEVTotal(ret.evs);
 if((hiddenpower!==null && typeof hiddenpower!=="undefined")){
  return parsePokemon(pokemonToString(ret))[0];
 }
 return ret;
}


function getTypeForName(name){
  "use strict";
if(!name)return -1;
  var typenames=["Normal","Fighting","Flying","Poison","Ground","Rock",
     "Bug","Ghost","Steel","Fire","Water","Grass","Electric","Psychic",
     "Ice","Dragon","Dark"];
 for(var i=0;i<typenames.length;i++){
  if(typenames[i].toUpperCase()===name.toUpperCase())return i;
 }
 return -1;
}

function getNatureForName(nature){
 "use strict";
if(!nature || nature.length===0)return 0;
 var natures=["Hardy","Lonely","Brave","Adamant","Naughty",
"Bold","Docile","Relaxed","Impish","Lax","Timid","Hasty","Serious",
"Jolly","Naive","Modest","Mild","Quiet","Bashful","Rash","Calm",
"Gentle","Sassy","Careful","Quirky"];
 for(var i=0;i<natures.length;i++){
  if(natures[i].toUpperCase()===nature.toUpperCase())return i+1;
 }
 return 0;
}


function addcoverage(coverage,pokemon,ability,generation){
 "use strict";
if((ability===null || typeof ability==="undefined"))ability=0;
 var dmg=gettypedamage(pokemon,ability,generation);
 if(!coverage.score){
  coverage.weak=[];
  coverage.resist=[];
  coverage.immune=[];
  coverage.score=[];
 }
 for(var i=0;i<17;i++){
  if(coverage.score.length<=i || coverage.score[i]===null){
    coverage.weak[i]=0;
    coverage.resist[i]=0;
    coverage.immune[i]=0;
    coverage.score[i]=0;
  }
  if(generation===1 && (i===8 || i===16))continue;
  coverage.score[i]+=(16-dmg[i])-12;
  if(dmg[i]>4)coverage.weak[i]+=1;
  if(dmg[i]>0 && dmg[i]<4)coverage.resist[i]+=1;
  if(dmg[i]===0)coverage.immune[i]+=1;
 }
}

function gettypedamage(pokemon,ability,generation){
"use strict";
var typechart=[[2,2,2,2,2,1,2,0,1,2,2,2,2,2,2,2,2],
[3,2,1,1,2,3,1,0,3,2,2,2,2,1,3,2,3],
[2,3,2,2,2,1,3,2,1,2,2,3,1,2,2,2,2],
[2,2,2,1,1,1,2,1,0,2,2,3,2,2,2,2,2],
[2,2,0,3,2,3,1,2,3,3,2,1,3,2,2,2,2],
[2,1,3,2,1,2,3,2,1,3,2,2,2,2,3,2,2],
[2,1,1,1,2,2,2,1,1,1,2,3,2,3,2,2,3],
[0,2,2,2,2,2,2,3,1,2,2,2,2,3,2,2,1],
[2,2,2,2,2,3,2,2,1,1,1,2,1,2,3,2,2],
[2,2,2,2,2,1,3,2,3,1,1,3,2,2,3,1,2],
[2,2,2,2,3,3,2,2,2,3,1,1,2,2,2,1,2],
[2,2,1,1,3,3,1,2,1,1,3,1,2,2,2,1,2],
[2,2,3,2,0,2,2,2,2,2,3,1,1,2,2,1,2],
[2,3,2,3,2,2,2,2,1,2,2,2,2,1,2,2,0],
[2,2,3,2,3,2,2,2,1,1,1,3,2,2,1,3,2],
[2,2,2,2,2,2,2,2,1,2,2,2,2,2,2,3,2],
[2,1,2,2,2,2,2,3,1,2,2,2,2,3,2,2,1]];
if(generation===1){
typechart[3][6]=3; // Poison vs. Bug
typechart[6][3]=3; // Bug vs. Poison
typechart[7][13]=0; // Ghost vs. Psychic
typechart[14][9]=0; // Ice vs. Fire
}
var ret=[];
var type1=(pokemontypes[pokemon]||[0,0])[0];
var type2=(pokemontypes[pokemon]||[0,0])[1];
// Rotom forms
if(generation===4 && (pokemon>=657 && pokemon<=661)){
 type2=7; // ghost
}
if(generation===1 && (type2===8 || type2===16))type2=type1;
if(type1>=10)type1-=1;
if(type2>=10)type2-=1;
for(var attacktype=0;attacktype<17;attacktype++){
 var effect=typechart[attacktype][type1];
 var damage=[0,2,4,8][effect];
 if(type1!==type2){
   effect=typechart[attacktype][type2];
   damage=damage*([0,2,4,8][effect])/4;
 }
// console.log(["dmg",attacktype,damage,type1,type2])
 if(ability===25 && damage<=4) // Wonder Guard
   damage=0;
 if(ability===26 && attacktype===4) // Levitate
   damage=0;
 if(ability===18 && attacktype===9) // Flash Fire
   damage=0;
 if((ability===11 || ability===87 || ability===114) && attacktype===10) // Water Absorb
   damage=0;
 if(ability===157 && attacktype===11) // Sap Sipper
   damage=0;
 if((ability===10 || ability===31 || ability===78) && attacktype===12) // Volt Absorb
   damage=0;
 if(ability===85 && attacktype===9) // Heatproof
   damage=Math.floor(damage/2);
 // 0 - immune
 // 1 - 1/4
 // 2 - half
 // 3 - 3/4
 // 4 - normal
 // 7 - 2x
 // 8 - 4x
 if(damage===8)damage=7;
 else if(damage===16)damage=8;
 ret[attacktype]=damage;
}
return ret;
}

function getPokemonForName(move){
 "use strict";
var moveuc=move.toUpperCase();
 if(moveuc==="NIDORAN-F")return 29;
 if(moveuc==="NIDORAN-M")return 32;
 if(moveuc.indexOf("ARCEUS-")===0)return 493;
 if(move in altforms && typeof altforms[move]==="string"){
  move=altforms[move];
  moveuc=move.toUpperCase();
 }
 for(var i=1;i<pokemonnames.length;i++){
  if(pokemonnames[i].toUpperCase()===moveuc)return i;
 }
 return 0;
}

function getMoveForName(move){
 "use strict";
if(typeof move==="number")return move;
 if(!move || move.length===0)return 0;
 var moveuc=move.toUpperCase();
 if(moveuc==="U TURN")moveuc="U-TURN";
 for(var i=1;i<movenames.length;i++){
  if(movenames[i].toUpperCase()===moveuc)return i;
 }
 return 0;
}
function getAbilityForName(move){
 "use strict";
if(typeof move==="number")return move;
 if(!move || move.length===0)return 0;
 var moveuc=move.toUpperCase();
 for(var i=1;i<abilitynames.length;i++){
  if(abilitynames[i].toUpperCase()===moveuc)return i;
 }
 return 0;
}

function pokemonListToString(pkmnlist,compat){
 "use strict";
var ret=[];
 for(var i=0;i<pkmnlist.length;i++){
  var ps=pokemonToString(pkmnlist[i],compat);
  if(ps.length>0)ret.push(ps);
 }
 return ret.join("\n");
}

function moveSubset(pkmnlist, name, itemname){
 "use strict";
name=getMoveForName(name);
 var ret=[];
 for(var i=0;i<pkmnlist.length;i++){
  if(pkmnlist[i].moves[0]===name ||
     pkmnlist[i].moves[1]===name ||
     pkmnlist[i].moves[2]===name ||
     pkmnlist[i].moves[3]===name)ret.push(pkmnlist[i]);
 }
 return ret;
}

function moveWithoutItemCount(pkmnlist,move,item){
 "use strict";
var subset=moveSubset(pkmnlist,move);
 return subset.length-itemCount(subset,item);
}

function moveWithoutMoveCount(pkmnlist,move,move2){
 "use strict";
var subset=moveSubset(pkmnlist,move);
 return subset.length-moveCount(subset,move2);
}

function itemCount(pkmnlist, name){
 "use strict";
var count=0;
 for(var i=0;i<pkmnlist.length;i++){
  if(pkmnlist[i].item===name)count+=1;
 }
 return count;
}

function moveCount(pkmnlist, name){
 "use strict";
name=getMoveForName(name);
 var count=0;
 for(var i=0;i<pkmnlist.length;i++){
  if(pkmnlist[i].moves[0]===name ||
     pkmnlist[i].moves[1]===name ||
     pkmnlist[i].moves[2]===name ||
     pkmnlist[i].moves[3]===name)count+=1;
 }
 return count;
}

function abilityCount(pkmnlist, name){
 "use strict";
name=getAbilityForName(name);
 var count=0;
 for(var i=0;i<pkmnlist.length;i++){
  if(pkmnlist[i].ability===name)count+=1;
 }
 return count;
}


function isWeatherTeam(pkmnlist,ability,move,item){
 "use strict";
return abilityCount(pkmnlist,ability)>=1 ||
   (itemCount(moveSubset(pkmnlist,move),item)>=1) ||
  (moveWithoutItemCount(pkmnlist,move,item)>=2);
}

function getmoves(x){
 "use strict";
var ret=[];
 for(var i=0;i<x.length;i++){
  ret.push(getMoveForName("x"));
 }
}

function hasanymove(haystack,needles){
 "use strict";
for(var i=0;i<haystack.length;i++){
   if(arrayIndexOf(needles,haystack[i])>=0)return true;
 }
 return false;
}

function logabils(a){
 "use strict";
var r=[];
 for(var i=0;i<a.length;i++){
  r.push(abilitynames[a[i]]);
 }
 return JSON.stringify(r);
}
function logmoves(a){
 "use strict";
var r=[];
 for(var i=0;i<a.length;i++){
  var s=[];
  for(var j=0;j<a[i].length;j++){
   s.push(movenames[a[i][j]]);
  }
  r.push(s);
 }
 return JSON.stringify(r);
}
function stallscore(pokemon){
 "use strict";
var stats=getStats(pokemon,5);
 //"http://pokemetrics.wordpress.com/2012/08/16/measuring-stall-2/";
 var m=0;
 if(stats[0]>1){
  var statratio=Math.max(stats[1],stats[3])/Math.max(stats[2],stats[4]);
  m=-log2((((2*pokemon.level+10)/250.0)*statratio*120+2)*0.925/(stats[0]*1.0));
 }
 if(pokemon.name===132)m=log2(3);
 var abilityminushalf=[46,138,34,62,55,153,120,146,94,3,33,101,110,137,141];
 var abilityminusone=[71,42,23,37,74];
 var abilityaddhalf=[144,87,111,93,115,22,160,
 63,30,98,136,90,44,24,116,47,109];
 var abilityaddone=[112,54];
 var moveminushalf=[[164],[47,79,95,142,147,320,464,281],[162],[271,415]];
 var moveaddhalf=[[191],[390],[375],[215,312]];
 var moveaddone=[[92],[105, 135, 208, 303,
 456, 156, 73, 234, 235, 236, 256, 273,392],[182,197,469,501]];
 var moveminusone=[[283],
 [120,153,262,361,464,515,461,195],[12,32,90,329]];
 var newversion=true;
 if(!newversion){ // old version
  moveaddone[moveaddone.length]=[261];
  moveaddhalf[moveaddhalf.length]=[114,18,46,509,525,
 48,109,186,207,260,298,78,86,137,499];
  moveminusone[moveminusone.length]=[96, 159, 336, 104, 14, 97, 397, 417, 107, 174, 339,
 347, 349, 468, 475, 483, 504, 508, 74, 294, 489, 526,367,187,451,552,488];
  moveminushalf[moveminushalf.length]=[276,315,354,434,437,359,557,
     37,80,200,26,136,36,66,528,543,38,413,452,394,344,461,370];
 } else { // new version
  moveaddhalf[moveaddhalf.length]=[261];  // Will-O-Wisp
  moveaddhalf[moveaddhalf.length]=[114,499];
  moveaddhalf[moveaddhalf.length]=[18,46,509,525];
  moveaddhalf[moveaddhalf.length]=[48,109,186,207,260,298,281];
  moveaddhalf[moveaddhalf.length]=[78,86,137];
  moveminushalf[moveminushalf.length]=[169,212,335,228];
  if(arrayIndexOf(pokemon.moves,187)>=0) m-=2;
  else if(arrayIndexOf(pokemon.moves,504)>=0) m-=1.5; // Shell Smash: subtract an additional 0.5
  else if(hasanymove(pokemon.moves,[174,349,74,508,14,552,417,294,483]))m-=1;
  else if(hasanymove(pokemon.moves,[367,339,489,336,526,96,159,347,451,97,475,488,397,104,107,366]))m-=0.5;
  //NOTE: Hammer Arm/V-create also removed because Speed is arguably an "offense stat"
  moveminushalf[moveminushalf.length]=[37,80,200,26,136,36,66,528,543,38,413,452,394,344,461,370];
  abilityminushalf.push(88);
  abilityaddhalf.push(45);
  abilityaddhalf.push(117);
  ////////////////// Version 3
  if(arrayIndexOf([
"Muscle Band","Wise Glasses","Expert Belt",
"Griseous Orb","Adamant Orb","Lustrous Orb",
"Soft Sand","Hard Stone","Miracle Seed",
"BlackGlasses","Black Belt","Magnet","Mystic Water",
"Sharp Beak","Poison Barb","NeverMeltIce","Spell Tag",
"TwistedSpoon","Charcoal","Dragon Fang","Silk Scarf",
"Sea Incense","SilverPowder","Flame Plate",
"Splash Plate","Zap Plate","Meadow Plate","Icicle Plate",
"Fist Plate","Toxic Plate","Earth Plate","Sky Plate",
"Mind Plate","Insect Plate","Stone Plate","Spooky Plate",
"Draco Plate","Dread Plate","Iron Plate","Odd Incense",
"Rock Incense","Wave Incense","Rose Incense"
],pokemon.item)>=0)m-=0.25;
if((pokemon.species===380 || pokemon.species===381) && pokemon.item==="Soul Dew")m+=1;
if((pokemon.species===104 || pokemon.species===105) && pokemon.item==="Thick Club")m-=1;
if((pokemon.species===25) && pokemon.item==="Light Ball")m-=1;
if((pokemon.species===366) && pokemon.item==="DeepSeaTooth")m-=1;
if((pokemon.species===366) && pokemon.item==="DeepSeaScale")m+=1;
if((pokemon.ability===138 || pokemon.ability===62 || pokemon.ability===95) &&
   pokemon.item==="Flame Orb")m-=1;
if((pokemon.ability===137 || pokemon.ability===38 || pokemon.ability===62 || pokemon.ability===95) &&
   pokemon.item==="Toxic Orb")m-=1;
 }
 //console.log("+1 - "+logabils(abilityaddone)+" "+logmoves(moveaddone))
 //console.log("-1 - "+logabils(abilityminusone)+" "+logmoves(moveminusone))
 //console.log("+1/2 - "+logabils(abilityaddhalf)+" "+logmoves(moveaddhalf))
 //console.log("-1/2 - "+logabils(abilityminushalf)+" "+logmoves(moveminushalf))
 var itemminushalf=["Choice Band","Choice Scarf","Choice Specs",
 "Life Orb","Berry Juice",
 "Cheri Berry", "Chesto Berry", "Pecha Berry", "Rawst Berry", "Aspear Berry",
 "Oran Berry", "Persim Berry", "Lum Berry", "Sitrus Berry", "Figy Berry", "Wiki Berry",
 "Mago Berry", "Aguav Berry", "Iapapa Berry", "Occa Berry", "Passho Berry",
 "Wacan Berry", "Rindo Berry", "Yache Berry", "Chople Berry", "Kebia Berry",
 "Shuca Berry", "Coba Berry", "Payapa Berry", "Tanga Berry", "Charti Berry",
 "Kasib Berry", "Haban Berry", "Colbur Berry", "Babiri Berry", "Chilan Berry",
 "Liechi Berry", "Ganlon Berry", "Salac Berry", "Petaya Berry", "Apicot Berry", "Lansat Berry", "Starf Berry", "Enigma Berry", "Custap Berry",
 "Mental Herb", "Power Herb", "Focus Sash", "Air Balloon", "Red Card", "Absorb Bulb", "Cell Battery", "Eject Button", "Normal Gem",
 "Fighting Gem", "Flying Gem", "Bug Gem", "Ghost Gem", "Steel Gem", "Ground Gem", "Poison Gem", "Rock Gem", "Fire Gem", "Water Gem",
 "Ice Gem", "Electric Gem", "Grass Gem", "Psychic Gem", "Dragon Gem", "Dark Gem"];
 var itemminusone=["Light Clay"];
 var itemaddhalf=["Eviolite","Red Card"];
 if(arrayIndexOf(abilityminushalf,pokemon.ability)>=0)m-=0.5;
 if(arrayIndexOf(abilityminusone,pokemon.ability)>=0)m-=1;
 if(arrayIndexOf(abilityaddhalf,pokemon.ability)>=0)m+=0.5;
 if(arrayIndexOf(abilityaddone,pokemon.ability)>=0)m+=1;
 if(arrayIndexOf(itemminushalf,pokemon.item)>=0)m-=0.5;
 if(arrayIndexOf(itemminusone,pokemon.item)>=0)m-=1;
 if(arrayIndexOf(itemaddhalf,pokemon.item)>=0)m+=0.5;
 var hasmovecount=function(pokemon,arr){
  var ret=0;
  for(var i=0;i<arr.length;i++){
   var found=false;
   for(var j=0;j<arr[i].length;j++){
    if(arrayIndexOf(pokemon.moves,arr[i][j])>=0){found=true; break; }
   }
   if(found)ret+=1;
  }
  return ret;
 };
 m-=0.5*hasmovecount(pokemon,moveminushalf);
 m-=1*hasmovecount(pokemon,moveminusone);
 m+=0.5*hasmovecount(pokemon,moveaddhalf);
 m+=1*hasmovecount(pokemon,moveaddone);
 if(arrayIndexOf(pokemon.moves,278)>=0 ||
    pokemon.ability===139)m+=1; // Harvest and Recycle
 return m-log2(3);
}

function teamStallScore(list){
 "use strict";
var ret=0;
 for(var i=0;i<list.length;i++){
  ret+=stallscore(list[i]);
 }
 return ret/list.length;
}

 function teamFocus(score){
  "use strict";
var log2of3=log2(3);
  if(score>=0 && score<1)return 0; // balanced
  if(score>=-1 && score<0)return 1; // offense
  if(score>=1 && score<log2of3)return 2; // survival
  if(score<-1)return 3; // heavy offense
  if(score>=log2of3)return 4; // heavy survival
 }

var TeamArchetypes=subclass(Object,{
initialize:function(){
 "use strict";
this.archetypes={};
 this.archetypes.batonpass=[function(pkmn){
  return arrayIndexOf(pkmn.moves,226)>=0 && hasanymove(pkmn.moves,[96, 159, 336, 104, 14, 97, 397, 417, 107, 174, 339,
               347, 349, 468, 475, 483, 504, 508, 74, 294, 489, 526,116,164,275,379,392,393]);
 }];
 this.archetypes.fear1=[function(pkmn){
  return (pkmn.ability===156 || hasanymove(pkmn.moves,[229,277]));
 }];
 this.archetypes.fear2=[function(pkmn){
  return (hasanymove(pkmn.moves,[283]) && (pkmn.item==="Focus Sash" || pkmn.ability===5));
 }];
 this.archetypes.rain=[function(pkmn){
  return (pkmn.ability===2) || (pkmn.item==="Damp Rock" && hasanymove(pkmn.moves,[240]));
 }];
 this.archetypes.rainalt=[function(pkmn){
  return hasanymove(pkmn.moves,[240]);
 }];
 this.archetypes.sunalt=[function(pkmn){
  return hasanymove(pkmn.moves,[241]);
 }];
 this.archetypes.hailalt=[function(pkmn){
  return hasanymove(pkmn.moves,[258]);
 }];
 this.archetypes.sandstormalt=[function(pkmn){
  return hasanymove(pkmn.moves,[201]);
 }];
 this.archetypes.rain2=[function(pkmn){
  return pkmn.ability===2 || pkmn.ability===59 || pkmn.ability===44 || pkmn.ability===87 || pkmn.ability===93 ||
     hasanymove(pkmn.moves,[57,56,240,87,542,503,311]);
 }];
 this.archetypes.sun=[function(pkmn){
  return (pkmn.ability===70) || (pkmn.item==="Heat Rock" && hasanymove(pkmn.moves,[241]));
 }];
 this.archetypes.sun2=[function(pkmn){
  return pkmn.ability===70 || pkmn.ability===59 || pkmn.ability===34 || pkmn.ability===102 || pkmn.ability===122 ||
     hasanymove(pkmn.moves,[241,234,235,236,76,52,126,257,7,315,311]);
 }];
 this.archetypes.sandstormextra=[function(pkmn){
  if(pkmn.ability===45)return true;
  if(pkmn.ability===159 || pkmn.ability===8 || pkmn.ability===142 || pkmn.ability===146 || pkmn.ability===98 ||
      hasanymove(pkmn.moves,[201,311]))return true;
  var type=(pokemontypes[pkmn.name]||[0,0]);
  return (type[0]===4||type[1]===4|| // ground
  type[0]===5||type[1]===5|| // rock
  type[0]===8||type[1]===8); // steel
 }];
 this.archetypes.sandstorm=[function(pkmn){
  return (pkmn.ability===45) || (pkmn.item==="Smooth Rock" && hasanymove(pkmn.moves,[201]));
 }];
 this.archetypes.hailextra=[function(pkmn){
  if(pkmn.ability===117)return true;
  if(pkmn.ability===59 || pkmn.ability===81 || pkmn.ability===115 || pkmn.ability===142 || pkmn.ability===98 ||
      hasanymove(pkmn.moves,[258,104,311]))return true;
  var type=(pokemontypes[pkmn.name]||[0,0]);
  return (type[0]===15||type[1]===15); // ice
 }];
 this.archetypes.hail=[function(pkmn){
  return (pkmn.ability===117) || (pkmn.item==="Icy Rock" && hasanymove(pkmn.moves,[258]));
 }];
 this.archetypes.antiweather=[function(pkmn){
  return (pkmn.ability===13||pkmn.ability===76);
 }];
 this.archetypes.uturn=[function(pkmn){
  return (pkmn.item==="Eject Button" || hasanymove(pkmn.moves,[226,369,521]));
 }];
 this.archetypes.gravity=[function(pkmn){
  return (arrayIndexOf(pkmn.moves,356)>=0);
 }];
 this.archetypes.gravity2=[function(pkmn){
  return (arrayIndexOf(pkmn.moves,356)<0) && (hasanymove(pkmn.moves,[21, 25, 56, 121, 47, 79, 95, 142, 320, 464, 123, 441, 517, 192, 134, 154, 198, 125, 407, 12, 32, 90, 329, 328, 463, 238, 444, 529, 155, 66, 48, 186, 77, 139,
    78, 231, 317, 341, 523, 411, 414, 189, 426, 223, 149, 191, 222, 89, 87, 261, 390, 91, 59, 457, 542, 390, 191]));
 }];
 this.archetypes.choice=[function(pkmn){
  return (pkmn.ability!==103 && (pkmn.item==="Choice Band"||pkmn.item==="Choice Scarf"||pkmn.item==="Choice Specs"));
 }];
 this.archetypes.trickroom=[function(pkmn){
  return (arrayIndexOf(pkmn.moves,433)>=0 && arrayIndexOf(pkmn.moves,286)<0);
 }];
 this.archetypes.magnetpull=[function(pkmn){
  return (arrayIndexOf([71,42,23],pkmn.ability)>=0);
 }];
 this.archetypes.dragon=[function(pkmn){
  var type=(pokemontypes[pkmn.name]||[0,0]);
  return (type[0]===16||type[1]===16);
 }];
 this.archetypes.trapper=[function(pkmn){
  return (arrayIndexOf([71,42,23],pkmn.ability)>=0) || (hasanymove(pkmn.moves,[169,212,335]));
 }];
 this.archetypes.trickroom2=[function(pkmn){
  if(arrayIndexOf(pkmn.moves,433)>=0 && arrayIndexOf(pkmn.moves,286)<0)return false;
  if(pkmn.nature>0){
    var nd5=Math.floor((pkmn.nature-1)/5);
    var nm5=Math.floor((pkmn.nature-1)%5);
    if(nd5!==nm5 && nm5===2)return true;
   }
   return false;
 }];
},
hasArchetype:function(pkmn,archetype){
 "use strict";
if(is_array(this.archetypes[archetype])){
  return this.archetypes[archetype][0](pkmn);
 }
 return false;
},
archetypeCount:function(team,archetype){
 "use strict";
var ret=0;
 for(var i=0;i<team.length;i++){
  if(this.hasArchetype(team[i],archetype))ret+=1;
 }
 return ret;
},
getArchetypes:function(pkmn,obj){
 "use strict";
for(var a in this.archetypes){
  if(is_array(this.archetypes[a])){
   if(typeof obj[a]==="undefined")obj[a]=0;
   if(this.hasArchetype(pkmn,a))obj[a]+=1;
  }
 }
}
});

function adjustForHiddenPower(ivs,type,evs,isgen3){
          "use strict";
          var k=0;
if(!isgen3){
           if(type>=1 && type<=16){
            type-=1;
            ivs[1]&=~3; // clear last 2 bits of Attack DV
            ivs[1]|=((type>>2)&3); // set last 2 bits of Attack DV
            ivs[2]&=~3; // clear last 2 bits of Defense DV
            ivs[2]|=(type&3); // set last 2 bits of Defense DV   
           }
          } else {
            var hpower=hiddenpowers(type);
            //console.log(type)
            //console.log(hpower)
            var stats=[0,1,2,4,5,3];
            var bestindex=-1;
            var bestval=0;
            for(var j=0;j<hpower.length;j++){
             var strikes=0;
             for(k=0;k<6;k++){
               if(hpower[j][stats[k]]===0 && evs[k]>0){
                 strikes+=1;
               }
             }
             if(bestindex<0 || strikes<=bestval){
              bestindex=j; bestval=strikes;
             }
            }
            for(k=0;k<6;k++){
               if(hpower[bestindex][stats[k]]===0) ivs[k]&=~1;// clear last bit of IV
               else ivs[k]|=1;// set last bit of IV
            }
          }
}

function shouldPrintIVs(pokemon){
 "use strict";
 var myivs=null;
if(pokemon.ivs===null || pokemon.ivs.length===0)return false;
 if(pokemon.hptype){
  var hptype=getTypeForName(pokemon.hptype);
  if(hptype<0)return true;
  if(pokemon.ability && pokemon.ability>0 && pokemon.nature && pokemon.nature>0){
   myivs=[31,31,31,31,31,31];
   adjustForHiddenPower(myivs,hptype,pokemon.evs,true);
  } else {
   myivs=[15,15,15,15,15,15];
   adjustForHiddenPower(myivs,hptype,pokemon.evs,false);
  }
  for(var i=0;i<6;i++){
   if(myivs[i]!==pokemon.ivs[i]){
    return true;
   }
  }
  return false;
 }
 return true;
}

function teamtype(pkmnlist){
 "http://www.smogon.com/forums/showthread.php?t=3470954";
 "use strict";
var team=[];
 if(isWeatherTeam(pkmnlist,"Drizzle","Rain Dance","Damp Rock"))team.push("Rain");
 if(isWeatherTeam(pkmnlist,"Drought","Sunny Day","Heat Rock"))team.push("Sun");
 if(isWeatherTeam(pkmnlist,"Sand Stream","Sandstorm","Smooth Rock"))team.push("Sandstorm");
 if(isWeatherTeam(pkmnlist,"Snow Warning","Hail","Icy Rock"))team.push("Hail");
 var dragon=0;
 var magnetpull=0;
 var choice=0;
 var trapper=0;
 var trickroom=0,trickroom2=0;
 var batonpass=0;
 var uturn=0;
 var gravity=0,gravity2=0;
 var fear=0,fear2=0;
 var totalstall=0;
 var archetype={};
 var teamArchetypes=new TeamArchetypes();
 for(var i=0;i<pkmnlist.length;i++){
  var pkmn=pkmnlist[i];
  totalstall+=stallscore(pkmn);
  teamArchetypes.getArchetypes(pkmn,archetype);
 }
 totalstall/=pkmnlist.length;
 if(archetype.batonpass>=2)team.push("Baton Pass");
 if(archetype.trickroom>=2 && archetype.trickroom2>=2)team.push("Trick Room");
 if(archetype.gravity>=2 && archetype.gravity2>=2)team.push("Gravity");
 if(archetype.uturn>=3)team.push("U-turn");
 if(archetype.magnetpull>=1 && archetype.dragon>=2)team.push("Dragons/Magnet Pull");
 if(archetype.trapper>=3)team.push("Trapper");
 if(archetype.fear>=1 && archetype.fear2>=2)team.push("F.E.A.R.");
 if(archetype.choice>=4)team.push("Choice");
 var focus=teamFocus(totalstall);
 //console.log([focus,totalstall])
 team.push([
   sprintf("Balanced (%0.2f)",totalstall),
   sprintf("Prefers Offense (%0.2f)",totalstall),
   sprintf("Prefers Survival (%0.2f)",totalstall),
   sprintf("Heavy Focus on Offense (%0.2f)",totalstall),
   sprintf("Heavy Focus on Survival (%0.2f)",totalstall)][focus]);
 return team.join(", ");
}
function pokemonToString(pkmn,compat){
 "use strict";
if(!pkmn)return "";
 var natures=["Hardy","Lonely","Brave","Adamant","Naughty",
"Bold","Docile","Relaxed","Impish","Lax","Timid","Hasty","Serious",
"Jolly","Naive","Modest","Mild","Quiet","Bashful","Rash","Calm",
"Gentle","Sassy","Careful","Quirky"];
 var ret="";
 var havename=false;
 if("name" in pkmn && pkmn.name){
  havename=true;
  var name=getImportableName(getNameOfPokemon(pkmn.name));
  if(pkmn.nickname && pkmn.nickname.length>0 && pkmn.nickname!==name){
   ret+=pkmn.nickname+" ("+name+")";
  } else {
   ret+=name;
  }
  if(pkmn.gender>0){
   if(pkmn.gender===1)ret+=" (M)";
   if(pkmn.gender===2)ret+=" (F)";
  }
  if(pkmn.item){
   ret+=" @ "+pkmn.item;
  }
  ret+="\n";
 }
 if(pkmn.ability){
  ret+="Trait: "+abilitynames[pkmn.ability]+"\n";
 }
 if(!compat){
  if(pkmn.level!==100){
   if(pkmn.level<1)pkmn.level=1;
   ret+="Level: "+pkmn.level+"\n";
  }
  if(pkmn.shiny===1){
   ret+="Shiny: Yes\n";
  }
  if(pkmn.shiny===2){
   ret+="Shiny: No\n";
  }
 }
 var evs=[];
 var ivs=[];
 var evkinds=["HP","Atk","Def","SAtk","SDef","Spd"];
 for(var i=0;i<pkmn.evs.length;i++){
  if(pkmn.evs[i]>0)evs.push(pkmn.evs[i]+" "+evkinds[i]);
  var maxiv=(pkmn.ability || pkmn.nature!==null || numberToIndex(pkmn.name)>251) ? 31 : 15;
  if(pkmn.ivs[i]!==maxiv && pkmn.ivs[i]!==31)ivs.push(pkmn.ivs[i]+" "+evkinds[i]);
 }
 if(evs.length>0 && havename){
  ret+="EVs: "+evs.join(" / ")+"\n";
 }
 if(pkmn.nature!==null && pkmn.nature>0){
  ret+=natures[pkmn.nature-1] +" Nature\n";
 }
 if(!compat){
  if(havename && ivs.length>0 && shouldPrintIVs(pkmn)){
   ret+="IVs: "+ivs.join(" / ")+"\n";
  }
 }
 for(i=0;i<pkmn.moves.length;i++){
  var mvname=getNameOfMove(pkmn.moves[i]);
  if(pkmn.moves[i]===237 && "hptype" in pkmn && pkmn.hptype && pkmn.hptype.length>0){
    mvname+=" ["+pkmn.hptype+"]";
  }
  ret+="- "+mvname+"\n";
 }
 return ret;
}

function clonePokemon(pokemon){
 "use strict";
var ret={};
 ret.shiny=0;
 ret.level=pokemon.level;
 ret.nickname=pokemon.nickname;
 ret.name=pokemon.name;
 ret.item=pokemon.item;
 ret.ability=pokemon.ability;
 ret.ivs=cloneArray(pokemon.ivs);
 ret.evs=cloneArray(pokemon.evs);
 ret.gender=pokemon.gender;
 ret.nature=pokemon.nature;
 ret.moves=cloneArray(pokemon.moves);
 ret.hptype=pokemon.hptype;
 return ret;
}

function blankPokemon(){
 "use strict";
var ret={};
 ret.level=100;
 ret.nickname=null;
 ret.name=null;
 ret.item=null;
 ret.ability=null;
 ret.ivs=[31,31,31,31,31,31];
 ret.evs=[0,0,0,0,0,0];
 ret.gender=0;
 ret.nature=null;
 ret.moves=[];
 ret.hptype=null;
 return ret;
}


function parsePokemon(str){
 "use strict";
var lines=str.split(/[ \t]*\r?\n/);
 lines=trimandcompactstrings(lines);
 var rgex=null;
 var rets=[];
 var j=0;
 var evs=null;
 var evvalue=0;
 var index=0;
 var e=null;
 rgex=null;
    var statname=function(e2){
     if(e2==="Spd")return 5;
     if(e2==="SpD")return 4;
     e2=e2.toLowerCase();
     if(e2==="hp")return 0;
     if(e2==="attack" || e2==="att" || e2==="atk")return 1;
     if(e2==="defense" || e2==="defence" || e2==="def")return 2;
     if(e2==="speed" || e2==="spe" || e2==="spd")return 5;
     if(e2==="spatk" || e2==="satk" || e2==="satt" || e2==="spa" || e2.match(/special\s*attack/))return 3;
     if(e2==="spdef" || e2==="sdef" || e2.match(/special\s*defen[sc]e/))return 4;
     return -1;
    };
 while(index<lines.length){
   var ret={};
   ret.evs=[0,0,0,0,0,0];
   while(index<lines.length){
     if(lines[index].length>0)break; index++;
   }
   if(index>=lines.length)break;
   var line=lines[index];
   ret.level=100;
   ret.name=null;
   ret.gender=0;
   ret.ability=null;
   ret.nature=0;
   ret.nickname=null;
   ret.item=null;
   //console.log([line,index,lines.length])
   while((line!==null && typeof line!=="undefined") && line.indexOf("(")<0 &&line.indexOf("@")<0 && index<lines.length){
    line=line.replace(/^\s+|\s+$/g,"");
    if(line.length===0){
      index++;
      line=lines[index];
    } else {
      var pokename=getPokemonForName(line);
      if(pokename && pokename>0){
        ret.name=pokename;
        ret.nickname=line;
        break;
      }
      index++;
      line=lines[index];
    }
   }
   if(index>=lines.length)break;
   //console.log(line)
   if(ret.name===null){
    e=null;
    rgex=/\s*@\s*([^@]*)$/;
    if((e=rgex.exec(line))!==null){
     var item=e[1].replace(/\s*\/.*$/,""); // ignore slash and everything after it
     ret.item=(item==="(No Item)") ? "" : item;
     line=line.replace(rgex,"");
    }
    //console.log(ret.item)
    if(/\s*\(\M\)\s*$/.test(line)){
     ret.gender=1;
     line=line.replace(/\s*\(\M\)\s*$/,"");
    } else if(/\s*\(\F\)\s*$/.test(line)){
     ret.gender=2;
     line=line.replace(/\s*\(\F\)\s*$/,"");
    }
    rgex=/\s*\(([^\)]+)\)\s*$/;
    if((e=rgex.exec(line))!==null){
     ret.name=getPokemonForName(e[1]);
     line=line.replace(rgex,"");
    }
    line=line.replace(/\s+$/,"");
    ret.nickname=line;
   }
   //console.log([ret.nickname,ret.name,ret.item])
   ret.evs=[0,0,0,0,0,0];
   ret.shiny=0;
   ret.ivs=[31,31,31,31,31,31];
   var haveev=false;
   var haveiv=false;
   if(ret.item && ret.item.toUpperCase()==="LEFTIES"){
    ret.item="Leftovers";
   }
   if(!ret.name)ret.name=getPokemonForName(ret.nickname);
   var isgen3=numberToIndex(ret.name)>251;
   var moves=[];
   index++;
   for(;index<lines.length;index++){
    if(lines[index].length===0)break;
    e=/^(?:Trait|Ability)\s*\:\s*(.+)/i.exec(lines[index]);
    if(e){
      ret.ability=getAbilityForName(e[1]);
      isgen3=true;
    }
    var statparseregex=/^(\d+)\s*(HP|hp|Atk|att|Def|Spd(?:ef)?|Spa(?:tk)?|Special\s*(Attack|Defen[sc]e)|Spe\b|Speed|Attack|Defen[sc]e|SAt[kt]|SDef)/i;
    e=(/^EV\'?s\s*\:\s*(.+)/i).exec(lines[index]);
    if(e){
      evs=e[1].split(/\s*\/\s*/);
      for(j=0;j<evs.length;j++){
        e=statparseregex.exec(evs[j]);
        if(e){
          evvalue=parseInt(e[1],10);// will parse integer even if rest of string isn't a number
          ret.evs[statname(e[2])]=Math.min(255,Math.max(evvalue,0));
          haveev=true;
        }
      }
     }
     if(!haveev && (e=(/^(\d+\s+\S+\s*\/\s*\d+\s+\S+.*)/).exec(lines[index]))!==null){
      evs=e[1].split(/\s*\/\s*/);
      for(j=0;j<evs.length;j++){
        e=statparseregex.exec(evs[j]);
        if(e){
          evvalue=parseInt(e[1],10);// will parse integer even if rest of string isn't a number
          ret.evs[statname(e[2])]=Math.min(255,Math.max(evvalue,0));
          haveev=true;
        }
      }
     }
    e=/^Shiny\s*\:\s*(Yes|No)\s*/i.exec(lines[index]);
    if(e){
     if(e[1].toUpperCase()==="YES"){
      ret.shiny=1;
     }
     if(e[1].toUpperCase()==="NO"){
      ret.shiny=2;
     }
    }
    e=/^Level\s*\:\s*(\d+)\s*/i.exec(lines[index]);
    if(e){
     ret.level=parseInt(e[1], 10);
     if(ret.level<1)ret.level=1;
     if(ret.level>100)ret.level=100;
    }
    e=/^IV\'?s\s*\:\s*(.+)/i.exec(lines[index]);
    if(e){
      evs=e[1].split(/\s*\/\s*/);
      var ivmax=31;
      for(j=0;j<evs.length;j++){
        e=statparseregex.exec(evs[j]);
        if(e){
          evvalue=parseInt(e[1],10);// will parse integer even if rest of string isn't a number
          ret.ivs[statname(e[2])]=Math.min(ivmax,Math.max(evvalue,0));
        }
      }
     }
     e=/^(\S+)\s+Nature(\s|$)/i.exec(lines[index]);
     if(e){
       ret.nature=getNatureForName(e[1]);
     } else if((e=/^(\S+)\s+\([\+\-](at|hp|de|sp|sat|sdef)/i.exec(lines[index]))!==null){
        ret.nature=getNatureForName(e[1]);
     } else if((e=/^Nature\:\s*(\S+)/i.exec(lines[index]))!==null){
         ret.nature=getNatureForName(e[1]);
     } else if(getNatureForName(lines[index])>0){
         ret.nature=getNatureForName(lines[index]);
     } else if(!ret.ability && getAbilityForName(lines[index])>0){
         ret.ability=getAbilityForName(lines[index]);
     }
     if(ret.nature && ret.nature>0)isgen3=true;
     e=/^[-~]\s*([^\/\n]+)/.exec(lines[index]); // ignore moves after the slash
     if(e && moves.length<4){
       var hptype="";
       var movetext=e[1].replace(/\s+$/,"");
       rgex=/\s*\[(\S+)\]\s*$/;
       if(movetext.match(/^Hidden Power\s+/)){
         movetext=movetext.replace(/^Hidden Power\s+(\w+)/,"Hidden Power [$1]");
         movetext=movetext.replace(/^Hidden Power\s+\(\s*([^\)\s]+)\s*\)/,"Hidden Power [$1]");
       }
       if((e=rgex.exec(movetext))){
          ret.hptype=e[1];
          var type=getTypeForName(ret.hptype);
          adjustForHiddenPower(ret.ivs,type,ret.evs,isgen3);
          movetext=movetext.replace(rgex,"");
       }
       var move=getMoveForName(movetext);
       if(move>0)moves.push(move);
      }
      if(moves.length===4){
       index++;break;
      }
    }
    ret.moves=moves;
    fixEVTotal(ret.evs);
    rets.push(ret);
 }
 return rets;
}

function scrollToElement(e){
 "use strict";
if(typeof getPageY==="undefined")return;
 var pageY=getPageY(e);
 var viewport=getViewport();
 var scrollY=viewport.top;
 var scrollX=viewport.left;
 var scrollBottom=scrollY+viewport.height;
 if(pageY<scrollY || pageY>scrollBottom){
   window.scrollTo(scrollX,pageY);
 }
}

function log2(x){
 "use strict";
return Math.log(x)/Math.log(2);
}

function getStats(pkmn,generation){
 "use strict";
var bases=basestats[pkmn.name];
 if(generation>=3){
 var pvalues=[100,100,100,100,100];
 if(pkmn.nature!==0){
  var nd5=Math.floor((pkmn.nature-1)/5);
  var nm5=Math.floor((pkmn.nature-1)%5);
  if(nd5!==nm5){
   pvalues[nd5]=110;
   pvalues[nm5]=90;
  }
 }
 return [advCalcHP(bases[0],pkmn.level,pkmn.ivs[0],pkmn.evs[0]),
            advCalcStat(bases[1],pkmn.level,pkmn.ivs[1],pkmn.evs[1],pvalues[0]),
            advCalcStat(bases[2],pkmn.level,pkmn.ivs[2],pkmn.evs[2],pvalues[1]),
            advCalcStat(bases[4],pkmn.level,pkmn.ivs[3],pkmn.evs[3],pvalues[3]),
            advCalcStat(bases[5],pkmn.level,pkmn.ivs[4],pkmn.evs[4],pvalues[4]),
            advCalcStat(bases[3],pkmn.level,pkmn.ivs[5],pkmn.evs[5],pvalues[2])];
 } else if(generation===2){
 return [gsCalcHP(bases[0],pkmn.level,pkmn.ivs[0],0xffff),
            gsCalcStat(bases[1],pkmn.level,pkmn.ivs[1],0xffff),
            gsCalcStat(bases[2],pkmn.level,pkmn.ivs[2],0xffff),
            gsCalcStat(bases[4],pkmn.level,pkmn.ivs[3],0xffff),
            gsCalcStat(bases[5],pkmn.level,pkmn.ivs[4],0xffff),
            gsCalcStat(bases[3],pkmn.level,pkmn.ivs[5],0xffff)];
 } else {
 return [gsCalcHP(bases[0],pkmn.level,pkmn.ivs[0],0xffff),
            gsCalcStat(bases[1],pkmn.level,pkmn.ivs[1],0xffff),
            gsCalcStat(bases[2],pkmn.level,pkmn.ivs[2],0xffff),
            gsCalcStat(basespecial[pkmn.name],pkmn.level,pkmn.ivs[3],0xffff),
            gsCalcStat(basespecial[pkmn.name],pkmn.level,pkmn.ivs[3],0xffff),
            gsCalcStat(bases[3],pkmn.level,pkmn.ivs[5],0xffff)];
 }
}

function ispkmnlegal(pkmn,gen){
 "use strict";
if((gen===null || typeof gen==="undefined"))gen=GEN_LASTGENERATION;
 if(!pkmn || !("name" in pkmn) || !pkmn.name)return false;
 var generation=GEN_LASTGENERATION;
 if(pkmn.ability===null && pkmn.item===null && pkmn.name<=151 && pkmn.gender===0)generation=1;
 if(pkmn.ability===null && pkmn.item!==null && pkmn.name<=251)generation=2;
 if(!isNaN(gen)){
  generation=gen;
  if(generation<1)generation=1;
  if(generation>GEN_LASTGENERATION)generation=GEN_LASTGENERATION;
 }
 var hiddenextra=false;
 if(pkmn.ability && generation>=3){
  hiddenextra=(generation>=5 && hiddenabilities[pkmn.name]===pkmn.ability &&
               arrayIndexOf(usualabilities[pkmn.name],pkmn.ability)<0) ? " (Hidden Ability)" : "";
  if(!islegalability(pkmn.name,pkmn.ability,generation))return false;
 }
 var parameters=hash();
 parameters.maxgeneration=Math.max(2,generation);
 if(generation>=5 && hiddenextra){
  parameters.mingeneration=5;
 }
 var moves=[];
 var m=pkmn.moves[0]||0;if(m>0)moves.push(m);
 m=pkmn.moves[1]||0;if(m>0)moves.push(m);
 m=pkmn.moves[2]||0;if(m>0)moves.push(m);
 m=pkmn.moves[3]||0;if(m>0)moves.push(m);
 return isLegalCombination(pkmn.name,moves,pkmn.level,false,
   parameters.maxgeneration,parameters.mingeneration);
}

function ishiddenability(name,ability,generation){
  "use strict";
return (generation>=5 && hiddenabilities[name]===ability &&
     arrayIndexOf(usualabilities[name],ability)<0 && islegalability(name,ability,generation));
}
function islegalability(name,ability,generation){
  "use strict";
var islegal=true;
  if(generation<3)return true;
  var usualabil=usualabilities[name];
  if(generation===3){
   islegal=arrayIndexOf(usualabil,ability)>=0 && ability<=76;
  } else if(generation===4){
   islegal=arrayIndexOf(usualabil,ability)>=0;
  } else {
   if(name===754 && ability===163)return true; // White Kyurem with Turboblaze
   if(name===753 && ability===164)return true; // Black Kyurem with Teravolt
   if(numberToIndex(name)===645 && ability===22)return true; // Landorus with Intimidate
   if(numberToIndex(name)===642 && ability===10)return true; // Thundurus with Volt Absorb
   if(numberToIndex(name)===641 && ability===144)return true; // Tornadus with Regenerator
   islegal=arrayIndexOf(usualabil,ability)>=0 || hiddenabilities[name]===ability;
  }
  return islegal;
}

function analyzeteam(text,gen){
 "use strict";
var pkmnlist=parsePokemon(text);
 var result="";
 var naturemark=function(nd,nm,s){
   if(nd!==nm && s===nd)return "[+]";
   if(nd!==nm && s===nm)return "[-]";
   return "";
 };
 var generation=0;
 var totalcoverage={};
 var totalpokemon=0;
 if(pkmnlist.length>=3){
  result+="<p><b><a href='http://www.smogon.com/forums/showthread.php?t=3470954' target='_blank'>Team Strategy</a>:</b> "+teamtype(pkmnlist)+"</b>";
 }
 for(var i=0;i<pkmnlist.length;i++){
 var pkmn=pkmnlist[i];
 if(!pkmn || !("name" in pkmn) || !pkmn.name)continue;
 generation=GEN_LASTGENERATION;
 if((pkmn.ability===null || pkmn.ability===0) && pkmn.item===null && pkmn.name<=151 && pkmn.gender===0)generation=1;
 if((pkmn.ability===null || pkmn.ability===0) && pkmn.item!==null && pkmn.name<=251)generation=2;
 if(!isNaN(gen)){
  generation=gen;
  if(generation<1)generation=1;
  if(generation>GEN_LASTGENERATION)generation=GEN_LASTGENERATION;
 }
 //console.log([pkmn.nickname,pkmn.ability,generation])
 totalpokemon+=1;
 addcoverage(totalcoverage,pkmn.name,pkmn.ability,generation);
 //console.log(totalcoverage.resist.join(","))
 result+="<h"+"3><a href='/dex/?number="+numberToIndex(pkmn.name)+"'>"+
   getNameOfPokemon(pkmn.name)+"</a>"/*+" ["+pkmn.name+"]"*/+"</h3>";
 if(!isValidPokemonMoveGeneration(pkmn.name,1,generation)){
   result+="<p>Doesn't exist in this generation.</p>";
   continue;
 }
 result+="<ul>";
 var nature=pkmn.nature||0;
 result+="<li>Level: "+pkmn.level+"</li>";
 if(pkmn.item){
  result+="<li>Item: "+pkmn.item+"</li>";
 }
 var hiddenextra=false;
 if(pkmn.ability && generation>=3){
  //console.log([pkmn.ability,hiddenabilities[pkmn.name]])
  hiddenextra=(generation>=5 && hiddenabilities[pkmn.name]===pkmn.ability &&
               arrayIndexOf(usualabilities[pkmn.name],pkmn.ability)<0) ? " (Hidden Ability)" : "";
  if(islegalability(pkmn.name,pkmn.ability,generation)){
   result+="<li>Ability: "+abilitynames[pkmn.ability]+hiddenextra+"</li>";
  } else {
   result+="<li>Ability: <span style='color:red;'>"+abilitynames[pkmn.ability]+hiddenextra+" (impossible)</span></li>";
  }
 }
 if(typeof pkmn.nature!=="undefined" && pkmn.nature){
    var natures=["Hardy","Lonely","Brave","Adamant","Naughty",
"Bold","Docile","Relaxed","Impish","Lax","Timid","Hasty","Serious",
"Jolly","Naive","Modest","Mild","Quiet","Bashful","Rash","Calm",
"Gentle","Sassy","Careful","Quirky"];
  result+="<li>Nature: "+natures[pkmn.nature-1]+"</li>";
 }
 var level=pkmn.level;
 var bases=basestats[pkmn.name];
 var stats=getStats(pkmn,generation);
 if(generation<=2){
 result+="<li>HP: "+sprintf("%d",stats[0])+"</li>";
 result+="<li>Attack: "+sprintf("%d",stats[1])+"</li>";
 result+="<li>Defense: "+sprintf("%d",stats[2])+"</li>";
 if(generation===2){
 result+="<li>Sp. Atk: "+sprintf("%d",stats[3])+"</li>";
 result+="<li>Sp. Def: "+sprintf("%d",stats[4])+"</li>";
 }
 result+="<li>Speed: "+sprintf("%d",stats[5])+"</li>";
 if(generation===1){
 result+="<li>Special: "+sprintf("%d",stats[3])+"</li>";
 }
 } else {
 var nd=(pkmn.nature===0) ? 0 : Math.floor((nature-1)/5);
 var nm=(pkmn.nature===0) ? 0 : Math.floor((nature-1)%5);
 result+="<li>"+sprintf("HP: %d (base: %d)",stats[0],pkmn.evs[0])+"</li>";
 result+="<li>"+sprintf("%sAttack: %d (base: %d)",naturemark(nd,nm,0),stats[1],pkmn.evs[1])+"</li>";
 result+="<li>"+sprintf("%sDefense: %d (base: %d)",naturemark(nd,nm,1),stats[2],pkmn.evs[2])+"</li>";
 result+="<li>"+sprintf("%sSp. Atk: %d (base: %d)",naturemark(nd,nm,3),stats[3],pkmn.evs[3])+"</li>";
 result+="<li>"+sprintf("%sSp. Def: %d (base: %d)",naturemark(nd,nm,4),stats[4],pkmn.evs[4])+"</li>";
 result+="<li>"+sprintf("%sSpeed: %d (base: %d)",naturemark(nd,nm,2),stats[5],pkmn.evs[5])+"</li>";
 }
 var stall=stallscore(pkmn);
 result+="<li><a href='http://pokemetrics.wordpress.com/2012/08/16/measuring-stall-2/' target='_blank'>Stall Factor</a>: "+
   sprintf("%.02f %s",stall,(stall<=0 ? "(prefers offense)" : "(prefers stall tactics)"))+"</li>";
 result+="</ul>";
 result+="<p><b>Moves</b></p>";
 var parameters=hash();
 parameters.maxgeneration=Math.max(2,generation);
 if(generation>=5 && hiddenextra){
  parameters.mingeneration=5;
 }
 result += movechkex2(pkmn.name,
  pkmn.moves[0]||0,
  pkmn.moves[1]||0,
  pkmn.moves[2]||0,
  pkmn.moves[3]||0,pkmn.level,parameters);
 }
 if(totalpokemon>0){
  var typenames=["Normal","Fighting","Flying","Poison","Ground","Rock",
     "Bug","Ghost","Steel","Fire","Water","Grass","Electric","Psychic",
     "Ice","Dragon","Dark"];
  var coveragehtml="<h"+"3>Type Coverage</h3><p>Overall coverage for each attack type. The higher "+
   "the score, the better the type coverage.</p><table summary='No summary available.'><tr><th>Attack Type</th><th>Score</th><th>Weak</th><th>Resist</th><th>Immune</th></tr>";
  for(i=0;i<typenames.length;i++){
    if(generation===1 && (i===8 || i===16))continue;
    coveragehtml+="<tr><td>"+typenames[i]+"</td><td>"+totalcoverage.score[i]+
     "</td><td>"+totalcoverage.weak[i]+
     "</td><td>"+totalcoverage.resist[i]+
     "</td><td>"+totalcoverage.immune[i]+
     "</td></tr>";
  }
  result+=coveragehtml+"</table>";
 }
 return result;
}

function movechk2(){
 "use strict";
var result=document.getElementById("movechkresult");
 if(getActiveTab()===2){
  movechk();
  scrollToElement(document.getElementById("form"));
  return;
 }
 var form=document.getElementById("form");
 if(form.pokemontext.value===""){
  scrollToElement(form);
  return;
 }
 scrollToElement(form);
 result.innerHTML=analyzeteam(form.pokemontext.value,radio(form.gen));
 writeFragment({"pokemon":form.pokemontext.value,"gen":radio(form.gen)},"&");
 result.innerHTML+="<form><p>Permalink: <input type='text' value=\""+document.location.href.replace("\"","&quot;")+"\"/></p></form>";
}