/* global arrayIndexOf, canLearnMoveEggGeneration, canLearnMoveNonEggGeneration, compat, console, genders, getMoveStatus, isLegalCombination, isSketchableMove, isValidPokemonMoveGeneration, isdbg, memory_get_usage, microtime, minimumlevels, movechkex, movechkex2, movelink, movenames, nextForms, phppkmnlink, pokemonnames, previousForms, sprintf, time, writeFragment, writeInheritanceChains, writemove, writemove2 */

//!NOPHP

function INTL(o){
 "use strict";
return o;
}

// Allows the definition of classes.
// 'otherClass' specifies the class's superclass
// (top level classes should specify Object as the superclass).
// 'newMembers' identifies the class's member methods.
// The method 'initialize' in 'newMembers' specifies the object's
// constructor.  Members with the same name in the subclass
// are overridden.
function subclass(otherClass,newMembers){
 "use strict";
var func=function(){
  // call the initialize method (constructor)
  this.initialize.apply(this,arguments);
 };
 // Existing members
 for(var i in otherClass.prototype){
  func.prototype[i]=otherClass.prototype[i];
 }
 // Overridden or new members
 for(i in newMembers){
  func.prototype[i]=newMembers[i];
 }
 // Add empty initialize if doesn't exist
 if(!func.prototype.initialize){
  func.prototype.initialize=function(){};
 }
 func.prototype.constructor=func;
 return func;
}
function echo(x){
 "use strict";
if(window.console)window.console.log(x);
}
function newClass(m){
 "use strict";
return subclass(Object,m);
}
function concat(){
 "use strict";
var ret="";
 for(var i=0;i<arguments.length;i++){
  ret+=arguments[i];
 }
 return ret;
}
function count(x){
 "use strict";
if((x===null || typeof x==="undefined"))return 0;
 if(x.constructor===Array)
  return x.length;
 return 0;
}
function intval(x){
 "use strict";
return Math.floor(x);
}
function strlen(x){
 "use strict";
return x ? x.length : 0;
}
function isset(x){
 "use strict";
return x!==null && typeof x!=="undefined";
}
function floor(x){
 "use strict";
return Math.floor(x);
}
function substr(x,a,b){
 "use strict";
return x ? x.substr(a,(b!==null && typeof b!=="undefined") ? b : (x.length-a)) : "";
}
function usort(arr,func){
 "use strict";
return arr.sort(func);
}
function implode(delim,arr){
 "use strict";
return arr.join(delim);
}
function strpos(a,b){
 "use strict";
var io=a.indexOf(b);
 return io<0 ? false : io;
}
function pushMultiple(arr){
 "use strict";
for(var i=1;i<arguments.length;i++){
  arr.push(arguments[i]);
 }
}
function array_push(arr,item){
 "use strict";
if(arr)
 arr.push(item);
}
function array_join(arr,item){
 "use strict";
arr.join(item);
}
function is_array(arr){
 "use strict";
return (arr && arr.constructor===Array);
}
function hash(){
 "use strict";
return {};
}
function array(){
 "use strict";
var ret=[];
 for(var i=0;i<arguments.length;i++){
  ret.push(arguments[i]);
 }
 return ret;
}
function cloneArray(arr){
 "use strict";
var ret=[];
 for(var i=0;i<arr.length;i++){
  ret.push(arr[i]);
 }
 return ret;
}
function strcmp(a,b){
 "use strict";
if(a===b)return 0;
 if(a<b)return -1;
 return 1;
}
function explode(delim,str){
 "use strict";
return str.split(delim);
}
function preg_replace(re,str,input){
 "use strict";
return input.replace(eval(re),str);
}
function preg_match(re,str,matches){
 "use strict";
var ret=eval(re).exec(str);
 if(!ret){
  if(matches)matches.length=0;
  return false;
 }
 if(matches){
  matches.length=0;
  for(var i=0;i<ret.length;i++){
   matches.push(ret[i]);
  }
 }
 return true;
}

//!ENDNOPHP

//////////////////////////////////////////////

//!NOPHP

function dbgecho(x){}

function getMoveCount(){
 "use strict";
return movenames.length-1;
}

function getMachineArray(m){
 "use strict";
return m;
}

function getNameOfPokemon(move){
 "use strict";
return pokemonnames[move];
}

function getNameOfMove(move){
 "use strict";
return movenames[move];
}

function getLevelUpMoves(a,poke){
 "use strict";
if(!a)return [];
 return a[poke];
}

function getLearnedMoves(a,poke){
 "use strict";
if(!a)return [];
 return a[poke];
}

function getLearnedMachines(a,poke){
 "use strict";
if(!a)return [];
 return a[poke];
}

//////

function radio(x){
 "use strict";
for(var i=0;i<x.length;i++){
  if(x[i].checked)return parseInt(x[i].value, 10);
 }
 return 0;
}

//!ENDNOPHP

//////////////////////////////////////////////


/*c*/var LS_LEVEL=0;
/*c*/var LS_TM=1;
/*c*/var LS_HM=2;
/*c*/var LS_EGGMOVE=3;
/*c*/var LS_MOVETUTOR=4;
/*c*/var LS_MOVERELEARNER=5;
/*c*/var LS_EVENT=6;
/*c*/var LS_SKETCH=7;
/*c*/var LS_SHEDINJA=8;
/*c*/var LS_VOLTTACKLE=9;
/*c*/var LS_ROTOM=10;
/*c*/var LS_XDPURIFY=11;
/*c*/var LS_LEVELWHENBRED=12;
/*c*/var LS_XDMOVETUTOR=13;
/*c*/var LS_MOVETUTOREX=14;
/*c*/var LS_MOVERELEARNERGS=15;

/*c*/var MS_EGG=1;
/*c*/var MS_NONEGG=2;
/*c*/var MS_EVENT=4;
/*c*/var MS_SHEDINJA=8;

/*c*/var GEN_LASTGENERATION=5;

/*c*/var GAME_REDBLUE=0;
/*c*/var GAME_YELLOW=1;
/*c*/var GAME_GOLDSILVER=2;
/*c*/var GAME_CRYSTAL=3;
/*c*/var GAME_RUBYSAPPHIRE=4;
/*c*/var GAME_FIRERED=5;
/*c*/var GAME_LEAFGREEN=6;
/*c*/var GAME_EMERALD=7;
/*c*/var GAME_DIAMONDPEARL=8;
/*c*/var GAME_PLATINUM=9;
/*c*/var GAME_HGSS=10;
/*c*/var GAME_BLACKWHITE=11;
/*c*/var GAME_BLACKWHITE2=12;
/*c*/var G2FIRST=GAME_GOLDSILVER;
/*c*/var G2LAST=GAME_CRYSTAL;
/*c*/var G3FIRST=GAME_RUBYSAPPHIRE;
/*c*/var G3LAST=GAME_EMERALD;
/*c*/var G4FIRST=GAME_DIAMONDPEARL;
/*c*/var G4LAST=GAME_HGSS;
/*c*/var G5FIRST=GAME_BLACKWHITE;
/*c*/var G5LAST=GAME_BLACKWHITE2;
/*c*/var GAMELAST=G5LAST;


/*c*/var GC_LASTPOKEMON=649;
/*c*/var GC_DEOXYSA=GC_LASTPOKEMON+1;
/*c*/var GC_DEOXYSD=GC_LASTPOKEMON+2;
/*c*/var GC_DEOXYSS=GC_LASTPOKEMON+3;
/*c*/var GC_WORMADAMS=GC_LASTPOKEMON+4;
/*c*/var GC_WORMADAMT=GC_LASTPOKEMON+5;
/*c*/var GC_SHAYMINS=GC_LASTPOKEMON+6;
/*c*/var GC_GIRATINAO=GC_LASTPOKEMON+7;
/*c*/var GC_ROTOMH=GC_LASTPOKEMON+8;
/*c*/var GC_ROTOMW=GC_LASTPOKEMON+9;
/*c*/var GC_ROTOMFROST=GC_LASTPOKEMON+10;
/*c*/var GC_ROTOMFAN=GC_LASTPOKEMON+11;
/*c*/var GC_ROTOMM=GC_LASTPOKEMON+12;
/*c*/var GC_CASTFORMSUNNY=GC_LASTPOKEMON+13;
/*c*/var GC_CASTFORMRAINY=GC_LASTPOKEMON+14;
/*c*/var GC_CASTFORMSNOWY=GC_LASTPOKEMON+15;
/*c*/var GC_BASCULINB=GC_LASTPOKEMON+16;
/*c*/var GC_DARMANITANZ=GC_LASTPOKEMON+17;
/*c*/var GC_MELOETTAP=GC_LASTPOKEMON+18;

