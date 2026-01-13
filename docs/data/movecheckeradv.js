/* global ChainBreeding, G2LAST, G3FIRST, G3LAST, G4FIRST, G4LAST, G5FIRST, G5LAST, GAMELAST, GAME_BLACKWHITE, GAME_BLACKWHITE2, GAME_CRYSTAL, GAME_DIAMONDPEARL, GAME_EMERALD, GAME_FIRERED, GAME_GOLDSILVER, GAME_HGSS, GAME_LEAFGREEN, GAME_PLATINUM, GAME_REDBLUE, GAME_RUBYSAPPHIRE, GAME_YELLOW, GC_DEOXYSA, GC_DEOXYSD, GC_DEOXYSS, GC_ROTOMFAN, GC_ROTOMFROST, GC_ROTOMH, GC_ROTOMM, GC_ROTOMW, GC_SHAYMINS, GEN_LASTGENERATION, INTL, LS_EGGMOVE, LS_EVENT, LS_HM, LS_LEVEL, LS_LEVELWHENBRED, LS_MOVERELEARNER, LS_MOVERELEARNERGS, LS_MOVETUTOR, LS_MOVETUTOREX, LS_ROTOM, LS_SHEDINJA, LS_SKETCH, LS_TM, LS_VOLTTACKLE, LS_XDMOVETUTOR, LS_XDPURIFY, MS_EGG, MS_EVENT, MultiLearnStatus, array, arrayIndexOf, array_push, bw2moves, bw2tutormoves, bweggmoves, bwmachinemoves, bwmachines, bwmoves, count, crystaleggmoves, crystalmachinemoves, crystalmachines, crystalmoves, crystaltutormoves, dpeggmoves, dpmachinemoves, dpmachines, dpmoves, dsevents, emmoves, emtutor, findLevelUpMove, frlgmoves, frlgtutor, gbaevents, gen5events, getMoveCount, getMoveStatus, getMoveStatusGB, gseggmoves, gsmachinemoves, gsmoves, hasMove, hasTMMove, hgsseggmoves, hgssmachinemoves, hgssmachines, hgssmoves, hgsstutormoves, implode, isLegalCombinationGB, isset, minimumlevels, nextForms, numberToIndex, previousForms, ptmoves, pttutormoves, pushMultiple, rbmachinemoves, rbmachines, rbmoves, rusaEggMoves, rusaMachineMoves, rusaMachines, rusaMoves, writeChainBreeding, writeInheritanceChainsGB, writemove2, writemoveex, xdMewMoves, xdnightmare, xdpurifylevel, xdpurifymoves, xdselfdestruct, xdskyattack, xdtutors, yellowmachinemoves, yellowmoves */
var gen1events=array(
array(25,-1,"Pokemon Stadium",57,0,0,0,0,-1),
array(54,-1,"Pokemon Stadium",133,0,0,0,0,-1)
);
var gen2events=array(
array(83,2000,"STADIUM (Stadium 2)",226,0,0,0,5),
array(207,2000,"STADIUM (Stadium 2)",89, 40, 68, 17,5),
array(147,-1,"Pokemon Crystal",245,0,0,0,0),
array(172,-1,"Pokemon Crystal Odd Egg",146,0,0,0,5),
array(173,-1,"Pokemon Crystal Odd Egg",146,0,0,0,5),
array(174,-1,"Pokemon Crystal Odd Egg",146,0,0,0,5),
array(238,-1,"Pokemon Crystal Odd Egg",146,0,0,0,5),
array(239,-1,"Pokemon Crystal Odd Egg",146,0,0,0,5),
array(240,-1,"Pokemon Crystal Odd Egg",146,0,0,0,5),
array(236,-1,"Pokemon Crystal Odd Egg",146,0,0,0,5),
array(1,-1,"Pokemon Center NY",88,0,0,0,-1),
array(1,-1,"Pokemon Center NY",246,0,0,0,-1),
array(4,-1,"Pokemon Center NY",242,0,0,0,-1),
array(7,-1,"Pokemon Center NY",192,0,0,0,-1),
array(21,-1,"Pokemon Center NY",49,0,0,0,-1),
array(25,-1,"Pokemon Center NY",19,0,0,0,-1),
array(29,-1,"Pokemon Center NY",142,0,0,0,-1),
array(29,-1,"Pokemon Center NY",186,0,0,0,-1),
array(29,-1,"Pokemon Center NY",236,0,0,0,-1),
array(32,-1,"Pokemon Center NY",142,0,0,0,-1),
array(32,-1,"Pokemon Center NY",186,0,0,0,-1),
array(32,-1,"Pokemon Center NY",234,0,0,0,-1),
array(41,-1,"Pokemon Center NY",175,0,0,0,-1),
array(43,-1,"Pokemon Center NY",73,0,0,0,-1),
array(46,-1,"Pokemon Center NY",235,0,0,0,-1),
array(54,-1,"Pokemon Center NY",80,0,0,0,-1),
array(54,-1,"Pokemon Center NY",161,0,0,0,-1),
array(60,-1,"Pokemon Center NY",74,0,0,0,-1),
array(60,-1,"Pokemon Center NY",142,0,0,0,-1),
array(60,-1,"Pokemon Center NY",186,0,0,0,-1),
array(63,-1,"Pokemon Center NY",193,0,0,0,-1),
array(66,-1,"Pokemon Center NY",37,0,0,0,-1),
array(66,-1,"Pokemon Center NY",206,0,0,0,-1),
array(69,-1,"Pokemon Center NY",142,0,0,0,-1),
array(69,-1,"Pokemon Center NY",186,0,0,0,-1),
array(72,-1,"Pokemon Center NY",109,0,0,0,-1),
array(74,-1,"Pokemon Center NY",229,0,0,0,-1),
array(77,-1,"Pokemon Center NY",67,0,0,0,-1),
array(81,-1,"Pokemon Center NY",97,0,0,0,-1),
array(83,-1,"Pokemon Center NY",210,0,0,0,-1),
array(84,-1,"Pokemon Center NY",67,0,0,0,-1),
array(86,-1,"Pokemon Center NY",175,0,0,0,-1),
array(95,-1,"Pokemon Center NY",159,0,0,0,-1),
array(96,-1,"Pokemon Center NY",133,0,0,0,-1),
array(98,-1,"Pokemon Center NY",232,0,0,0,-1),
array(100,-1,"Pokemon Center NY",97,0,0,0,-1),
array(102,-1,"Pokemon Center NY",230,0,0,0,-1),
array(104,-1,"Pokemon Center NY",31,0,0,0,-1),
array(108,-1,"Pokemon Center NY",3,0,0,0,-1),
array(113,-1,"Pokemon Center NY",230,0,0,0,-1),
array(114,-1,"Pokemon Center NY",235,0,0,0,-1),
array(115,-1,"Pokemon Center NY",185,0,0,0,-1),
array(116,-1,"Pokemon Center NY",114,0,0,0,-1),
array(118,-1,"Pokemon Center NY",14,0,0,0,-1),
array(120,-1,"Pokemon Center NY",239,0,0,0,-1),
array(122,-1,"Pokemon Center NY",170,0,0,0,-1),
array(123,-1,"Pokemon Center NY",49,0,0,0,-1),
array(127,-1,"Pokemon Center NY",88,0,0,0,-1),
array(127,-1,"Pokemon Center NY",186,0,0,0,-1),
array(128,-1,"Pokemon Center NY",98,0,0,0,-1),
array(129,-1,"Pokemon Center NY",145,0,0,0,-1),
array(129,-1,"Pokemon Center NY",179,0,0,0,-1),
array(131,-1,"Pokemon Center NY",44,0,0,0,-1),
array(131,-1,"Pokemon Center NY",248,0,0,0,-1),
array(133,-1,"Pokemon Center NY",74,0,0,0,-1),
array(137,-1,"Pokemon Center NY",112,0,0,0,-1),
array(138,-1,"Pokemon Center NY",88,0,0,0,-1),
array(140,-1,"Pokemon Center NY",88,0,0,0,-1),
array(142,-1,"Pokemon Center NY",88,0,0,0,-1),
array(143,-1,"Pokemon Center NY",142,0,0,0,-1),
array(143,-1,"Pokemon Center NY",150,0,0,0,-1),
array(143,-1,"Pokemon Center NY",186,0,0,0,-1),
array(147,-1,"Pokemon Center NY",56,0,0,0,-1),
array(152,-1,"Pokemon Center NY",80,0,0,0,-1),
array(155,-1,"Pokemon Center NY",38,0,0,0,-1),
array(158,-1,"Pokemon Center NY",66,0,0,0,-1),
array(161,-1,"Pokemon Center NY",146,0,0,0,-1),
array(163,-1,"Pokemon Center NY",101,0,0,0,-1),
array(165,-1,"Pokemon Center NY",112,0,0,0,-1),
array(167,-1,"Pokemon Center NY",74,0,0,0,-1),
array(170,-1,"Pokemon Center NY",113,0,0,0,-1),
array(172,-1,"Pokemon Center NY",47,0,0,0,-1),
array(172,-1,"Pokemon Center NY",80,0,0,0,-1),
array(172,-1,"Pokemon Center NY",184,0,0,0,-1),
array(173,-1,"Pokemon Center NY",80,0,0,0,-1),
array(173,-1,"Pokemon Center NY",129,0,0,0,-1),
array(173,-1,"Pokemon Center NY",184,0,0,0,-1),
array(174,-1,"Pokemon Center NY",80,0,0,0,-1),
array(174,-1,"Pokemon Center NY",102,0,0,0,-1),
array(174,-1,"Pokemon Center NY",184,0,0,0,-1),
array(177,-1,"Pokemon Center NY",219,0,0,0,-1),
array(183,-1,"Pokemon Center NY",56,0,0,0,-1),
array(183,-1,"Pokemon Center NY",146,0,0,0,-1),
array(183,-1,"Pokemon Center NY",184,0,0,0,-1),
array(185,-1,"Pokemon Center NY",164,0,0,0,-1),
array(187,-1,"Pokemon Center NY",97,0,0,0,-1),
array(190,-1,"Pokemon Center NY",102,0,0,0,-1),
array(191,-1,"Pokemon Center NY",150,0,0,0,-1),
array(193,-1,"Pokemon Center NY",186,0,0,0,-1),
array(193,-1,"Pokemon Center NY",211,0,0,0,-1),
array(194,-1,"Pokemon Center NY",184,0,0,0,-1),
array(194,-1,"Pokemon Center NY",187,0,0,0,-1),
array(198,-1,"Pokemon Center NY",251,0,0,0,-1),
array(200,-1,"Pokemon Center NY",95,0,0,0,-1),
array(202,-1,"Pokemon Center NY",102,0,0,0,-1),
array(204,-1,"Pokemon Center NY",164,0,0,0,-1),
array(206,-1,"Pokemon Center NY",31,0,0,0,-1),
array(206,-1,"Pokemon Center NY",32,0,0,0,-1),
array(209,-1,"Pokemon Center NY",142,0,0,0,-1),
array(211,-1,"Pokemon Center NY",38,0,0,0,-1),
array(214,-1,"Pokemon Center NY",69,0,0,0,-1),
array(214,-1,"Pokemon Center NY",88,0,0,0,-1),
array(215,-1,"Pokemon Center NY",236,0,0,0,-1),
array(216,-1,"Pokemon Center NY",230,0,0,0,-1),
array(220,-1,"Pokemon Center NY",18,0,0,0,-1),
array(223,-1,"Pokemon Center NY",54,0,0,0,-1),
array(223,-1,"Pokemon Center NY",133,0,0,0,-1),
array(225,-1,"Pokemon Center NY",6,0,0,0,-1),
array(225,-1,"Pokemon Center NY",191,0,0,0,-1),
array(226,-1,"Pokemon Center NY",16,0,0,0,-1),
array(227,-1,"Pokemon Center NY",210,0,0,0,-1),
array(231,-1,"Pokemon Center NY",71,0,0,0,-1),
array(231,-1,"Pokemon Center NY",227,0,0,0,-1),
array(234,-1,"Pokemon Center NY",219,0,0,0,-1),
array(236,-1,"Pokemon Center NY",99,0,0,0,-1),
array(238,-1,"Pokemon Center NY",80,0,0,0,-1),
array(238,-1,"Pokemon Center NY",118,0,0,0,-1),
array(239,-1,"Pokemon Center NY",228,0,0,0,-1),
array(240,-1,"Pokemon Center NY",185,0,0,0,-1),
array(246,-1,"Pokemon Center NY",99,0,0,0,-1)
);

///////////////////////////////////////////////////////////////////////////

function isXDPurifyMove(pkmn,move,maxlevel){
 // global $xdpurifymoves, $xdpurifylevel;
 "use strict";
pkmn=numberToIndex(pkmn);
 if(pkmn<0||pkmn>=xdpurifymoves.length||move<0||move>354)
  return false;
 var m=xdpurifymoves[pkmn];
 return (arrayIndexOf(m,move)!==-1) && xdpurifylevel[pkmn]<=maxlevel;
}
function canLearnMoveXDTutor(pkmn,move){
 // global $xdMewMoves, $xdtutors, $xdselfdestruct, $xdskyattack, $xdnightmare;
 // global $frlgtutor, $emtutor;
 "use strict";
pkmn=numberToIndex(pkmn);
 if(pkmn<0||(pkmn>386)||move<0||move>354)
  return false;
 if(pkmn===151 && arrayIndexOf(xdMewMoves,move)!==-1)
  return true;
 if(arrayIndexOf(xdtutors,move)===-1)
  return false;
 if(move===120)
  return (arrayIndexOf(xdselfdestruct,pkmn)!==-1);
 if(move===143)
  return (arrayIndexOf(xdskyattack,pkmn)!==-1);
 if(move===171)
  return (arrayIndexOf(xdnightmare,pkmn)!==-1);
 return hasMove(pkmn,move,frlgtutor) || hasMove(pkmn,move,emtutor);
}

/////////////////////////////////////////////////

function isValidPokemonMoveGeneration(pkmn,move,gen){
 "use strict";
pkmn=numberToIndex(pkmn);
 if(pkmn<0||move<0)return false;
 if(gen===3){
  if((pkmn>386)||move>354)
   return false;
 } else if(gen===4){
  if(!(move<=468 && (pkmn<=493)))
   return false;
 } else if(gen===1){
  if(pkmn>151||move>0xa5)
   return false;
 } else if(gen===2){
  if(pkmn>251||move>251)
   return false;
 } else {
  if(move>getMoveCount())
   return false;
 }
 return true;
}

function canLearnMoveEggGeneration(pkmn,move,gen){
 "use strict";
 var status=null;
if(!isValidPokemonMoveGeneration(pkmn,move,gen))return false;
 if(gen===1 || gen===2){
  status=new MultiLearnStatus(G2LAST+1);
  getMoveStatus(pkmn,move,100,status);
  return status.hasMethod(GAME_GOLDSILVER,GAME_CRYSTAL,LS_EGGMOVE);
 }
 status=new MultiLearnStatus(GAMELAST+1);
 getMoveStatus(pkmn,move,100,status);
 if(gen===3){
  return status.hasMethod(G3FIRST,G3LAST,LS_EGGMOVE);
 } else if(gen===4){
  return status.hasMethod(G4FIRST,G4LAST,LS_EGGMOVE);
 } else if(gen===5){
  return status.hasMethod(G5FIRST,G5LAST,LS_EGGMOVE);
 } else {
  return status.hasMethod(G3FIRST,GAMELAST,LS_EGGMOVE);
 }
}