var movecheckerforms=array(
        386,386,386,413,413,
    492,487,479,479,
    479,479,479,351,351,
    351,550,555,488,386,492,
    413,487,479,351,550,
    555,488,412,412,412,
    421,421,585,585,585,
    585,586,586,586,586,172,
    201,201,201,201,201,
    201,201,201,201,201,
    201,201,201,201,201,
    201,201,201,201,201,
    201,201,201,201,201,
    201,201,201,172,
        422,422,
423,423,
493,493,493,493,493,
493,493,493,493,493,
493,493,493,493,493,
493,493,
649,649,649,649,649,
641,641,
642,642,645,645,
646,646,646,647,647);
function numberToIndex(number){
 // global $movecheckerforms;
 "use strict";
if(number>GC_LASTPOKEMON){
  var ret=movecheckerforms[number-(GC_LASTPOKEMON+1)];
  if(!ret)ret=0;
  return ret;
 }
 return number;
}

function pushNewCompat(/*byref*/arr,species){
 // global $compat,$genders;
 "use strict";
if(compat[species]===0xFF)
  return;
 var c=compat[species];
 var c1=(c>>4)&0xF;
 var c2=(c)&0xF;
 if(c1===15 || c2===15 || c1===13 || c2===13)
  return;
 if(arrayIndexOf(arr,species)<0){
   if(genders[species]!==255 && genders[species]!==254){ // not genderless, not always female
    arr.push(species);
   }
 }
}

function breedingPartners(species){
 // global $compat,$genders,$previousForms,$nextForms;
 "use strict";
 var i;
species=numberToIndex(species);
 if(species<0||species>=compat.length)
  return array();
 if(compat[species]===0xFF)
  return array();
 var c=compat[species];
 var c1=(c>>4)&0xF;
 var c2=(c)&0xF;
 if(c1===15 || c2===15 || c1===13 || c2===13)
  return array();
 var gender=genders[species];
 var ret=array(132,species); // include self
 if(gender===255) // genderless
  return ret;
 if(gender===0){ // always male (for Hitmontop, etc.)
  var baby=species;
  while(baby!==previousForms[baby]){
   baby=previousForms[baby];
  }
  var nf=nextForms[baby];
  pushNewCompat(ret,baby);
  for(i=0;i<nf.length;i++){
    pushNewCompat(ret,nf[i]);
    var nf2=nextForms[nf[i]];
    for(var j=0;j<nf2.length;j++){
     pushNewCompat(ret,nf2[i]);
    }
  }
  return ret;
 }
 for(i=0;i<compat.length;i++){
  var d=compat[i];
  var d1=(d>>4)&0xF;
  var d2=(d)&0xF;
  if(d1===c1||d2===c1||d1===c2||d2===c2){
   if(genders[i]!==255 && genders[i]!==254 && i!==species){ // not genderless, not always female
    ret.push(i);
   }
  }
 }
 return ret;
}

function effectiveSpecies(species){
 // global $compat,$nextForms,$genders,$previousForms;
 "use strict";
if(species===33 || species===34){
  return 29; // Nidorino and Nidoking become Nidoran female
 }
 if(species===30 || species===31){
  return 29; // Nidorina and Nidoqueen become Nidoran female
 }
 if(compat[species]===0xFF && count(nextForms[species])>0){
  // Handle cases like Pichu, Azurill, etc.
  return nextForms[species][0];
 }
 // Nidoran male becomes Nidoran female
 if(species===32)species=29;
 // Volbeat becomes Illumise
 if(species===313)species=312;
 if((genders[species]===255 || genders[species]===0) &&
    previousForms[species]!==0 &&
   genders[previousForms[species]]!==255 &&
   genders[previousForms[species]]!==0){
  // Species is genderless or always male but previous form is not (Shedinja, Gallade)
  return previousForms[species];
 }
 return species;
}

function effectiveBreedingPartners(species){
 "use strict";
return breedingPartners(effectiveSpecies(species));
}

function isDualCompat(p1,p2){
 //global $compat;
 "use strict";
if(p1>=count(compat) || p2>=count(compat))return false;
 var c=compat[p1];
 var d=compat[p2];
 if(c===d)return true;
 var c1=(c>>4)&0xF;
 var c2=(c)&0xF;
 var d1=(d>>4)&0xF;
 var d2=(d)&0xF;
 return ((c1===d1) && (c2===d2)) || ((c2===d1) && (c1===d2));
}

function isSingleCompat(p1,p2){
 //global $compat;
 "use strict";
if(p1>=count(compat) || p2>=count(compat))return false;
 var c=compat[p1];
 var d=compat[p2];
 if(c===d)return true;
 var c1=(c>>4)&0xF;
 var c2=(c)&0xF;
 var d1=(d>>4)&0xF;
 var d2=(d)&0xF;
 return (d1===c1||d2===c1||d1===c2||d2===c2);
}

function meetsLevelLimit(pokemon,move,level,maxlevel){
 //global $compat,$genders,$nextForms;
 "use strict";
pokemon=numberToIndex(pokemon);
 var c=compat[pokemon];
 var c1=(c>>4)&0xF;
 var c2=(c)&0xF;
 if(pokemon<=386 && move<=354){
  if(c1===15 || c2===15){ // Pomeg glitch allows genderless eggs to gain level-up moves
   return (level<=maxlevel);
  }
  return true;
 } else {
  if(compat[pokemon]===0xFF && count(nextForms[pokemon])>0){
   // Handle cases like Pichu, Azurill, etc.
   return true;
  }
  if(genders[pokemon]===255 || c1===15 || c2===15){
   return (level<=maxlevel);
  }
  return true;
 }
}

function findLevelUpMove(pokemon,move,/*byref*/arr,maxlevel){
 "use strict";
var ret=array();
 if(pokemon<0 || move<0)return ret;
 if(!arr)return ret;
 var ap=array();
 if(pokemon===0){
  ap=arr[0]; // static array
 } else {
  ap=getLevelUpMoves(arr,pokemon);
 }
 if(!ap)return ret;
 var maxLevel1Move=-8;
 var haveMaxLevel1Move=false;
 var apcount=ap.length;
 for(var i=0;i<apcount;i+=2){
  if(ap[i+1]===move && meetsLevelLimit(pokemon,move,ap[i],maxlevel)){
   if(!haveMaxLevel1Move){
    for(var j=0;j<apcount;j+=2){
     if(ap[j]!==1)break;
     maxLevel1Move+=2;
    }
    haveMaxLevel1Move=true;
   }
   if(i<maxLevel1Move){
    array_push(ret,0);
   } else {
    array_push(ret,ap[i]);
   }
  }
 }
 return ret;
}


function hasMove(pokemon,move,/*byref*/arr){
 "use strict";
if(pokemon<0)
  return false;
 var ap=getLearnedMoves(arr,pokemon);
 if((ap===null || typeof ap==="undefined")||count(ap)===0)
  return false;
 return (arrayIndexOf(ap,move)!==-1);
}

function hasTMMove(pokemon,move,/*byref*/arr,machines){
 "use strict";
if(pokemon<0||move<0)
  return -1;
 machines=getMachineArray(machines);
 var io=arrayIndexOf(machines,move);
 if(io===-1)return -1;
 var lmachines=getLearnedMachines(arr,pokemon);
 return (arrayIndexOf(lmachines,io)!==-1) ? io : -1;
}