function canLearnMoveNonEggGeneration(pkmn,move,gen){
 "use strict";
 var status=null;
if(!isValidPokemonMoveGeneration(pkmn,move,gen))return false;
 if(gen===1 || gen===2){
  status=new MultiLearnStatus(G2LAST+1);
  getMoveStatusGB(pkmn,move,100,status);
  return status.hasOtherThan(GAME_REDBLUE,GAME_CRYSTAL,LS_EGGMOVE);
 }
 status=new MultiLearnStatus(GAMELAST+1);
 getMoveStatus(pkmn,move,100,status);
 if(gen===3){
  return status.hasOtherThan(G3FIRST,G3LAST,LS_EGGMOVE);
 } else if(gen===4){
  return status.hasOtherThan(G4FIRST,G4LAST,LS_EGGMOVE);
 } else if(gen===5){
  return status.hasOtherThan(G5FIRST,G5LAST,LS_EGGMOVE);
 } else {
  return status.hasOtherThan(G3FIRST,GAMELAST,LS_EGGMOVE);
 }
}

function maxValue(arr){
 "use strict";
var v=null;
 for(var i=0;i<arr.length;i++){
   if((v===null || typeof v==="undefined") || arr[i]>v)v=arr[i];
 }
 return v;
}

function isBaby(pkmn,generation){
 // global $previousForms,$nextForms;
 "use strict";
if(!isValidPokemonMoveGeneration(pkmn,1,generation)){
  return false;
 }
 pkmn=numberToIndex(pkmn);
 var nextFormsCount=count(nextForms[pkmn]);
 var validForms=0;
 for(var i=0;i<nextFormsCount;i++){
  if(isValidPokemonMoveGeneration(nextForms[pkmn][i],1,generation)){
   validForms+=1;
  }
 }
 if(validForms===0)return false;
 var prevEvolution=previousForms[pkmn];
 if(prevEvolution!==pkmn &&
    isValidPokemonMoveGeneration(prevEvolution,1,generation))return false;
 return true;
}

function isPokemon(pkmn,v){
 // global $previousForms;
 //hack for now
 "use strict";
pkmn=numberToIndex(pkmn);
 if(pkmn>493 && pkmn<=649 && pkmn===v)return true;
 while(true){
   if(pkmn===v)return true;
   var prevEvolution=previousForms[pkmn];
   if(prevEvolution===pkmn)return false;
   pkmn=prevEvolution;
 }
}

function getEggMoveGames2(status,firstgen,lastgen){
 "use strict";
var result=0;
 if(firstgen<=3 && lastgen>=3){
 if(status.hasMethod(GAME_RUBYSAPPHIRE,GAME_RUBYSAPPHIRE,LS_EGGMOVE))
  result|=1;
 if(status.hasMethod(GAME_FIRERED,GAME_FIRERED,LS_EGGMOVE))
  result|=2;
 if(status.hasMethod(GAME_EMERALD,GAME_EMERALD,LS_EGGMOVE))
  result|=4;
 if(status.hasMethod(GAME_EMERALD,GAME_EMERALD,LS_VOLTTACKLE))
   result|=4;
}
 if(firstgen<=4 && lastgen>=4){
  if(status.hasMethod(GAME_DIAMONDPEARL,GAME_DIAMONDPEARL,LS_EGGMOVE))
   result|=8;
  if(status.hasMethod(GAME_DIAMONDPEARL,GAME_DIAMONDPEARL,LS_VOLTTACKLE))
   result|=8;
  if(status.hasMethod(GAME_HGSS,GAME_HGSS,LS_EGGMOVE))
   result|=16;
  if(status.hasMethod(GAME_HGSS,GAME_HGSS,LS_VOLTTACKLE))
   result|=16;
 }
 if(firstgen<=5 && lastgen>=5){
  if(status.hasMethod(GAME_BLACKWHITE,GAME_BLACKWHITE,LS_EGGMOVE))
   result|=32;
  if(status.hasMethod(GAME_BLACKWHITE,GAME_BLACKWHITE,LS_VOLTTACKLE))
   result|=32;
 }
 return result;
}

function isSketchableMove(move,gen){
 "use strict";
if(gen===1 || gen===2){
  var sketchmoves=array(102,118,119,120,144,153,214,165,166);
  return arrayIndexOf(sketchmoves,move)<0;
 }
 if(gen===3){
  if(move===144 || move===102)return false;
 }
 return move!==166 && move!==165 && move!==448;
}

function getMoveStatus(pkmn,move,maxlevel,/*byref*/status,forpkmn/*=null*/){
  //global $dpmoves,$ptmoves,$hgssmoves;
  //global $dpmachinemoves,$dpmachines;
  //global $previousForms,$gen5events;
  //global $dpeggmoves,$hgsseggmoves;
  //global $hgssmachinemoves,$hgssmachines;
  //global $pttutormoves,$hgsstutormoves,$minimumlevels;
  //global $movenames,$pokemonnames,$dsevents,$gbaevents;
 // global $rusaMoves,$rusaEggMoves,$rusaMachineMoves,$frlgmoves,$frlgtutor,$emmoves,$emtutor,$rusaMachines;
 //global $bwmoves,$bwmachines,$bwmachinemoves,$bweggmoves,$bw2tutormoves,$bw2moves;
  "use strict";
  var j=0;
  var evt=0;
  var s=0;
  var arr=null;
var aspkmn=(!forpkmn||forpkmn===pkmn) ? 0 : pkmn;
  var minlevel=(isset(minimumlevels[pkmn])) ? minimumlevels[pkmn] : null;
  var machine=0;
  var v=0;
  if((minlevel===null || typeof minlevel==="undefined"))minlevel=1;
  if(pkmn===235 && isSketchableMove(move,3)){
   if(move<=354){
    status.addLearnMethodAs(GAME_RUBYSAPPHIRE,LS_SKETCH,0,aspkmn);
    status.addLearnMethodAs(GAME_FIRERED,LS_SKETCH,0,aspkmn);
    status.addLearnMethodAs(GAME_LEAFGREEN,LS_SKETCH,0,aspkmn);
    status.addLearnMethodAs(GAME_EMERALD,LS_SKETCH,0,aspkmn);
   }
  }
  if(pkmn===235 && isSketchableMove(move,4)){
   if(move<=468){
    status.addLearnMethodAs(GAME_DIAMONDPEARL,LS_SKETCH,0,aspkmn);
    status.addLearnMethodAs(GAME_PLATINUM,LS_SKETCH,0,aspkmn);
    status.addLearnMethodAs(GAME_HGSS,LS_SKETCH,0,aspkmn);
   }
  }
  if(pkmn===235 && isSketchableMove(move,5)){
   status.addLearnMethodAs(GAME_BLACKWHITE,LS_SKETCH,0,aspkmn);
   status.addLearnMethodAs(GAME_BLACKWHITE2,LS_SKETCH,0,aspkmn);
   return;
  }
  if(pkmn===292){
   //Shedinja can have additional moves when Nincada evolves into Ninjask
   //at the right level
   // NOTE: Not in Black/White
   v=maxValue(findLevelUpMove(291,move,dpmoves,maxlevel));
   if((v!==null && typeof v!=="undefined") && v>=20 && v<=maxlevel){
    status.addLearnMethodAs(GAME_DIAMONDPEARL,LS_SHEDINJA,v,aspkmn);
   }
   v=maxValue(findLevelUpMove(291,move,ptmoves,maxlevel));
   if((v!==null && typeof v!=="undefined") && v>=20 && v<=maxlevel){
    status.addLearnMethodAs(GAME_PLATINUM,LS_SHEDINJA,v,aspkmn);
   }
   v=maxValue(findLevelUpMove(291,move,hgssmoves,maxlevel));
   if((v!==null && typeof v!=="undefined") && v>=20 && v<=maxlevel){
    status.addLearnMethodAs(GAME_HGSS,LS_SHEDINJA,v,aspkmn);
   }
  }
  v=findLevelUpMove(pkmn,move,bwmoves,maxlevel);
  for(j=0;j<v.length;j++){
    status.addLearnMethodAs(GAME_BLACKWHITE,
       (v[j]===0 || v[j]<minlevel) ? LS_MOVERELEARNER : ((v[j]>maxlevel) ? LS_LEVELWHENBRED : LS_LEVEL),v[j],aspkmn);
  }
  v=findLevelUpMove(pkmn,move,bw2moves,maxlevel);
  for(j=0;j<v.length;j++){
    status.addLearnMethodAs(GAME_BLACKWHITE2,
       (v[j]===0 || v[j]<minlevel) ? LS_MOVERELEARNER : ((v[j]>maxlevel) ? LS_LEVELWHENBRED : LS_LEVEL),v[j],aspkmn);
  }
   if(hasMove(pkmn,move,bweggmoves)){
    status.addLearnMethodAs(GAME_BLACKWHITE,LS_EGGMOVE,0,aspkmn);
    status.addLearnMethodAs(GAME_BLACKWHITE2,LS_EGGMOVE,0,aspkmn);
   }
   machine=hasTMMove(pkmn,move,bwmachinemoves,bwmachines);
   if(machine!==-1){
    status.addLearnMethodAs(GAME_BLACKWHITE,(machine>=95) ? LS_HM : LS_TM,(machine>=95) ? machine-95 : machine,aspkmn);
    status.addLearnMethodAs(GAME_BLACKWHITE2,(machine>=95) ? LS_HM : LS_TM,(machine>=95) ? machine-95 : machine,aspkmn);
   } else {
    // check new TMs manually, as there are very few changes
    if((pkmn===167 || pkmn===168) && move===404){
     status.addLearnMethodAs(GAME_BLACKWHITE2,LS_TM,80,aspkmn);
    }
    if((pkmn===509 || pkmn===510) && move===369){
     status.addLearnMethodAs(GAME_BLACKWHITE2,LS_TM,88,aspkmn);
    }
    if((pkmn===599 || pkmn===600 || pkmn===601) && move===528){
     status.addLearnMethodAs(GAME_BLACKWHITE2,LS_TM,92,aspkmn);
    }
   }
   if(hasMove(pkmn,move,bw2tutormoves)){
    status.addLearnMethodAs(GAME_BLACKWHITE2,LS_MOVETUTOR,0,aspkmn);
   }
  if((pkmn===754 && move===558)||
    (pkmn===753 && move===559)){
    // Black/White Kyurem [TODO]
    status.addLearnMethodAs(GAME_BLACKWHITE2,LS_ROTOM,0,aspkmn);
  }
   var gen5eventslength=gen5events.length;
   var dseventslength=dsevents.length;
   var gbaeventslength=gbaevents.length;
   for(j=0;j<gen5eventslength;j++){
     evt=gen5events[j];
     if(!evt)continue;
    if(evt[0]===pkmn && (evt[3]===move || evt[4]===move || evt[5]===move ||
        evt[6]===move) && evt[7]<=maxlevel){
     if(count(evt)>8 && evt[8]===1){
      if(forpkmn && forpkmn!==pkmn)
       continue;
     }
     s=(evt[7]<0) ? LS_MOVETUTOREX : LS_EVENT;
     status.addLearnMethodAs(GAME_BLACKWHITE,s,array(evt[1],evt[2]),aspkmn);
     status.addLearnMethodAs(GAME_BLACKWHITE2,s,array(evt[1],evt[2]),aspkmn);
    }
   }
  if(isValidPokemonMoveGeneration(pkmn,move,4)
    /* && (forpkmn==null || isValidPokemonMoveGeneration(forpkmn,move,4)) */
    ){
   // Generation IV
   v=findLevelUpMove(pkmn,move,dpmoves,maxlevel);
   for(j=0;j<v.length;j++){
    status.addLearnMethodAs(GAME_DIAMONDPEARL,
       (v[j]===0 || v[j]<minlevel) ? LS_MOVERELEARNER : ((v[j]>maxlevel) ? LS_LEVELWHENBRED : LS_LEVEL),v[j],aspkmn);
   }
   v=findLevelUpMove(pkmn,move,ptmoves,maxlevel);
   for(j=0;j<v.length;j++){
    status.addLearnMethodAs(GAME_PLATINUM,
       (v[j]===0 || v[j]<minlevel) ? LS_MOVERELEARNER : ((v[j]>maxlevel) ? LS_LEVELWHENBRED : LS_LEVEL),v[j],aspkmn);
   }
   v=findLevelUpMove(pkmn,move,hgssmoves,maxlevel);
   for(j=0;j<v.length;j++){
    status.addLearnMethodAs(GAME_HGSS,
       (v[j]===0 || v[j]<minlevel) ? LS_MOVERELEARNER : ((v[j]>maxlevel) ? LS_LEVELWHENBRED : LS_LEVEL),v[j],aspkmn);
   }
   if(hasMove(pkmn,move,dpeggmoves)){
    status.addLearnMethodAs(GAME_DIAMONDPEARL,LS_EGGMOVE,0,aspkmn);
    status.addLearnMethodAs(GAME_PLATINUM,LS_EGGMOVE,0,aspkmn);
   }
   if(hasMove(pkmn,move,hgsseggmoves)){
    status.addLearnMethodAs(GAME_HGSS,LS_EGGMOVE,0,aspkmn);
   }
   if(pkmn===172 && move===344){
    status.addLearnMethodAs(GAME_DIAMONDPEARL,LS_VOLTTACKLE,0,aspkmn);
    status.addLearnMethodAs(GAME_PLATINUM,LS_VOLTTACKLE,0,aspkmn);
    status.addLearnMethodAs(GAME_HGSS,LS_VOLTTACKLE,0,aspkmn);
    status.addLearnMethodAs(GAME_BLACKWHITE,LS_VOLTTACKLE,0,aspkmn);
   }
   for(j=0;j<dseventslength;j++){
     evt=dsevents[j];
    if(evt[0]===pkmn && (evt[3]===move || evt[4]===move || evt[5]===move ||
        evt[6]===move) && evt[7]<=maxlevel){
     if(count(evt)>8 && evt[8]===1){
      if(forpkmn && forpkmn!==pkmn)
       continue;
     }
     s=(evt[7]<0) ? LS_MOVETUTOREX : LS_EVENT;
     status.addLearnMethodAs(GAME_DIAMONDPEARL,s,array(evt[1],evt[2]),aspkmn);
     status.addLearnMethodAs(GAME_PLATINUM,s,array(evt[1],evt[2]),aspkmn);
     status.addLearnMethodAs(GAME_HGSS,s,array(evt[1],evt[2]),aspkmn);
    }
   }
   //console.log([pkmn,getNameOfPokemon(pkmn),move])
  if((pkmn===GC_ROTOMH && move===315)||
    (pkmn===GC_ROTOMW && move===56)||
    (pkmn===GC_ROTOMFROST && move===59)||
    (pkmn===GC_ROTOMFAN && move===403)||
    (pkmn===GC_ROTOMM && move===437)){
    status.addLearnMethodAs(GAME_PLATINUM,LS_ROTOM,0,aspkmn);
    status.addLearnMethodAs(GAME_HGSS,LS_ROTOM,0,aspkmn);
    status.addLearnMethodAs(GAME_BLACKWHITE,LS_ROTOM,0,aspkmn);
    status.addLearnMethodAs(GAME_BLACKWHITE2,LS_ROTOM,0,aspkmn);
   }
   if(hasMove(pkmn,move,pttutormoves)){
    status.addLearnMethodAs(GAME_PLATINUM,LS_MOVETUTOR,0,aspkmn);
   }
   if(hasMove(pkmn,move,hgsstutormoves)){
    status.addLearnMethodAs(GAME_HGSS,LS_MOVETUTOR,0,aspkmn);
   }
   machine=hasTMMove(pkmn,move,hgssmachinemoves,hgssmachines);
   if(machine!==-1){
    status.addLearnMethodAs(GAME_HGSS,(machine>=92) ? LS_HM : LS_TM,(machine>=92) ? machine-92 : machine,aspkmn);
   }
   machine=hasTMMove(pkmn,move,dpmachinemoves,dpmachines);
   if(machine!==-1){
    if(numberToIndex(pkmn)<=493){
    status.addLearnMethodAs(GAME_DIAMONDPEARL,(machine>=92) ? LS_HM : LS_TM,(machine>=92) ? machine-92 : machine,aspkmn);
    }
    status.addLearnMethodAs(GAME_PLATINUM,(machine>=92) ? LS_HM : LS_TM,(machine>=92) ? machine-92 : machine,aspkmn);
   }
  }
  // Generation III
  if(isValidPokemonMoveGeneration(pkmn,move,3)
    /* && forpkmn==null || isValidPokemonMoveGeneration(forpkmn,move,3)) */
    ){
   for(j=0;j<gbaeventslength;j++){
    evt=gbaevents[j];
    if(evt[0]===pkmn && (evt[3]===move || evt[4]===move || evt[5]===move ||
        evt[6]===move) && evt[7]<=maxlevel){
     s=(evt[7]<0) ? LS_MOVETUTOREX : LS_EVENT;
     status.addLearnMethodAs(GAME_RUBYSAPPHIRE,s,array(evt[1],evt[2]),aspkmn);
     status.addLearnMethodAs(GAME_FIRERED,s,array(evt[1],evt[2]),aspkmn);
     status.addLearnMethodAs(GAME_LEAFGREEN,s,array(evt[1],evt[2]),aspkmn);
     status.addLearnMethodAs(GAME_EMERALD,s,array(evt[1],evt[2]),aspkmn);
    }
   }
   v=0;
   if(pkmn===292){
   //Shedinja can have additional moves when Nincada evolves into Ninjask
   //at the right level
   v=maxValue(findLevelUpMove(291,move,rusaMoves,maxlevel));
   if((v!==null && typeof v!=="undefined") && v>=20 && v<=maxlevel){
    status.addLearnMethodAs(GAME_RUBYSAPPHIRE,LS_SHEDINJA,v,aspkmn);
   }
   v=maxValue(findLevelUpMove(291,move,emmoves,maxlevel));
   if((v!==null && typeof v!=="undefined") && v>=20 && v<=maxlevel){
    status.addLearnMethodAs(GAME_EMERALD,LS_SHEDINJA,v,aspkmn);
   }
   v=maxValue(findLevelUpMove(291,move,frlgmoves,maxlevel));
   if((v!==null && typeof v!=="undefined") && v>=20 && v<=maxlevel){
    status.addLearnMethodAs(GAME_FIRERED,LS_SHEDINJA,v,aspkmn);
    status.addLearnMethodAs(GAME_LEAFGREEN,LS_SHEDINJA,v,aspkmn);
   }
  }
   if(pkmn===386){
    arr=array(array(1, 43, 1, 35, 5, 101, 10, 100, 15, 282, 20, 228, 25, 94, 30, 289, 35, 322, 40, 105, 45, 354, 50, 63));
    v=findLevelUpMove(0,move,arr,maxlevel);
   } else {
    v=findLevelUpMove(pkmn,move,rusaMoves,maxlevel);
   }
   for(j=0;j<v.length;j++){
    status.addLearnMethodAs(GAME_RUBYSAPPHIRE,
      (v[j]===0 || v[j]<minlevel) ? LS_MOVERELEARNER : ((v[j]>maxlevel && maxlevel>=5) ? LS_LEVELWHENBRED : LS_LEVEL),v[j],aspkmn);
   }
   if(maxlevel>=5 && hasMove(pkmn,move,rusaEggMoves)){
    status.addLearnMethodAs(GAME_RUBYSAPPHIRE,LS_EGGMOVE,0,aspkmn);
    status.addLearnMethodAs(GAME_EMERALD,LS_EGGMOVE,0,aspkmn);
    status.addLearnMethodAs(GAME_FIRERED,LS_EGGMOVE,0,aspkmn);
    status.addLearnMethodAs(GAME_LEAFGREEN,LS_EGGMOVE,0,aspkmn);
   }
   if(pkmn===386||pkmn===GC_DEOXYSA){
    arr=array(array(1, 43, 1, 35, 5, 101, 10, 100, 15, 269, 20, 228, 25, 94, 30, 276, 35, 322, 40, 192, 45, 354, 50, 63));
    v=findLevelUpMove(0,move,arr,maxlevel);
    for(j=0;j<v.length;j++){
    status.addLearnMethodAs(GAME_FIRERED,
      (v[j]===0 || v[j]<minlevel) ? LS_MOVERELEARNER : ((v[j]>maxlevel && maxlevel>=5) ? LS_LEVELWHENBRED : LS_LEVEL),v[j],aspkmn);
    }
   }
   if(pkmn===386||pkmn===GC_DEOXYSD){
    arr=array(array(1, 43, 1, 35, 5, 101, 10, 100, 15, 282, 20, 191, 25, 94, 30, 289, 35, 334, 35, 133, 40, 105, 45, 354, 50, 68, 50, 243));
    v=findLevelUpMove(0,move,arr,maxlevel);
    for(j=0;j<v.length;j++){
    status.addLearnMethodAs(GAME_LEAFGREEN,
      (v[j]===0 || v[j]<minlevel) ? LS_MOVERELEARNER : ((v[j]>maxlevel && maxlevel>=5) ? LS_LEVELWHENBRED : LS_LEVEL),v[j],aspkmn);
    }
   }
   if(pkmn!==386){
    v=findLevelUpMove(pkmn,move,frlgmoves,maxlevel);
    for(j=0;j<v.length;j++){
    status.addLearnMethodAs(GAME_FIRERED,
      (v[j]===0 || v[j]<minlevel) ? LS_MOVERELEARNER : ((v[j]>maxlevel && maxlevel>=5) ? LS_LEVELWHENBRED : LS_LEVEL),v[j],aspkmn);
    status.addLearnMethodAs(GAME_LEAFGREEN,
      (v[j]===0 || v[j]<minlevel) ? LS_MOVERELEARNER : ((v[j]>maxlevel && maxlevel>=5) ? LS_LEVELWHENBRED : LS_LEVEL),v[j],aspkmn);
    }
   }
   if(hasMove(pkmn,move,frlgtutor)){
    status.addLearnMethodAs(GAME_FIRERED,LS_MOVETUTOR,0,aspkmn);
    status.addLearnMethodAs(GAME_LEAFGREEN,LS_MOVETUTOR,0,aspkmn);
   }
   if(isXDPurifyMove(pkmn,move,maxlevel)){
    status.addLearnMethodAs(GAME_RUBYSAPPHIRE,LS_XDPURIFY,0,aspkmn);
    status.addLearnMethodAs(GAME_EMERALD,LS_XDPURIFY,0,aspkmn);
    status.addLearnMethodAs(GAME_FIRERED,LS_XDPURIFY,0,aspkmn);
    status.addLearnMethodAs(GAME_LEAFGREEN,LS_XDPURIFY,0,aspkmn);
   }
   if(canLearnMoveXDTutor(pkmn,move)){
    status.addLearnMethodAs(GAME_RUBYSAPPHIRE,LS_XDMOVETUTOR,0,aspkmn);
    status.addLearnMethodAs(GAME_EMERALD,LS_XDMOVETUTOR,0,aspkmn);
    status.addLearnMethodAs(GAME_FIRERED,LS_XDMOVETUTOR,0,aspkmn);
    status.addLearnMethodAs(GAME_LEAFGREEN,LS_XDMOVETUTOR,0,aspkmn);
   }
   if(pkmn===386||pkmn===GC_DEOXYSS){
    arr=array(array(1, 43, 1, 35, 5, 101, 10, 104, 15, 282, 20, 228, 25, 94, 30,
      129, 35, 97, 40, 105, 45, 354, 50, 245));
    v=findLevelUpMove(0,move,arr,maxlevel);
   } else {
    v=findLevelUpMove(pkmn,move,emmoves,maxlevel);
   }
   for(j=0;j<v.length;j++){
    status.addLearnMethodAs(GAME_EMERALD,
      (v[j]===0 || v[j]<minlevel) ? LS_MOVERELEARNER : ((v[j]>maxlevel && maxlevel>=5) ? LS_LEVELWHENBRED : LS_LEVEL),v[j],aspkmn);
   }
   if(pkmn===172 && move===344 && maxlevel>=5){
    status.addLearnMethodAs(GAME_EMERALD,LS_VOLTTACKLE,0,aspkmn);
   }
   if(hasMove(pkmn,move,emtutor)){
    status.addLearnMethodAs(GAME_EMERALD,LS_MOVETUTOR,0,aspkmn);
   }
   machine=hasTMMove(pkmn,move,rusaMachineMoves,rusaMachines);
   if(machine!==-1){
    status.addLearnMethodAs(GAME_RUBYSAPPHIRE,(machine>=50) ? LS_HM : LS_TM,(machine>=50) ? machine-50 : machine,aspkmn);
    status.addLearnMethodAs(GAME_EMERALD,(machine>=50) ? LS_HM : LS_TM,(machine>=50) ? machine-50 : machine,aspkmn);
    status.addLearnMethodAs(GAME_FIRERED,(machine>=50) ? LS_HM : LS_TM,(machine>=50) ? machine-50 : machine,aspkmn);
    status.addLearnMethodAs(GAME_LEAFGREEN,(machine>=50) ? LS_HM : LS_TM,(machine>=50) ? machine-50 : machine,aspkmn);
   }
  }
  // End of checks
  var prevEvolution=previousForms[numberToIndex(pkmn)];
  if(prevEvolution!==pkmn && (prevEvolution!==null && typeof prevEvolution!=="undefined")){
    getMoveStatus(prevEvolution,move,maxlevel,status,pkmn);
  }
  if((forpkmn===null || typeof forpkmn==="undefined") && pkmn===492){
    // get data for Shaymin Sky Forme
    getMoveStatus(GC_SHAYMINS,move,maxlevel,status,pkmn);
  }
}