function formatTM(machine,hmstart){
 "use strict";
if(machine>=hmstart){
  machine-=hmstart;
  return sprintf(INTL("HM%02d"),machine+1);
 } else {
  return sprintf(INTL("TM%02d"),machine+1);
 }
}



function pkmnlink(pkmn){
 // global $pokemonnames;
 "use strict";
var isphp=1;
 var isdex=0;
//!NOPHP
 isphp=0;
 isdex=(document.location.href.indexOf("/dex/")>=0) ? 1 : 0;
//!ENDNOPHP
 if (pkmn<=GC_LASTPOKEMON){
  if(isphp){
   return phppkmnlink(pkmn);
  } else {
   if(isdex){
    return concat("<a href='/dex/?number=",pkmn,"'>",getNameOfPokemon(pkmn),"</a>");
   } else {
    return concat("<a href='/content/pokemon-info-tool#pokemon=",pkmn,"' rel='nofollow'>",getNameOfPokemon(pkmn),"</a>");
   }
  }
 } else {
  return getNameOfPokemon(pkmn);
 }
}

function chainToString(starter,chain){
 "use strict";
var ret=getNameOfPokemon(starter);
 for(var i=0;i<chain.length;i++){
  ret=concat(ret," &lt; ",pkmnlink(chain[i]));
 }
 return ret;
}

function chainToString2(chain){
 // global $compat;
 "use strict";
var ret="[";
 for(var i=0;i<chain.length;i++){
  if(i>0)ret=concat(ret," &lt; ");
  ret=concat(ret,getNameOfPokemon(chain[i]),sprintf(" [%02X]",compat[chain[i]]));
 }
 ret=concat(ret,"]");
 return ret;
}
function dbgclear(x){
}

function dbg(x){
 "use strict";
if(is_array(x)){
  var ret="";
  for(var i=0;i<x.length;i++){
   if(i>0)ret=concat(ret,", ");
   if(ret===true)
    ret=concat(ret,"true");
   else if(ret===false)
    ret=concat(ret,"false");
   else if((ret===null || typeof ret==="undefined"))
    ret=concat(ret,"null");
   else
    ret=concat(ret,x[i]);
  }
  echo(ret);
 } else {
  echo(concat(x));
 }
}
//!NOPHP
function getgeneration(){
 "use strict";
var form=document.getElementById("form");
 if(!form)return 0;
 return radio(document.getElementById("form").gen);
}
//!ENDNOPHP
function movecheckerlink(text,pkmn,move){
 // global $pokemonnames;
 "use strict";
var isphp=1;
 var isdex=0;
//!NOPHP
 isphp=0;
 isdex=(document.location.href.indexOf("/dex/")>=0) ? 1 : 0;
//!ENDNOPHP
 var ispkmn=(pkmn && pkmn>=1 && pkmn<=GC_LASTPOKEMON);
 var ismove=(move && move>=1);
 if (!ispkmn && !ismove){
  return concat("<a href='/content/pokemon-info-tool#gen=",getgeneration(),"' rel='nofollow'>",text,"</a>");
 } else if(ispkmn && !ismove){
  return concat("<a href='/content/pokemon-info-tool#gen=",getgeneration(),"&amp;pokemon=",pkmn,"' rel='nofollow'>",text,"</a>");
 } else if(!ispkmn && ismove){
  return concat("<a href='/content/pokemon-info-tool#gen=",getgeneration(),"&amp;move1=",move,"' rel='nofollow'>",text,"</a>");
 } else {
  return concat("<a href='/content/pokemon-info-tool#gen=",getgeneration(),"&amp;pokemon=",pkmn,"&amp;move1=",move,"' rel='nofollow'>",text,"</a>");
 }
}
var BreedingPartners=newClass({
// var $partners;
initialize/*BreedingPartners*/:function(){
 "use strict";
this.partners=array();
},
getPartners:function(pokemon){
 "use strict";
var tpp=this.partners[pokemon];
 if(tpp)return tpp;
 var ret=effectiveBreedingPartners(pokemon);
 this.partners[pokemon]=ret;
 return ret;
}
}/*endclass*/);

var MoveResult=newClass({
// var $resultsgen, $eggMoveStatus, $genflags, $legal, $move, $firstgen, $lastgen;
initialize/*MoveResult*/:function(move){
 "use strict";
this.genflags=array(0,0,0,0x07,0x18,0x20);
 this.firstgen=3;
 this.lastgen=this.genflags.length-1;
 this.resultsgen=array();
 for(var j=0;j<this.genflags.length;j++){
  this.resultsgen[j]=array();
 }
 this.legal=array();
 this.eggMoveStatus=0xFFFFFF;
 this.move=move;
 for(var i=0;i<move.length;i++){
  for(j=0;j<this.genflags.length;j++){
   this.resultsgen[j][i]=array();
  }
 }
},
getMinGeneration:function(){
 "use strict";
return this.firstgen;
},
setMinGeneration:function(gen){
 "use strict";
if(gen===1 || gen===2){
  this.genflags=array(0,0,0xC0);
  this.lastgen=(this.lastgen>2) ? 2 : this.lastgen;
  this.firstgen=1;
 } else {
  this.genflags=array(0,0,0,0x07,0x18,0x20);
  this.lastgen=(this.lastgen<3) ? 5 : this.lastgen;
  this.firstgen=gen;
 }
},
getMaxGeneration:function(){
 "use strict";
return this.lastgen;
},
setMaxGeneration:function(gen){
 "use strict";
if(gen===1 || gen===2){
  this.genflags=array(0,0,0xC0);
  this.firstgen=(this.firstgen>2) ? 1 : this.firstgen;
  this.lastgen=2;
 } else {
  this.genflags=array(0,0,0,0x07,0x18,0x20);
  this.firstgen=(this.firstgen<3) ? 3 : this.firstgen;
  this.lastgen=gen;
 }
},
getEggMoveStatus:function(){
 "use strict";
return this.eggMoveStatus;
},
setEggMoveStatus:function(status){
 "use strict";
var oldvalue=this.eggMoveStatus;
 this.eggMoveStatus=status;
 return oldvalue;
},
setPartnerEggMoveStatus:function(pokemon){
 "use strict";
var oldvalue=this.eggMoveStatus;
 var newvalue=this.eggMoveStatus;//FIX: Somehow fixes Tentacool w/Rapid Spin (was newvalue=0)
 if((pokemon===null || typeof pokemon==="undefined"))return oldvalue;
 for(var i=this.firstgen;i<=this.lastgen;i++){
  if((oldvalue&this.genflags[i])===0){
    if(this.isGenerationEggMove(pokemon,i)){
     newvalue|=this.genflags[i];
    }
  }
 }
 this.eggMoveStatus=newvalue;
 return oldvalue;
},
getCount:function(pokemon,bit){
 "use strict";
var ret=0;
 for(var i=0;i<this.move.length;i++){
  if((this.getResult(pokemon,i)&bit)!==0)
   ret+=1;
 }
 return ret;
},
getCount2:function(pokemon,pokemon2,bit){
 "use strict";
var ret=0;
 for(var i=0;i<this.move.length;i++){
  if((this.getResult(pokemon,i)&bit)!==0 ||
      (this.getResult(pokemon2,i)&bit)!==0)
   ret+=1;
 }
 return ret;
},
isGenerationEggMove:function(pokemon,generation){
 "use strict";
if(!this.resultsgen[generation])return false;
 for(var i=0;i<this.move.length;i++){
  var p=this.resultsgen[generation][i][pokemon];
  if((p!==null && typeof p!=="undefined")){
   return true;
  }
  if(((p!==null && typeof p!=="undefined")) && p===0){
   continue;
  }
  p=canLearnMoveEggGeneration(pokemon,this.move[i],generation) ? 1 : 0;
  this.resultsgen[generation][i][pokemon]=p;
  if(p===1)return true;
 }
 return false;
},
canLearnAll:function(pokemon,pokemon2){
 "use strict";
for(var i=0;i<this.move.length;i++){
  if(this.getResult(pokemon,i)===0 &&
     this.getResultNonEgg(pokemon2,i)===0)
   return false;
 }
 if(this.move.length>1){
  this.legal[pokemon]=true;
 }
 return true;
},
canLearnNonEgg:function(pokemon){
 "use strict";
for(var i=0;i<this.move.length;i++){
  if(this.getResultNonEgg(pokemon,i)===0)return false;
 }
 return true;
},
getResultNonEgg:function(pokemon,j){//j is the index of the move to check
 "use strict";
return (this.getResult(pokemon,j)&1);
},
getResult:function(pokemon,j){//j is the index of the move to check
 "use strict";
var result=0;
 var check=array();
 for(var i=0;i<=this.lastgen;i++){
  if((this.eggMoveStatus&this.genflags[i])!==0 && this.genflags[i]!==0){
   for(var k=this.firstgen;k<=i;k++){
    check[k]=true; // check this and previous generations
   }
  } else {
   check[i]=false; // don't check this generation
  }
 }
 for(i=0;i<this.genflags.length;i++){
  var generation=i;
  if(check[i]){
   // reference must be explicit, for PHP version
   var p=this.resultsgen[generation][j][pokemon];
   if((p===null || typeof p==="undefined") && p!==0){
    var oldp=p;
    p=0;
    if(canLearnMoveNonEggGeneration(pokemon,this.move[j],generation)){
     p+=1;
    }
    if(canLearnMoveEggGeneration(pokemon,this.move[j],generation)){
     p+=2;
    }
//    if(pokemon==7)dbg("p("+generation+")="+p)
    // reference must be explicit, for PHP version
    this.resultsgen[generation][j][pokemon]=p;
   }
   result|=p;
  }
 }
 return result;
}
}/*endclass*/);