function cropStatusForGeneration(status,mingeneration,maxgeneration){
 "use strict";
var mingen=array(0,GAME_REDBLUE,GAME_GOLDSILVER,GAME_RUBYSAPPHIRE,GAME_DIAMONDPEARL,GAME_BLACKWHITE);
 var maxgen=array(0,GAME_YELLOW,G2LAST,G3LAST,G4LAST,G5LAST);
 //console.log([mingeneration,maxgeneration])
 status.cropStatus(mingen[mingeneration],maxgen[maxgeneration]);
}


function writemove(pkmn,move,maxlevel,/*byref*/status,maxgeneration/*=null*/){
 "use strict";
if(!maxgeneration)maxgeneration=GEN_LASTGENERATION;
 var mingeneration=(maxgeneration===1 || maxgeneration===2) ? 1 : 3;
 return writemove2(pkmn,move,maxlevel,status,mingeneration,maxgeneration);
}

function writemove2(pkmn,move,maxlevel,/*byref*/status,mingeneration,maxgeneration){
 "use strict";
 var s=null;
if(maxgeneration===1 || maxgeneration===2){
  s=new MultiLearnStatus(G2LAST+1);
  if(isValidPokemonMoveGeneration(pkmn,move,maxgeneration)){
   getMoveStatusGB(pkmn,move,maxlevel,s);
  }
  cropStatusForGeneration(s,mingeneration,maxgeneration);
  return writemoveex(s,status,pkmn,move);
 }
 var lastgame=G3LAST;
 if((maxgeneration===null || typeof maxgeneration==="undefined") || maxgeneration>=4){
  lastgame=G4LAST;
 }
 if((maxgeneration===null || typeof maxgeneration==="undefined") || maxgeneration>=5){
  lastgame=G5LAST;
 }
 //phptime("wmove2a");
 s=new MultiLearnStatus(lastgame+1);
 getMoveStatus(pkmn,move,maxlevel,s);
 cropStatusForGeneration(s,mingeneration,maxgeneration);
 //phptime("wmove2b");
 var ret=writemoveex(s,status,pkmn,move);
 //phptime("wmove2c");
 return ret;
}


function writeInheritanceChains(pkmn,moves,maxlevel,maxgeneration/*=null*/){
 "use strict";
if(maxgeneration===1 || maxgeneration===2){
  return writeInheritanceChainsGB(pkmn,moves,maxlevel,maxgeneration);
 }
 var eggMoves=array();
 var html=array();
 var eggMoveGames=array();
 for(var i=0;i<moves.length;i++){
  var status=new MultiLearnStatus(GAMELAST+1);
  getMoveStatus(pkmn,moves[i],maxlevel,status);
  var emg=getEggMoveGames2(status,3,maxgeneration ? maxgeneration : 5);
  if(emg!==0){
   eggMoveGames.push(emg);
   eggMoves.push(moves[i]);
  }
 }
 if(eggMoves.length>0){
  pushMultiple(html,"<p><b>",INTL("Inheritance Chains for Egg Moves"),"</b></p>");
  var bits=0x7F; // All games with all egg moves
  var bitsOr=0x00; // All games with at least one egg move
  for(i=0;i<eggMoveGames.length;i++){
   bits&=eggMoveGames[i];
   bitsOr|=eggMoveGames[i];
  }
  var cb=new ChainBreeding(pkmn,eggMoves);
    cb.setMinGeneration((maxgeneration ? maxgeneration : 5)>=3 ? 3 : 1);
    cb.setMaxGeneration(maxgeneration ? maxgeneration : 5);
    cb.setEggMoveStatus(bitsOr);
    cb.iterate();
    if(count(cb.chains)>0){
      pushMultiple(html,writeChainBreeding(cb,maxgeneration));
      return implode("",html);
    }
   pushMultiple(html,"<span style='color:red'>",INTL("No way to inherit all moves."),"</span><br","/",">");
 }
 return implode("",html);
}

function findExclusive(/*byref*/arr){
 "use strict";
var ret=-1;
 for(var i=0;i<count(arr);i++){
  if(isset(arr[i]) && arr[i]){
   if(ret===-1)ret=i;
   else return -1;
  }
 }
 return ret;
}

function countImpossibleMoves(/*byref*/arr, generation){
 "use strict";
var ret=0;
 if(generation<3||generation>=arr.length)return 0;
 for(var i=0;i<count(arr[generation]);i++){
  if(arr[generation][i]===0){
   ret+=1;
  }
 }
 return ret;
}

 function clearStatus(/*byref*/status){
  "use strict";
if(!status)return;
  for(var i=0;i<status.length;i++){
   status[i]=0;
  }
 }
 function allStatusesEmpty(/*byref*/statuses){
  "use strict";
if(!statuses)return true;
  for(var j=0;j<statuses.length;j++){
  var status=statuses[j];
  for(var i=0;i<status.length;i++){
   if(status[i]!==0)return false;
  }
  }
  return true;
 }
 function isStatusEmpty(/*byref*/status){
  "use strict";
if(!status)return false;
  for(var i=0;i<status.length;i++){
   if(status[i]!==0)return false;
  }
  return true;
 }