function chainSorter(/*byref*/a,/*byref*/b){
 // global $pokenames;
  "use strict";
if(a.length!==b.length)
   return (a.length<b.length) ? -1 : 1;
  for(var i=0;i<a.length;i++){
   if(a[i]!==b[i]){
    if(i===0)
     return (getNameOfPokemon(a[i])<getNameOfPokemon(b[i])) ? -1 : 1;
    else
     return (a[i]<b[i]) ? -1 : 1;
   }
  }
  return 0;
}

/*
Should work:
Charmander
-Dragon Dance
-Flare Blitz
Cloyster @ Leftovers
- Icicle Spear
- Rapid Spin
Tentacool
- Rapid Spin
Should work in Gen. 4
Hitmontop
-Mach Punch
-Fake Out
Should not work:
Medicham
-Psycho Cut
-Bullet Punch
*/

var ChainBreeding=newClass({
// var $pokemon, $move, $partnerCache, $partners, $nonEggMoves, $moveResult, $chain, $chains;
// var $successfulPairs, $failedCompats;
initialize/*ChainBreeding*/:function(pokemon, move, chain/*=null*/){
 "use strict";
this.pokemon=pokemon;
 this.move=move;
 this.partnerCache=new BreedingPartners();
 this.partners=null;
 this.nonEggMoves=0;
 this.moveResult=new MoveResult(move);
 this.chain=chain ? cloneArray(chain) : array();
 this.chains=array();
 this.successfulPairs=array();
 this.failedCompats=array();
},
setMinGeneration:function(gen){
 "use strict";
this.moveResult.setMinGeneration(gen);
},
setMaxGeneration:function(gen){
 "use strict";
this.moveResult.setMaxGeneration(gen);
},
getEggMoveStatus:function(){
 "use strict";
return this.moveResult.getEggMoveStatus();
},
setEggMoveStatus:function(status){
 "use strict";
this.moveResult.setEggMoveStatus(status);
},
sortChains:function(){
 "use strict";
usort(this.chains,/*func*/chainSorter);
 return this.chains;
},
ensurePartners:function(){
 "use strict";
if(!this.partners){
   this.partners=this.partnerCache.getPartners(
     (this.chain.length>0) ? this.chain[this.chain.length-1] : this.pokemon);
 }
},
hasChain:function(){
 // global $compat;
 // Optimization: If it can breed with Smeargle and we have a single move
 "use strict";
if(this.chain.length===0 && isSingleCompat(this.pokemon,235) &&
     this.move.length===1){
  var sketchable=isSketchableMove(this.move[0],this.moveResult.getMaxGeneration());
  if(sketchable)return true;
 }
 if(!isset(document))return true; // TODO: This is a bottleneck in the PHP version
 this.ensurePartners();
 for(var i=0;i<this.partners.length;i++){
  var c=compat[this.partners[i]];
  var chainlength=0;
  if(arrayIndexOf(this.chain,this.partners[i])!==-1)
   continue;
  var prevPokemon=(this.chain.length>0) ? this.chain[this.chain.length-1] : this.pokemon;
  if(this.chain.length>0){
   var cont=false;
   if(isDualCompat(prevPokemon,this.partners[i]) &&
      this.moveResult.getCount(prevPokemon,1)===0)
    continue;
   for(var j=0;j<this.chain.length-1;j++){
    if(isSingleCompat(this.chain[j],this.partners[i])){
     cont=true;break;
    }
   }
   for(j=0;j<this.chain.length;j++){
    if(isDualCompat(this.chain[j],this.partners[i])){
     cont=true;break;
    }
   }
   if(cont)continue;
  }
  if(!this.moveResult.canLearnAll(this.partners[i],prevPokemon))
   continue;
  var nonEggs=this.moveResult.getCount2(this.partners[i],prevPokemon,1);
  var nonEggsContrib=this.moveResult.getCount(this.partners[i],1);
  var eggs=this.moveResult.getCount(this.partners[i],2);
  //dbg([this.partners[i],isPokemon(this.partners[i],this.pokemon),this.pokemon]);
  //dbg(["nonEggs",nonEggs,nonEggsContrib,this.move.length]);
  if(nonEggs===this.move.length && nonEggsContrib>0){
   return true;
  } else if(this.partners[i]===this.pokemon && this.move.length>1){
   // FIX: treat as 'maybe' rather than 'yes'
  } else {
  if(this.partners[i]!==this.pokemon &&
      ((nonEggs>0 && eggs>0) ||
       (eggs>0 && !isDualCompat(prevPokemon,this.partners[i])))){
    this.chain.push(this.partners[i]);
    var subchain=new ChainBreeding(this.pokemon,this.move,this.chain);
    var old3g=this.moveResult.setPartnerEggMoveStatus(this.partners[i]);
    subchain.moveResult=this.moveResult;
    subchain.partnerCache=this.partnerCache;
    if(subchain.hasChain())return true;
    this.moveResult.setEggMoveStatus(old3g);
    this.chain.pop();
   }
  }
 }
 return false;
},
iterate:function(){
 // global $compat;
 "use strict";
var isphp=1;
var j=0;
var k=0;
//!NOPHP
 isphp=0;
//!ENDNOPHP
 this.ensurePartners();
 for(var i=0;i<this.partners.length;i++){
  var c=compat[this.partners[i]];
  var chainlength=0;
  var prevPokemon=(this.chain.length>0) ? this.chain[this.chain.length-1] : this.pokemon;
  if(arrayIndexOf(this.chain,this.partners[i])!==-1)
   continue;
  if(this.chain.length>0){
   var cont=false;
   // NOTE: Replacing isSingleCompat with isDualCompat here returns
   // more results, but is slower
   if((isphp ? isSingleCompat(prevPokemon,this.partners[i]) :
                  isDualCompat(prevPokemon,this.partners[i]))   &&
      this.moveResult.getCount(prevPokemon,1)===0
    ){
    continue;
   }
   for(j=0;j<this.chain.length-1;j++){
    if(isSingleCompat(this.chain[j],this.partners[i])){
     //dbg("continuing single compat");
     cont=true;break;
    }
   }
   for(j=0;j<this.chain.length;j++){
    if(isDualCompat(this.chain[j],this.partners[i])){
     //dbg("continuing dual compat");
     cont=true;break;
    }
   }
   if(cont)continue;
  }
  if(false && isdbg()){
  dbg(array(memory_get_usage(),
     chainToString2(array(this.partners[i],this.pokemon,prevPokemon)),
     this.moveResult.canLearnAll(this.partners[i],prevPokemon) ? 1 : 0,
     this.moveResult.getCount2(this.partners[i],this.pokemon,1),
     this.moveResult.getCount(this.partners[i],2),this.move.length));
  }
  prevPokemon=(this.chain.length>0) ? this.chain[this.chain.length-1] : this.pokemon;
   // dbg(["checking canLearnAll",sprintf("partner=%d prev=%d",this.partners[i],prevPokemon)]);
  if(!this.moveResult.canLearnAll(this.partners[i],prevPokemon)){
/*     if(this.partners[i]==7)dbg(["failed canLearnAll",
       "partner="+this.partners[i],
       this.moveResult.getResult(this.partners[i],0),
       this.moveResult.getResultNonEgg(this.partners[i],0),
       "prevPokemon="+prevPokemon,
       this.moveResult.getResult(prevPokemon,0),
       this.moveResult.getResultNonEgg(prevPokemon,0)]);*/
    continue;
  }
var nonEggs=this.moveResult.getCount2(this.partners[i],prevPokemon,1);
  var nonEggsContrib=this.moveResult.getCount(this.partners[i],1);
  var eggs=this.moveResult.getCount(this.partners[i],2);
  /*
  dbg(array(chainToString2(array(this.partners[i],this.pokemon)),
     this.moveResult.canLearnAll(this.partners[i],this.pokemon),nonEggs,eggs,this.move.length));
  dbg(["realchain",this.partners[i],isPokemon(this.partners[i],this.pokemon),this.pokemon]);
  dbg(["realchainnonEggs",nonEggs,this.move.length]);
  */
  if(nonEggs===this.move.length && nonEggsContrib>0){
   this.chain.push(this.partners[i]);
   this.chains.push(cloneArray(this.chain));
   chainlength+=1;
   this.chain.pop();
  } else if(this.partners[i]===this.pokemon && this.move.length>1){
   this.chain.push(this.partners[i]);
   this.chains.push(cloneArray(this.chain));
   chainlength+=1;
   this.chain.pop();
  } else {
   if(this.partners[i]!==this.pokemon &&
      ((nonEggs>0 && eggs>0) ||
       (eggs>0 && !isDualCompat(prevPokemon,this.partners[i])))){
   // dbg(["pushing chain",chainToString2(array(this.partners[i],this.pokemon))])
    this.chain.push(this.partners[i]);
    var subchain=new ChainBreeding(this.pokemon,this.move,this.chain);
    var old3g=this.moveResult.setPartnerEggMoveStatus(this.partners[i]);
    subchain.moveResult=this.moveResult;
    subchain.partnerCache=this.partnerCache;
    //dbg("iterating")
    subchain.iterate();
    //dbg("iterated")
    this.moveResult.setEggMoveStatus(old3g);
    chainlength+=count(subchain.chains);
    this.chain.pop();
    for(j=0;j<count(subchain.chains);j++){
     this.chains.push(subchain.chains[j]);
    }
   }
  }
 }
 //window.console.log(this.pokemon);
 //window.console.log(this.chains);
 if(this.chains.length===1 && this.chains[0].length===1 &&
     this.chains[0][0]===this.pokemon){
    // This Pokemon can get this egg move only from the same species
    if(!this.moveResult.canLearnNonEgg(this.pokemon)){
      this.chains=array();
    }
 }
}
}/*endclass*/);

function isSameArray(/*byref*/arr1, /*byref*/arr2){
   "use strict";
if(count(arr1)!==count(arr2))return false;
   for(var j=0;j<count(arr1);j++){
    if(arr1[j]!==arr2[j])return false;
   }
   return true;
}

function concatArray(/*byref*/dest,/*byref*/src){
  "use strict";
for(var j=0;j<count(src);j++){
    dest.push(src[j]);
  }
}

function isSameInRange(/*byref*/arr1,/*byref*/arr2,minIndexInc, maxIndexExc){
 "use strict";
for(var i=minIndexInc;i<maxIndexExc;i++){
  if(is_array(arr1[i]) && is_array(arr2[i])){
   if(count(arr1[i])!==count(arr2[i]))return false;
   for(var j=0;j<count(arr1[i]);j++){
    if(arr1[i][j]!==arr2[i][j])return false;
   }
  } else {
   if(arr1[i]!==arr2[i])return false;
  }
 }
 return true;
}

function gettime(){
 "use strict";
var isphp=1;
//!NOPHP
 isphp=0;
//!ENDNOPHP
 if(isphp){
  return time()+microtime();
 }
 return 0;
}
var starttime=gettime();
var lasttime=starttime;
//!NOPHP
var __LINE__=0;
//!ENDNOPHP
function phptime(str){
 // global $starttime,$lasttime;
 "use strict";
var isphp=1;
//!NOPHP
 isphp=0;
//!ENDNOPHP
 if(isphp){
  var t=gettime();
  echo(concat(str,": ",t,", ",t-starttime,", ",t-lasttime,"<br/>\r\n"));
  lasttime=t;
 }
}

function writeChainBreeding(cb,maxgeneration){
 "use strict";
 var j=0;
 var k=0;
 var newchain=null;
var html=array();
 var htmltowrite=array();
 var newchains=array();
  if(count(cb.chains)>0){
   cb.sortChains();
   var bpkmn=array();
   var lastchain=null;
   for(var i=0;i<count(cb.chains);i++){
    var havelastchain=((lastchain!==null && typeof lastchain!=="undefined"));
    var thischain=cb.chains[i];
    if(!thischain)continue;
    if(havelastchain){
      if(count(thischain)===lastchain.length && count(thischain)>0){
       for(j=thischain.length-1;j>=0;j--){
        if(j===thischain.length-1){
          if(thischain[j]===lastchain[j]){
            havelastchain=false;
            lastchain=null; break;
          }
        } else if(thischain[j]!==lastchain[j]){
          havelastchain=false;
          lastchain=null; break;
        }
       }
      } else { havelastchain=false; lastchain=null; }
    }
    
    if(havelastchain){
      array_push(newchain[newchain.length-1],thischain[thischain.length-1]);
    } else {
      newchain=array();
      for(j=0;j<count(thischain);j++){
       newchain[j]=array(thischain[j]);
      }
      newchains.push(newchain);
    }
    
    lastchain=thischain;
    for(j=0;j<count(thischain);j++){
     if(arrayIndexOf(bpkmn,thischain[j])<0){
      htmltowrite[thischain[j]]=array();
      for(k=0;k<count(cb.move);k++){
       var success=array(false);
       var r=writemove(thischain[j],cb.move[k],100,success,maxgeneration);
       if(success[0]){
        if(count(thischain)===1){
         lastchain=null;
        }
        array_push(htmltowrite[thischain[j]],"<ul style='font-size:80%'><li>");
        array_push(htmltowrite[thischain[j]],pkmnlink(thischain[j]));
        array_push(htmltowrite[thischain[j]],sprintf(INTL(" (%s)"),movelink(cb.move[k])));
        array_push(htmltowrite[thischain[j]]," ");
        array_push(htmltowrite[thischain[j]],r);
        array_push(htmltowrite[thischain[j]],"</li></ul>");
       }
      }
      bpkmn.push(thischain[j]);
     }
    }
   }
   for(var m=0;m<7;m++){
   for(i=0;i<count(newchains);i++){
     newchain=newchains[i];
     var newchaincount=count(newchain);
     if((newchain!==null && typeof newchain!=="undefined") && newchaincount>(m)){
      for(j=i+1;j<count(newchains);j++){
       if(newchaincount!==count(newchains[j]))continue;
       if((newchain===null || typeof newchain==="undefined"))continue;
       if(isSameInRange(newchain,newchains[j],newchaincount-(m),newchaincount) &&
           isSameInRange(newchain,newchains[j],0,newchaincount-(1+m))){
             concatArray(newchain[newchaincount-(1+m)],newchains[j][newchaincount-(1+m)]);
             newchains[j]=null;
       }
      }
     }
   }
   }
   //newchains=cb.chains
   array_push(html,"<ul>");
   for(i=0;i<count(newchains);i++){
     if(newchains[i]===null)continue;
     array_push(html,"<li>");
     array_push(html,getNameOfPokemon(cb.pokemon));
     var iscomplex=false;
     //newchains[i]=[newchains[i]]
     for(j=0;j<count(newchains[i]);j++){
      if(count(newchains[i][j])>1){
       iscomplex=true; break;
      }
     }
     for(j=0;j<count(newchains[i]);j++){
      if(iscomplex)
       array_push(html,"<br/>&lt; ");
      else
       array_push(html," &lt; ");
      for(k=0;k<count(newchains[i][j]);k++){
        if(k>0)array_push(html,"/ ");
        array_push(html,pkmnlink(newchains[i][j][k]));
      }
     }
     for(j=0;j<count(newchains[i]);j++){
      for(k=0;k<count(newchains[i][j]);k++){
        bpkmn=newchains[i][j][k];
        if(htmltowrite[bpkmn]){
          array_push(html,implode("",htmltowrite[bpkmn]));
          htmltowrite[bpkmn]=null;
        }
      }
     }
     array_push(html,"</li>");
   }
   array_push(html,"</ul>");
 }
 return implode("",html);
}