function isLegalCombination(pkmn,/*byref*/moves,maxlevel,
    nocheckeggmoves/*=false*/,maxgeneration/*=null*/,firstgen/*=null*/){
 // global $minimumlevels,$dsevents,$gbaevents,$gen5events;
 "use strict";
 var i=0;
 var j=0;
 var hasgen=null;
var minlevel=(isset(minimumlevels[pkmn])) ? minimumlevels[pkmn] : null;
 if((minlevel===null || typeof minlevel==="undefined"))minlevel=1;
 if(minlevel>maxlevel){
  return false;
 }
 var lastgen=5;
 if((firstgen===null || typeof firstgen==="undefined")){
   firstgen=3;
 }
 if(!((maxgeneration===null || typeof maxgeneration==="undefined"))){
  lastgen=maxgeneration;
 }
 if((lastgen===1 || lastgen===2)){
  firstgen=1;
  if(lastgen<1)lastgen=1;
  if(lastgen>=2)lastgen=2;
  return isLegalCombinationGB(pkmn,moves,maxlevel,nocheckeggmoves,lastgen);
 }
 if(lastgen===0)lastgen=5;
 if(lastgen>=5)lastgen=5;
 var gamefirst=array(0,0,0,G3FIRST,G4FIRST,G5FIRST);
 var gamelast=array(0,0,0,G3LAST,G4LAST,G5LAST);
 var countonly=array();
 var eventOnlyMovesGen=array();
 var counthm=array();
 var resultsgen=array();
 for(i=0;i<=lastgen;i++){
  resultsgen[i]=array();
  eventOnlyMovesGen[i]=array();
  countonly[i]=0;
  counthm[i]=0;
 }
 var eggMoves=array();
 var eggMoveGames=array();
 var countshedinja=0;
 for(i=0;i<moves.length;i++){
  var status=new MultiLearnStatus(GAMELAST+1);
  getMoveStatus(pkmn,moves[i],maxlevel,status);
  if(status.isEmptyPartial(gamefirst[firstgen],gamelast[lastgen])){
   return false;
  }
  hasgen=array();
  var hasstatus=false;
  var v=0;
  for(j=firstgen;j<=lastgen;j++){
   var sg=status.getStatus(gamefirst[j],gamelast[j]);
   hasgen[j]=!status.isEmptyPartial(gamefirst[j],gamelast[j]);
   hasstatus=hasstatus||hasgen[j];
   array_push(resultsgen[j],sg);
   v|=sg;
  }
  if(!hasstatus){
   return false;
  }
  // Following line is experimental
  //if(count(moves)==1)return true;
  if(status.hasOnly(LS_SHEDINJA)){
   countshedinja+=1;
  }
  var emg=getEggMoveGames2(status,firstgen,lastgen);
  if(emg!==0){
   eggMoveGames.push(emg);
   eggMoves.push(moves[i]);
  } else {
   if(moves.length===1)return true;
  }
 }
 if(countshedinja>1){
  return false;
 }
 // for each generation, if it can't be an egg, eliminate all egg moves
 for(i=firstgen;i<=lastgen;i++){
  if(arrayIndexOf(resultsgen[i],MS_EVENT)>=0){
   var res=resultsgen[i];
   for(j=0;j<res.length;j++){
    res[j]=(res[j]&~MS_EGG);
   }
  }
 }
 for(i=0;i<moves.length;i++){
  var exclusive=findExclusive(hasgen);
  if(exclusive>=0){
   countonly[exclusive]+=1;
  }
  // Check for 3rd generation HMs
  var arr=array(15,19,57,70,148,249,127,291);
  if(arrayIndexOf(arr,moves[i])>=0){
   if(exclusive===3){
    counthm[3]+=1;
   }
  }
  arr=array(15,19,57,70,249,127,431);
  if(arrayIndexOf(arr,moves[i])>=0){
   if(exclusive===4){
    counthm[4]+=1;
   }
  }
  for(j=firstgen;j<=lastgen;j++){
    if(resultsgen[j][i]===MS_EVENT){
      array_push(eventOnlyMovesGen[j],moves[i]);
    }
  }
 }
 var eventarrays=array(array(),array(),array(),gbaevents,dsevents,gen5events);
 for(i=firstgen;i<=lastgen;i++){
  var eventOnlyMoves=eventOnlyMovesGen[i];
  if(eventOnlyMoves.length>1){
   // more than one event only move
   var found=false;
   var k=i;
   var eventarray=eventarrays[k];
   for(j=0;j<eventarray.length;j++){
    if(eventarray[j][7]>=0 && isPokemon(eventarray[j][0],pkmn)){
     var count=0;
      if(eventarray[j][3]>0 && arrayIndexOf(eventOnlyMoves,eventarray[j][3])>=0){
       count+=1;
      }
      if(eventarray[j][4]>0 && arrayIndexOf(eventOnlyMoves,eventarray[j][4])>=0){
        count+=1;
      }
      if(eventarray[j][5]>0 && arrayIndexOf(eventOnlyMoves,eventarray[j][5])>=0){
       count+=1;
      }
      if(eventarray[j][6]>0 && arrayIndexOf(eventOnlyMoves,eventarray[j][6])>=0){
       count+=1;
      }
      if(count>=eventOnlyMoves.length){
       found=true;break;
      }
    }
   }
   if(!found){
    // Impossible in this generation
    clearStatus(resultsgen[i]);
   }
  }
 }
 if(allStatusesEmpty(resultsgen)){
  return false;
 }
 if(lastgen>=5 && !isStatusEmpty(resultsgen[4]) && isStatusEmpty(resultsgen[5]) && countImpossibleMoves(resultsgen,4)>0){
   countonly[4]+=1; // Must have migrated
 }
 if(lastgen>=4 && !isStatusEmpty(resultsgen[3]) && isStatusEmpty(resultsgen[4]) && countImpossibleMoves(resultsgen,3)>0){
   countonly[3]+=1; // Must have migrated
 }
 if(lastgen>=5 && countonly[4]>0 && countImpossibleMoves(resultsgen,4)>0){
  // must have migrated, so 5g only egg moves
  // are not allowed
  if(lastgen>=5){
   for(j=0;j<resultsgen[5].length;j++){
     if(resultsgen[5][j]===MS_EGG &&
         resultsgen[4][j]===0 &&
         resultsgen[3][j]===0){
      //console.log(["5g only egg moves not allowed ",pkmn])
      return false;
    }
   }
  }
  // HM moves from 4g are also not allowed [TODO]
  if(counthm[4]>0){
   return false;
  }
 }
 if(lastgen>=4 && countonly[3]>0 && countImpossibleMoves(resultsgen,3)>0){
  // must have migrated, so 4g only egg moves
  // are not allowed
  if(lastgen>=5){
   for(j=0;j<resultsgen[5].length;j++){
     if(resultsgen[5][j]===MS_EGG &&
         resultsgen[4][j]===0 &&
         resultsgen[3][j]===0){
      //console.log(["5g only egg moves not allowed ",pkmn])
      return false;
    }
   }
  } else if(lastgen>=4){
   for(j=0;j<resultsgen[4].length;j++){
     if(resultsgen[4][j]===MS_EGG &&
         resultsgen[3][j]===0){
      //console.log(["4g only egg moves not allowed ",pkmn])
      return false;
    }
   }
  }
  // HM moves from 3g are also not allowed
  if(counthm[3]>0){
   return false;
  }
 }
 if(eggMoves.length>=1 && !nocheckeggmoves){
  var bits=0x7F; // All games with all egg moves
  var bitsOr=0x00; // All games with at least one egg move
  for(i=0;i<eggMoveGames.length;i++){
   bits&=eggMoveGames[i];
   bitsOr|=eggMoveGames[i];
  }
  if(bitsOr!==0){
    // Can learn some but not all egg moves in some games
    var cb=new ChainBreeding(pkmn,eggMoves);
    cb.setMinGeneration(firstgen>=3 ? 3 : 1); // FIX: to allow fathers from previous generations
    cb.setMaxGeneration(lastgen);
    cb.setEggMoveStatus(bitsOr);
    //console.log([eggMoves,cb.hasChain()])
    if(cb.hasChain())return true;
  }
  return false;
 }
 return true;
}

function getMoveStatusGB(pkmn,move,maxlevel,/*byref*/status,forpkmn/*=null*/){
 // global $rbmoves,$yellowmoves,$gsmoves,$crystalmoves;
 // global $crystaltutormoves;
 // global $rbmachinemoves,$yellowmachinemoves;
 // global $gsmachinemoves,$crystalmachinemoves;
  // global $gseggmoves,$crystaleggmoves;
 // global $rbmachines,$crystalmachines;
 // global $gen1events,$gen2events;
  // global $previousForms;
  "use strict";
var success=false;
  var j=0;
  var v=null;
  var aspkmn=(!forpkmn||forpkmn===pkmn) ? 0 : pkmn;
  var minlevel=minimumlevels[pkmn];
  var machine=0;
  if(isValidPokemonMoveGeneration(pkmn,move,2)
  /*&& (forpkmn==null || isValidPokemonMoveGeneration(forpkmn,move,2))*/){
  if(pkmn===235 && isSketchableMove(move,2)){
    status.addLearnMethodAs(GAME_GOLDSILVER,LS_SKETCH,0,aspkmn);
    status.addLearnMethodAs(GAME_CRYSTAL,LS_SKETCH,0,aspkmn);
  }
  v=findLevelUpMove(pkmn,move,gsmoves,maxlevel);
  for(j=0;j<v.length;j++){
    status.addLearnMethodAs(GAME_GOLDSILVER,
       (v[j]===0 || v[j]<minlevel) ? LS_MOVERELEARNERGS : ((v[j]>maxlevel && maxlevel>=5) ? LS_LEVELWHENBRED : LS_LEVEL),v[j],aspkmn);
  }
  v=findLevelUpMove(pkmn,move,crystalmoves,maxlevel);
  for(j=0;j<v.length;j++){
    status.addLearnMethodAs(GAME_CRYSTAL,
       (v[j]===0 || v[j]<minlevel) ? LS_MOVERELEARNERGS : ((v[j]>maxlevel && maxlevel>=5) ? LS_LEVELWHENBRED : LS_LEVEL),v[j],aspkmn);
  }
  if(hasMove(pkmn,move,gseggmoves)){
   status.addLearnMethodAs(GAME_GOLDSILVER,LS_EGGMOVE,0,aspkmn);
  }
  if(hasMove(pkmn,move,crystaleggmoves)){
   status.addLearnMethodAs(GAME_CRYSTAL,LS_EGGMOVE,0,aspkmn);
  }
  for(j=0;j<gen2events.length;j++){
   if(gen2events[j][0]===pkmn && (gen2events[j][3]===move || gen2events[j][4]===move || gen2events[j][5]===move ||
       gen2events[j][6]===move) && gen2events[j][7]<=maxlevel){
    status.addLearnMethodAs(GAME_GOLDSILVER,LS_EVENT,array(gen2events[j][1],gen2events[j][2]),aspkmn);
    status.addLearnMethodAs(GAME_CRYSTAL,LS_EVENT,array(gen2events[j][1],gen2events[j][2]),aspkmn);
   }
  }
  if(hasMove(pkmn,move,crystaltutormoves)){
   status.addLearnMethodAs(GAME_CRYSTAL,LS_MOVETUTOR,0,aspkmn);
  }
  machine=hasTMMove(pkmn,move,gsmachinemoves,crystalmachines);
  if(machine!==-1){
    status.addLearnMethodAs(GAME_GOLDSILVER,(machine>=50) ? LS_HM : LS_TM,(machine>=50) ? machine-50 : machine,aspkmn);
  }
  machine=hasTMMove(pkmn,move,crystalmachinemoves,crystalmachines);
  if(machine!==-1){
    status.addLearnMethodAs(GAME_CRYSTAL,(machine>=50) ? LS_HM : LS_TM,(machine>=50) ? machine-50 : machine,aspkmn);
  }
  }
  if(isValidPokemonMoveGeneration(pkmn,move,1)
   /*&& (forpkmn==null || isValidPokemonMoveGeneration(forpkmn,move,1))*/){
   v=findLevelUpMove(pkmn,move,rbmoves,maxlevel);
   for(j=0;j<v.length;j++){
    if(v[j]<=maxlevel){
     status.addLearnMethodAs(GAME_REDBLUE,(v[j]===0 || v[j]<minlevel) ? LS_MOVERELEARNERGS : LS_LEVEL,v[j],aspkmn);
    }
   }
   v=findLevelUpMove(pkmn,move,yellowmoves,maxlevel);
   for(j=0;j<v.length;j++){
    if(v[j]<=maxlevel){
     status.addLearnMethodAs(GAME_YELLOW,(v[j]===0 || v[j]<minlevel) ? LS_MOVERELEARNERGS : LS_LEVEL,v[j],aspkmn);
     }
   }
   for(j=0;j<gen1events.length;j++){
    if(gen1events[j][0]===pkmn && (gen1events[j][3]===move || gen1events[j][4]===move || gen1events[j][5]===move ||
        gen1events[j][6]===move) && gen1events[j][7]<=maxlevel){
     status.addLearnMethodAs(GAME_REDBLUE,LS_EVENT,array(gen1events[j][1],gen1events[j][2]),aspkmn);
     status.addLearnMethodAs(GAME_YELLOW,LS_EVENT,array(gen1events[j][1],gen1events[j][2]),aspkmn);
    }
   }
   machine=hasTMMove(pkmn,move,rbmachinemoves,rbmachines);
   if(machine!==-1){
     status.addLearnMethodAs(GAME_REDBLUE,(machine>=50) ? LS_HM : LS_TM,(machine>=50) ? machine-50 : machine,aspkmn);
   }
   machine=hasTMMove(pkmn,move,yellowmachinemoves,rbmachines);
   if(machine!==-1){
     status.addLearnMethodAs(GAME_YELLOW,(machine>=50) ? LS_HM : LS_TM,(machine>=50) ? machine-50 : machine,aspkmn);
   }
  }
  // End of checks
  var prevEvolution=previousForms[pkmn];
  if(prevEvolution!==pkmn && prevEvolution<=251){
    getMoveStatusGB(prevEvolution,move,maxlevel,status,pkmn);
  }
}


function getEggMoveGamesGB(status){
 "use strict";
var result=0;
 if(status.hasMethod(GAME_GOLDSILVER,GAME_GOLDSILVER,LS_EGGMOVE))
  result|=64;
 if(status.hasMethod(GAME_CRYSTAL,GAME_CRYSTAL,LS_EGGMOVE))
  result|=128;
 return result;
}

function writeInheritanceChainsGB(pkmn,moves,maxlevel,maxgeneration){
 "use strict";
var eggMoves=array();
 var html=array("");
 var eggMoveGames=array();
 for(var i=0;i<moves.length;i++){
  var status=new MultiLearnStatus(G2LAST+1);
  getMoveStatusGB(pkmn,moves[i],maxlevel,status);
  var emg=getEggMoveGamesGB(status);
  if(emg!==0){
   eggMoveGames.push(emg);
   eggMoves.push(moves[i]);
  }
 }
 if(eggMoves.length>0){
  pushMultiple(html,"<p><b>",INTL("Inheritance Chains for Egg Moves"),"</b></p>");
  var bits=0xC0; // All games with all egg moves
  var bitsOr=0x00; // All games with at least one egg move
  for(i=0;i<eggMoveGames.length;i++){
   bits&=eggMoveGames[i];
   bitsOr|=eggMoveGames[i];
  }
   var cb=new ChainBreeding(pkmn,eggMoves);
   cb.setMaxGeneration(2);
   cb.setEggMoveStatus(bitsOr);
   cb.iterate();
   if(count(cb.chains)>0){
     pushMultiple(html,writeChainBreeding(cb,2));
   } else {
     pushMultiple(html,"<span style='color:red'>",INTL("No way to inherit all moves."),"</span><br>");
   }
 }
 return implode("",html);
}

function isLegalCombinationGB(pkmn,/*byref*/moves,maxlevel,nocheckeggmoves,maxgeneration){
 "use strict";
var results=array();
 var eggMoves=array();
 var eggMoveGames=array();
 if(pkmn<=0 || numberToIndex(pkmn)>251){
   return false;
 }
 for(var i=0;i<moves.length;i++){
  var status=new MultiLearnStatus(G2LAST+1);
  if(!isValidPokemonMoveGeneration(pkmn,moves[i],((maxgeneration===null || typeof maxgeneration==="undefined") ? 2 : maxgeneration))){
   return false;
  }
  getMoveStatusGB(pkmn,moves[i],maxlevel,status);
  if(status.isEmpty()){
   return false;
  }
  var s3g=status.getStatus(GAME_REDBLUE,GAME_CRYSTAL);
  results.push(s3g);
  if(s3g===0)return false;
  var emg=getEggMoveGamesGB(status);
  if(emg!==0){
   eggMoveGames.push(emg);
   eggMoves.push(moves[i]);
  }
 }
 var mustBeEgg=(arrayIndexOf(results,2)>=0);
 var cantBeEgg=(arrayIndexOf(results,1)>=0);
 if(mustBeEgg && cantBeEgg){
  return false;
 }
 if(eggMoves.length>=1 && !nocheckeggmoves){
  var bits=0xC0; // All games with all egg moves
  var bitsOr=0x00; // All games with at least one egg move
  for(i=0;i<eggMoveGames.length;i++){
   bits&=eggMoveGames[i];
   bitsOr|=eggMoveGames[i];
  }
    var cb=new ChainBreeding(pkmn,eggMoves);
    cb.setMaxGeneration(2);
    cb.setEggMoveStatus(bitsOr);
    if(cb.hasChain())return true;
    return false;
 }
 return true;
}