//!NOPHP

var newevents=[];

function inspectevent(evt){
 "use strict";
return sprintf("[%d, %d, \"%s\", %d, %d, %d, %d, %d%s]",
   evt[0],evt[1],evt[2],evt[3],evt[4],evt[5],evt[6],evt[7],
   evt[8] ? sprintf(", %d",evt[8]) : "" );
}
/*
function ismoveevent(evt){
 "use strict";
var oldds=dsevents;
 var gba=gbaevents;
 var ret=false;
 dsevents=array();
 gbaevents=array();
 var moves=array();
 if(evt[3]!==0)moves.push(evt[3]);
 if(evt[4]!==0)moves.push(evt[4]);
 if(evt[5]!==0)moves.push(evt[5]);
 if(evt[6]!==0)moves.push(evt[6]);
 if(!isLegalCombination(evt[0],moves,evt[7])){
  ret=true;
 }
 dsevents=oldds;
 gbaevents=gba;
 return ret;
}

function getunique(){
 "use strict";
var result=document.getElementById("movechkresult");
 var ne=[];
 for(var i=0;i<newevents.length;i++){
  if(ismoveevent(newevents[i])){
   ne.push(inspectevent(newevents[i]));
  }
 }
 result.innerHTML = implode(",<br/>",ne);
}
*/

function movechk(){
 "use strict";
dbgclear();
 var pkmn=parseInt(document.getElementById("movechkpokemon").value, 10);
 var move1=parseInt(document.getElementById("movechkmove1").value, 10);
 var move2=parseInt(document.getElementById("movechkmove2").value, 10);
 var move3=parseInt(document.getElementById("movechkmove3").value, 10);
 var move4=parseInt(document.getElementById("movechkmove4").value, 10);
 var maxlevel=parseInt(document.getElementById("movechklevel").value, 10);
 var gen=radio(document.getElementById("form").gen);
 writeFragment({"pokemon":pkmn,"move1":move1,"move2":move2,
     "move3":move3,"move4":move4,"level":maxlevel,"gen":gen},"&");
 if(gen===0)gen=null;
 var result=document.getElementById("movechkresult");
 result.innerHTML = movechkex(pkmn,move1,move2,move3,move4,maxlevel,gen);
}
//!ENDNOPHP
function moveSorter(/*byref*/a,/*byref*/b){
   "use strict";
if (a[1]===b[1]){
    if(a[0]===b[0]) return 0;
    return (a[0]<b[0]) ? -1 : 1;
   }
   return (a[1]<b[1]) ? -1 : 1;
}

function movelink(id){
  "use strict";
return concat("<a href='/dex/?move=",id,"'>",getNameOfMove(id),"</a>");
}

function movechkex2(pkmn,move1,move2,move3,move4,maxlevel,extraparams){
 // global $minimumlevels;
 "use strict";
var maxgeneration=GEN_LASTGENERATION;
 var mingeneration=3;
 var nowriteinherit=false;
 var move=0;
 var i=0;
 var success=null;
 var sorted=null;
 //window.console.log("movechkex2")
 if(extraparams){
  maxgeneration=extraparams.maxgeneration;
  //window.console.log([JSON.stringify(extraparams),JSON.stringify(extraparams.maxgeneration)])
  if(!maxgeneration)maxgeneration=GEN_LASTGENERATION;
  mingeneration=extraparams.mingeneration;
  if(!mingeneration)mingeneration=(maxgeneration===1 || maxgeneration===2) ? 1 : 3;
  nowriteinherit=extraparams.nowriteinherit;
 }
 //window.console.log(["movechkex2",mingeneration,maxgeneration])
 if(isNaN(maxlevel) || maxlevel<=0 || maxlevel>100){
  return concat("<span style='color:red'>",INTL("The maximum level must be from 1 through 100."),"</span>");
 }
 if(move1===0&&move2===0&&move3===0&&move4===0&&pkmn===0){
  return concat("<span style='color:red'>",INTL("No moves or Pok&eacute;mon were selected."),"</span>");
 }
 if(pkmn!==0){
  var minlevel=minimumlevels[pkmn];
  if((minlevel===null || typeof minlevel==="undefined"))minlevel=1;
  if(!isValidPokemonMoveGeneration(pkmn,1,maxgeneration)){
   return concat("<span style='color:red'>",INTL("The selected Pok&eacute;mon doesn't exist."),"</span>");
  }
  if(minlevel>maxlevel){
   return concat("<span style='color:red'>",INTL("The selected Pok&eacute;mon can't exist at that level."),"</span>");
  }
 }
 var moves=array();
 if(move1!==0)moves.push(move1);
 if(move2!==0)moves.push(move2);
 if(move3!==0)moves.push(move3);
 if(move4!==0)moves.push(move4);
 var html="";
 var br=concat("<br","/",">");
 var flags=0;
 if(moves.length===0){
  sorted=array();
  for(i=1;i<=getMoveCount();i++){
   sorted.push(array(i,getNameOfMove(i)));
  }
  usort(sorted,/*func*/moveSorter);
  for(i=0;i<sorted.length;i++){
   var failed=false;
   success=array(false);
   var h=writemove2(pkmn,sorted[i][0],maxlevel,success,mingeneration,maxgeneration);
   if(success[0]){
     html=concat(html,"<b>",movelink(sorted[i][0]),"</b>",h);
   }
  }
  return html;
 }
 for(i=0;i<moves.length;i++){
  move=moves[i];
  if(arrayIndexOf(moves,move)!==i){
   return concat(sprintf(INTL("%s was entered more than once."),movelink(move)),"<br","/",">");
  }
 }
 if(pkmn===0){
  sorted=array();
  for(i=1;i<=pokemonnames.length-1;i++){
   if(isLegalCombination(i,moves,maxlevel,false,maxgeneration,mingeneration)){
    sorted.push(array(i,getNameOfPokemon(i)));
   }
  }
  usort(sorted,/*func*/moveSorter);
  for(i=0;i<sorted.length;i++){
    html=concat(html,"<p><b>",pkmnlink(sorted[i][0]),"</b></p>");
    for(var k=0;k<moves.length;k++){
     if(moves.length>1){
      html=concat(html,"<p>",movelink(moves[k]),"</p>");
     }
     html=concat(html,"<p>",writemove2(sorted[i][0],moves[k],maxlevel,null,mingeneration,maxgeneration),"</p>");
    }
  }
  return html;
 }
 for(i=0;i<moves.length;i++){
  move=moves[i];
  html=concat(html,"<b>",movelink(move),"</b>");
  success=array(false);
  html=concat(html,"<p>",writemove2(pkmn,move,maxlevel,success,mingeneration,maxgeneration),"</p>");
  if(success[0]===false){
   if(maxlevel===100){
    html=concat(html,"<p style='color:red'>",INTL("No way to get this move."),"</p>");
   } else {
    html=concat(html,"<p style='color:red'>",sprintf(INTL("No way to get this move by level %d."),maxlevel),"</p>");
   }
  }
 }
 if(moves.length>1){
    if(!isLegalCombination(pkmn,moves,maxlevel,false,maxgeneration,mingeneration)){
       html=concat(html,"<p style='color:red'>",INTL("This combination of moves is impossible."),"</p>");
    }
 }
 if(!nowriteinherit){
  html=concat(html,writeInheritanceChains(pkmn,moves,maxlevel,maxgeneration));
 }
 return html;
}

function movechkex(pkmn,move1,move2,move3,move4,maxlevel,maxgeneration/*=null*/){
 "use strict";
var x=hash();
 x.maxgeneration=maxgeneration;
 return movechkex2(pkmn,move1,move2,move3,move4,maxlevel,x);
}



var mstypes=array( // each element corresponds to a specific LS_ type
MS_NONEGG+MS_EGG,MS_NONEGG+MS_EGG,MS_NONEGG+MS_EGG,
MS_EGG,MS_NONEGG+MS_EGG,MS_NONEGG+MS_EGG,
MS_EVENT,MS_NONEGG+MS_EGG,
MS_SHEDINJA,MS_EGG,MS_NONEGG+MS_EGG,
MS_NONEGG,MS_EGG,MS_NONEGG,MS_NONEGG+MS_EGG,
MS_NONEGG+MS_EGG
);

var MultiLearnStatus=newClass({
//var $statuses;
initialize/*MultiLearnStatus*/:function(size){
 "use strict";
this.statuses=array();
 for(var i=0;i<size;i++){
  array_push(this.statuses,array());
 }
},
getSize:function(){
 "use strict";
return count(this.statuses);
},
getStatuses:function(){
 "use strict";
return this.getStatusesPartial(0,count(this.statuses)-1);
},
getStatusesPartial:function(first,last){
 "use strict";
var arr=array();
 var lastval=(last<count(this.statuses)-1 ? last : count(this.statuses)-1);
 for(var i=first;i<=lastval;i++){
  array_push(arr,this.statuses[i]);
 }
 return arr;
},
itemsSame:function(a,b){ // used in order to properly compare arrays
 "use strict";
if(is_array(a) && is_array(b)){
  var ca=count(a);
  if(ca!==count(b))return false;
  for(var i=0;i<ca;i++){
   if(a[i]!==b[i])return false;
  }
  return true;
 }
 return a===b;
},
getFirstSame:function(/*byref*/arrs,arr,k){
 "use strict";
var arrscount=count(arrs);
 var arrcount=count(arr);
 for(var i=0;i<arrscount;i++){
  var a=arrs[i];
  if(count(arrs[i][0])===arrcount){
   for(var j=0;j<arrcount;j++){
    if(!this.itemsSame(arrs[i][0][j],arr[j]))
     break;
   }
   if(j===arrcount){
    arrs[i][1][count(arrs[i][1])]=k;
    return a;
   }
  }
 }
 return null;
},
getUniquePartial:function(first,last){
 "use strict";
var a=array();
 var lastval=(last<count(this.statuses)-1 ? last : count(this.statuses)-1);
 for(var i=first;i<=lastval;i++){
  var s=this.statuses[i];
  var m=s;
  for(var j=0;j<count(m);j++){
   var same=this.getFirstSame(a,this.statuses[i][j],i);
   if((same===null || typeof same==="undefined")){
    array_push(a,array(this.statuses[i][j],array(i)));
   }
  }
 }
 return a;
},
getUnique:function(){
 "use strict";
return this.getUniquePartial(0,count(this.statuses)-1);
},
isEmpty:function(){
 "use strict";
for(var i=0;i<count(this.statuses);i++){
  var s=this.statuses[i];
  if(count(s)!==0){
   return false;
  }
 }
 return true;
},
isEmptyPartial:function(first,last){
 "use strict";
for(var i=first;i<=last;i++){
  var s=this.statuses[i];
  if(s && count(s)!==0)return false;
 }
 return true;
},
cropStatus:function(first,last){
 "use strict";
for(var i=0;i<count(this.statuses);i++){
  if(i<first || i>last){
   this.statuses[i]=array();
  }
 }
 return true;
},
getStatus:function(first,last){
//global $mstypes;
 "use strict";
var ret=0;
 for(var i=first;i<=last;i++){
  var s=this.statuses[i];
  var m=s;
  for(var j=0;j<count(m);j++){
   ret|=mstypes[m[j][0]];
  }
 }
 return ret;
},
addLearnMethodAs:function(game,method,param,asPoke){
 "use strict";
if(game<this.statuses.length){
  // this is the only approach that works
  array_push(this.statuses[game],array(method,param,asPoke));
 }
},
removeMethod:function(first,last,method){
 "use strict";
for(var i=first;i<=last;i++){
  var s=this.statuses[i];
  var m=s;
  var newm=array();
  for(var j=0;j<count(m);j++){
   if(m[j][0]!==method){
    array_push(newm,m[j]);
   }
  }
  this.statuses[i]=newm;
 }
 return false;
},
hasMethod:function(first,last,method){
 "use strict";
for(var i=first;i<=last;i++){
  var s=this.statuses[i];
  var m=s;
  for(var j=0;j<count(m);j++){
   if(m[j][0]===method)
    return true;
  }
 }
 return false;
},
hasOnly:function(method){
 "use strict";
var ret=false;
 for(var i=0;i<count(this.statuses);i++){
  var s=this.statuses[i];
  var m=s;
  for(var j=0;j<count(m);j++){
   if(m[j][0]===method)
    ret=true;
   else return false;
  }
 }
 return ret;
},
hasOtherThan:function(first,last,method){
 "use strict";
var ret=false;
 for(var i=first;i<=last;i++){
  var s=this.statuses[i];
  var m=s;
  for(var j=0;j<count(m);j++){
   if(m[j][0]!==method)
    return true;
  }
 }
 return false;
}
}/*endclass*/);
//!NOPHP
function xdpurifyable(x,move){
  "use strict";
var status=new MultiLearnStatus(G3LAST+1);
  getMoveStatus(x,move,100,status);
  if(!status.hasMethod(GAME_RUBYSAPPHIRE,GAME_RUBYSAPPHIRE,
     LS_XDPURIFY)){
    window.console.log("xdpurifyable wrong: "+getNameOfPokemon(x)+", "+getNameOfMove(move));
  }
}

function xdpurifyunable(x,move){
  "use strict";
var status=new MultiLearnStatus(G3LAST+1);
  getMoveStatus(x,move,100,status);
  if(status.hasMethod(GAME_RUBYSAPPHIRE,GAME_RUBYSAPPHIRE,
     LS_XDPURIFY)){
    window.console.log("xdpurifyunable wrong: "+x+", "+move);
  }
}

function xdtutorable(x,move){
  "use strict";
var status=new MultiLearnStatus(G3LAST+1);
  getMoveStatus(x,move,100,status);
  if(!status.hasMethod(GAME_RUBYSAPPHIRE,GAME_RUBYSAPPHIRE,
     LS_XDMOVETUTOR)){
    window.console.log("xdtutorable wrong: "+getNameOfPokemon(x)+", "+getNameOfMove(move));
  }
}

function xdtutorunable(x,move){
  "use strict";
var status=new MultiLearnStatus(G3LAST+1);
  getMoveStatus(x,move,100,status);
  if(status.hasMethod(GAME_RUBYSAPPHIRE,GAME_RUBYSAPPHIRE,
     LS_XDMOVETUTOR)){
    window.console.log("xdtutorunable wrong: "+x+", "+move);
  }
}
//!ENDNOPHP

function writemoveex(s,/*byref*/status,pkmn,move){
 "use strict";
if((s===null || typeof s==="undefined") || s.isEmpty()){
  if(status)status[0]=false;
  return "";
 }
 var games=array(
   INTL("Red/Blue"),INTL("Yellow"),
   INTL("Gold/Silver"),INTL("Crystal"),
   INTL("Ruby/Sapphire"),INTL("FireRed"),
   INTL("LeafGreen"),INTL("Emerald"),
   INTL("Diamond/Pearl"),
   INTL("Platinum"),
   INTL("HeartGold/SoulSilver"),
   INTL("Black/White"),
   INTL("Black/White 2")
 );
 var uniques=s.getUnique();
 var html=(count(uniques)>1) ? array("<ul>") : array();
 var st=s.getStatuses();
 var lastGame=s.getSize()-1;
 if(status)status[0]=true;
 var lastgamesstr=null;
 for(var i=0;i<count(uniques);i++){
   var mj=uniques[i][0];
   var games1=array();
   var gamesstr=array();
   for(var j=0;j<count(uniques[i][1]);j++){
    var str=games[uniques[i][1][j]];
    if(strlen(str)>0){
     games1.push(uniques[i][1][j]);
    }
   }
   var gen3=0;
   var gen4=0;
   var gen5=0;
   if(arrayIndexOf(games1,GAME_RUBYSAPPHIRE)>=0 &&
       arrayIndexOf(games1,GAME_EMERALD)>=0 &&
       arrayIndexOf(games1,GAME_FIRERED)>=0 &&
       arrayIndexOf(games1,GAME_LEAFGREEN)>=0){
    gen3=1;
   }
   if(arrayIndexOf(games1,GAME_DIAMONDPEARL)>=0 &&
       arrayIndexOf(games1,GAME_PLATINUM)>=0 &&
       arrayIndexOf(games1,GAME_HGSS)>=0){
    gen4=1;
   }
   if(arrayIndexOf(games1,GAME_BLACKWHITE)>=0 &&
       arrayIndexOf(games1,GAME_BLACKWHITE2)>=0){
    gen5=1;
   }
   for(j=0;j<count(games1);j++){
     var g=games1[j];
     if(g>=G3FIRST && g<=G5LAST && gen3>0 && gen4>0 && gen5>0){
       if(gen3===1){
         if(move<=251 && pkmn<=251) // don't push gamesstr if it's a newer move since it covers all games
           gamesstr.push(INTL("Ruby/Sapphire Versions and Later"));
         gen3=2; gen4=2; gen5=2; }
       continue;
     }
     if(g>=G3FIRST && g<=G4LAST && gen3>0 && gen4>0){
       if(gen3===1){
         if(lastGame<=G4LAST){
          if(move<=251 && pkmn<=251)
            gamesstr.push(INTL("Ruby/Sapphire Versions and Later"));
         } else {
          if(move<=251 && pkmn<=251)
            gamesstr.push(INTL("Ruby/Sapphire Versions and Later, but Before Black/White"));
          else
            gamesstr.push(INTL("Before Black/White"));
         }
         gen3=2; gen4=2; }
       continue;
     }
     if(g>=G4FIRST && g<=G5LAST && gen4>0 && gen5>0){
       if(gen4===1){
         if(move<=354 && pkmn<=386) // don't push gamesstr if it's a newer move since it covers all games
           gamesstr.push(INTL("Diamond/Pearl Versions and Later"));
         gen4=2; gen5=2; }
       continue;
     }
     if(g>=G3FIRST && g<=G3LAST && gen3>0){
       if(gen3===1){
         if(lastGame<=G3LAST){
          if(move<=251 && pkmn<=251)
            gamesstr.push(INTL("Ruby/Sapphire Versions and Later"));
         } else {
          if(move<=251 && pkmn<=251)
             gamesstr.push(INTL("Ruby/Sapphire Versions and Later, but Before Diamond/Pearl"));
          else
             gamesstr.push(INTL("Before Diamond/Pearl"));
         }
         gen3=2; }
       continue;
     }
     if(g>=G4FIRST && g<=G4LAST && gen4>0){
       if(gen4===1){
         if(lastGame<=G4LAST){
          if(move<=354 && pkmn<=386)
            gamesstr.push(INTL("Diamond/Pearl Versions and Later"));
         } else {
          if(move<=354 && pkmn<=386)
            gamesstr.push(INTL("Diamond/Pearl Versions and Later, but Before Black/White"));
          else
            gamesstr.push(INTL("Before Black/White"));
         }
        gen4=2; }
       continue;
     }
     if(g>=G5FIRST && g<=G5LAST && gen5>0){
       if(gen5===1){
          if(move<=468 && pkmn<=493) // don't push gamesstr if it's a newer move since it covers all games
              gamesstr.push(INTL("Black/White Versions and Later"));
           gen5=2; }
       continue;
     }
     gamesstr.push(games[g]);
   }
   var games2=implode("; ",gamesstr);
   if(strlen(games2)>0){
     games2=concat(games2,": ");
   }
   var mj2=mj[2];
   var beginline=(count(uniques)===1) ? "" : "<li>";
   var endline=(count(uniques)===1) ? "" : "</li>";
   var aspkmn=(mj2 && mj2!==0) ? sprintf(INTL(" (as %s)"),pkmnlink(mj[2])) : "";
   if(count(games1)>0){
    switch(mj[0]){
     case LS_LEVEL:
      pushMultiple(html,beginline,games2,sprintf(INTL("Level %d"),mj[1]),aspkmn,endline);
      break;
     case LS_LEVELWHENBRED:
      pushMultiple(html,beginline,games2,
          movecheckerlink(sprintf(INTL("Level %d, if bred by two parents with the move"),mj[1]),pkmn),aspkmn,endline);
      break;
     case LS_TM:
      pushMultiple(html,beginline,games2,sprintf(INTL("TM%02d"),mj[1]+1),aspkmn,endline);
      break;
     case LS_HM:
      pushMultiple(html,beginline,games2,sprintf(INTL("HM%02d"),mj[1]+1),aspkmn,endline);
      break;
     case LS_EGGMOVE:
      pushMultiple(html,beginline,games2,movecheckerlink(INTL("Egg Move"),pkmn,move),aspkmn,endline);
      break;
     case LS_MOVETUTOR:
      pushMultiple(html,beginline,games2,INTL("Move Tutor"),aspkmn,endline);
      break;
     case LS_MOVETUTOREX:
      pushMultiple(html,beginline,games2,INTL("Move Tutor: "),mj[1][1],aspkmn,endline);
      break;
     case LS_MOVERELEARNER:
      pushMultiple(html,beginline,games2,INTL("Move Maniac"),aspkmn,endline);
      break;
     case LS_MOVERELEARNERGS:
      pushMultiple(html,beginline,games2,INTL("Move Relearner (Stadium 2 [known as Stadium GS in Japan], after beating Lance)"),aspkmn,endline);
      break;
     case LS_EVENT:
      if(mj[1][0]===-1){
       pushMultiple(html,beginline,games2,INTL("Pok&eacute;mon Distribution"),": ",mj[1][1],aspkmn,endline);
      } else {
       pushMultiple(html,beginline,games2,INTL("Pok&eacute;mon Distribution"),": ",mj[1][1],sprintf(INTL(" (ID: %d)"),mj[1][0]),aspkmn,endline);
      }
      break;
     case LS_SKETCH:
      pushMultiple(html,beginline,games2,INTL("Sketch"),aspkmn,endline);
      break;
     case LS_SHEDINJA:
      pushMultiple(html,beginline,games2,sprintf(INTL("From Ninjask when Nincada evolves at level %d"),mj[1]),aspkmn,endline);
      break;
     case LS_VOLTTACKLE:
      pushMultiple(html,beginline,games2,
         movecheckerlink(INTL("Egg Move if parent is Pikachu or Raichu with Light Ball"),pkmn,move),aspkmn,endline);
      break;
     case LS_ROTOM:
      pushMultiple(html,beginline,games2,INTL("Special move"),aspkmn,endline);
      break;
     case LS_XDPURIFY:
      pushMultiple(html,beginline,INTL("Pok&eacute;mon XD: Learned when purified"),aspkmn,endline);
      break;
     case LS_XDMOVETUTOR:
      pushMultiple(html,beginline,INTL("Pok&eacute;mon XD: Move Tutor"),aspkmn,endline);
      break;
    }
   }
 }
 if(count(uniques)>1){
  pushMultiple(html,"</ul>");
 }
 return implode("",html);
}