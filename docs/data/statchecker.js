/* global addReadyListener, basestats, pokemonnames, sprintf, statana, writeBoxEx, writeFormFragment, getPossibleValues */

var basespecial=[65, 80, 100, 50, 65, 85, 50, 65, 85, 20, 25, 80, 20, 25, 45, 35, 50, 70, 25, 50, 31, 61, 40, 65, 50, 90, 30, 55, 40, 55, 75, 40, 55, 75, 60, 85, 65, 100, 25, 50, 40, 75, 75, 85, 100, 55, 80, 40, 90, 45, 70, 40, 65, 50, 80, 35, 60, 50, 80, 40, 50, 70, 105, 120, 135, 35, 50, 65, 70, 85, 100, 100, 120, 30, 45, 55, 65, 80, 40, 80, 95, 120, 58, 35, 60, 70, 95, 40, 65, 45, 85, 100, 115, 130, 30, 90, 115, 25, 50, 55, 80, 60, 125, 40, 50, 35, 35, 60, 60, 85, 30, 45, 105, 100, 40, 70, 95, 50, 80, 70, 100, 100, 55, 95, 85, 85, 55, 70, 20, 100, 95, 48, 65, 110, 110, 110, 75, 90, 115, 45, 70, 60, 65, 125, 125, 125, 50, 70, 100, 154, 100];

function radio(x){
 "use strict";
if(!x)return 0;
 for(var i=0;i<x.length;i++){
  if(x[i].checked)return parseInt(x[i].value, 10);
 }
 return 0;
}

function getbs(f){
 "use strict";
if(radio(f.custom)===1){
  return [
    parseInt(f.bs0.value, 10),
    parseInt(f.bs1.value, 10),
    parseInt(f.bs2.value, 10),
    parseInt(f.bs3.value, 10),
    parseInt(f.bs4.value, 10),
    parseInt(f.bs5 ? f.bs5.value : f.bs4.value, 10)
  ];
 } else {
  return basestats[parseInt(document.getElementById("movechkpokemon").value, 10)];
 }
}



function numNext(x,start,maxval){
 "use strict";
var i=parseInt(x.value, 10);
 if(isNaN(i)){
  x.value=start;
 } else {
  i=Math.floor(i+1);
  i=Math.min(i,maxval);
  x.value=i;
 }
}
function numPrev(x,start,minval){
 "use strict";
var i=parseInt(x.value, 10);
 if(isNaN(i)){
  x.value=start;
 } else {
  i=Math.floor(i-1);
  i=Math.max(i,minval);
  x.value=i;
 }
}
function numscan(nm,size,mn,mx,value){
 "use strict";
return "<span class=\"numscan\"><input type=\"button\" value=\"&lt;\" class=\"numscanleft\" "+
        "onclick=\"numPrev(this.form."+nm+","+value+","+mn+")\"/><input type=\"text\" class=\"numscanmiddle\" "+
        "name=\""+nm+"\" size=\""+size+"\" maxlength=\""+size+"\" value=\""+value+"\"/><input type=\"button\" "+
        "class=\"numscanright\" value=\"&gt;\" onclick=\"numNext(this.form."+nm+","+value+","+mx+")\"/>";
}

function writePokemonBox(label,id,nm){
 "use strict";
writeBoxEx(label,id,pokemonnames,pokemonnames.length-1,nm);
}


function advCalcHP(base,level,iv,ev){
 "use strict";
if(base===1)return 1;
 return Math.floor(Math.floor(base*2+iv+Math.floor(ev>>2))*level/100)+level+10;
}
function advCalcStat(base,level,iv,ev,pv){
 "use strict";
return Math.floor((Math.floor(Math.floor(base*2+iv+Math.floor(ev>>2))*level/100)+5)*pv/100);
}

var evcurve=[0,10,50,122,226,362,530,730,962,1226,1522,1850,2210,2602,3026,
3482,3970,4490,5042,5626,6242,6890,7570,8282,9026,9802,10610,11450,12322,
13226,14162,15130,16130,17162,18226,19322,20450,21610,22802,24026,25282,
26570,27890,29242,30626,32042,33490,34970,36482,38026,39602,41210,42850,
44522,46226,47962,49730,51530,53362,55226,57122,59050,61010,63002,65026,
65536];

function gsCalcStat(base,level,iv,ev,pv){
 "use strict";
iv=Math.min(15,iv);
 ev=(ev===0) ? 0 : Math.min(63,Math.floor(Math.floor(Math.sqrt(ev-1)+1)>>2));
 return Math.floor(((base+iv)*2+ev)*level/100)+5;
}

function gsCalcHP(base,level,iv,ev){
 "use strict";
return gsCalcStat(base,level,iv,ev,0)+5+level;
}

function spi(f){
 "use strict";
if(!f)return 0;
 var i=parseInt(f.value, 10);
 if(isNaN(i)){
  f.value=0;
  return 0;
 }
 else return i;
}

function sortSelectExceptZero(obj)
{
"use strict";
  var o = [];
  if((obj===null || typeof obj==="undefined") || (typeof obj.options==="===defined" || obj.options===null)) {return;}
  var oldIndex=obj.selectedIndex;
  if(!oldIndex)oldIndex=0;
  var oldValue=obj.options[obj.selectedIndex].value;
  for (var i=0; i<obj.options.length; i++){
    o[o.length] = new Option( obj.options[i].text, obj.options[i].value, obj.options[i].defaultSelected, obj.options[i].selected) ;
  }
  if(o.length===0)return;
  o = o.sort(function(a,b){
if (a.value==="0" && b.value!=="0")return -1; // put zero-valued option first
          if (a.value!=="0" && b.value==="0")return 1; // put zero-valued option first
          if ((a.text+"") < (b.text+""))return -1;
          if ((a.text+"") > (b.text+""))return 1;
          return 0;
        }
    );
  var newIndex=0;
  for(i=0; i<o.length; i++)
  {
    obj.options[i] = new Option(o[i].text, o[i].value, o[i].defaultSelected);
   if(oldIndex!==0 && o[i].value===oldValue)newIndex=i;
  }
  obj.selectedIndex=newIndex;
}

function statanags(f){
 "use strict";
var pkmn=parseInt(document.getElementById("movechkpokemon").value, 10);
 var bases=getbs(f);
 var level=spi(f.level);
 var nature=spi(f.nature);
 var gen=radio(f.gen);
 if(gen===2 && radio(f.custom)!==1){
  bases[4]=basespecial[pkmn];
  bases[5]=basespecial[pkmn];
 }
 var pvalues=[100,100,100,100,100];
 var statnames=["HP","Attack","Defense","Speed","Special"];
 var ivstring="DV";
 var evstring="Stat Experience";
 var result="";
 result+="<p><b>Stat Experience Estimation (based on current stats)</b></p>";
 var stats=[];
 result+="<table><tr><th>"+ivstring+"</th>";
 for(var i=0;i<5;i++){
  stats[i]=spi(f.elements["stat"+i]);
  result+="<th>"+statnames[i]+"</th>";
 }
 result+="</tr>";
 for(var iv=0;iv<16;iv++){
  result+="<tr><td>"+iv+"</td>";
  for(i=0;i<5;i++){
   var rmin=65535;
   var rmax=0;
   for(var j=0;j<64;j++){
    var s=0;
    if(i===0){
     s=gsCalcHP(bases[i],level,iv,evcurve[j]);
    } else if(i===4){
     s=gsCalcStat(bases[4],level,iv,evcurve[j]);
     if(s===stats[i]){
      rmin=Math.min(rmin,evcurve[j]);
      rmax=Math.max(rmax,evcurve[j+1]-1);
     }
     s=gsCalcStat(bases[5],level,iv,evcurve[j]);
    } else {
     s=gsCalcStat(bases[i],level,iv,evcurve[j]);
    }
    if(s===stats[i]){
     rmin=Math.min(rmin,evcurve[j]);
     rmax=Math.max(rmax,evcurve[j+1]-1);
    }
   }
   result+="<td>";
   if(rmin<rmax){
    result+=rmin+"-"+rmax;
   } else if(rmin===rmax){
    result+=rmin;
   } else {
    result+="?????";
   }
   result+="</td>";
  }
  result+="</tr>";
 }
 result+="</table>";
 return result;
}
function statcalcgs(f){
 "use strict";
var pkmn=parseInt(document.getElementById("movechkpokemon").value, 10);
 var bases=getbs(f);
 var level=spi(f.level);
 var gen=radio(f.gen);
 if(gen===2 && radio(f.custom)!==1){
  bases[4]=basespecial[pkmn];
  bases[5]=basespecial[pkmn];
 }
 var statnames=(gen!==2) ? ["HP","Attack","Defense","Special Attack","Special Defense","Speed"] :
             ["HP","Attack","Defense","Speed","Special"];
 var result="";
 result+="<p><b>Stat Calculation</b><br>";
 result+="<table summary=\"No summary available.\"><tr><th></th><th>Stat Exp Given</th><th>Stat Exp: 0<br>(Lv"+level+")</th><th>Stat Exp: 65535<br>(Lv"+level+")</th>";
 result+="<th>Race Values</th><th>Max Stats</tr>";
 for(var i=0;i<statnames.length;i++){
  var smin=0,smax=0;
  var smin2=0,smax2=0;
  var smax3=0,smin3=0;
  var ii=(gen!==2) ? [0,1,2,4,5,3][i] : i;
  if(ii===0){
   smin=gsCalcHP(bases[ii],level,0,0);
   smax=gsCalcHP(bases[ii],level,15,0);
   smin2=gsCalcHP(bases[ii],level,0,0xFFFF);
   smax2=gsCalcHP(bases[ii],level,15,0xFFFF);
   smin3=gsCalcHP(bases[ii],level,0,spi(f["ev"+ii]));
   smax3=gsCalcHP(bases[ii],level,15,spi(f["ev"+ii]));
  } else {
   smin=gsCalcStat(bases[ii],level,0,0);
   smax=gsCalcStat(bases[ii],level,15,0);
   smin2=gsCalcStat(bases[ii],level,0,0xFFFF);
   smax2=gsCalcStat(bases[ii],level,15,0xFFFF);
   smin3=gsCalcStat(bases[ii],level,0,spi(f["ev"+ii]));
   smax3=gsCalcStat(bases[ii],level,15,spi(f["ev"+ii]));
  }
  result+="<tr><td>"+statnames[i]+"</td>";
  result+="<td>"+smin3+"-"+smax3+"</td>";
  result+="<td>"+smin+"-"+smax+"</td>";
  result+="<td>"+smin2+"-"+smax2+"</td>";
  result+="<td>"+bases[ii]+"</td>";
  result+="<td>"+(ii===0 ? gsCalcHP(bases[ii],100,15,0xFFFF) : gsCalcStat(bases[ii],100,15,0xFFFF))+"</td>";
  result+="</td>";
 }
 result+="</table>";
 return result;
}


function ivcalcgs(f){
 "use strict";
 var j=0;
var pkmn=parseInt(document.getElementById("movechkpokemon").value, 10);
 var bases=getbs(f);
 var level=spi(f.level);
 var gen=radio(f.gen);
 if(gen===2 && radio(f.custom)!==1){
  bases[4]=basespecial[pkmn];
  bases[5]=basespecial[pkmn];
 }
 var statnames=["HP","Attack","Defense","Speed","Special"];
 var results=[];
 var possibleValues=[[],[],[],[],[]];
 var result="";
 result+="<p><b>DV Calculation (based on current stats and Stat Experience)</b></p>";
 for(var i=0;i<5;i++){
  for(j=0;j<16;j++){
   possibleValues[i][j]=false;
  }
 }
 result+="<table summary=\"No summary available.\"><tr><th></th><th>Diversification Values</th></tr>";
 var hpower=spi(f.hptype);
 for(i=0;i<5;i++){
  var ev=spi(f.elements["ev"+Math.min(i,4)]);
  var stat=spi(f.elements["stat"+i]);
  var rmin=15;
  var rmax=0;
  for(j=0;j<16;j++){
   var s=0;
   if(i===0){
    s=gsCalcHP(bases[i],level,j,ev);
    if(s===stat){
     possibleValues[i][j]=true;
    }
   } else if(i===4){
    s=gsCalcStat(bases[4],level,j,ev);
    var s2=gsCalcStat(bases[5],level,j,ev);
    if(s===stat && s2===stat){
      possibleValues[i][j]=true;
    }
   } else {
    s=gsCalcStat(bases[i],level,j,ev);
    if(s===stat){
     possibleValues[i][j]=true;
    }
   }
  }
 }
 if(hpower>0){
  hpower-=1;
  var attdv=((hpower>>2)&3);
  var defdv=(hpower&3);
  for(i=0;i<16;i++){
   if((i&3)!==attdv)
    possibleValues[1][i]=false;
   if((i&3)!==defdv)
    possibleValues[2][i]=false;
  }
 }
 for(i=0;i<5;i++){
  result+="<tr><td>"+statnames[i]+"</td>";
  result+="<td>"+getPossibleValues(possibleValues[i])+"</td>";
  result+="</tr>";
 }
 return result+"</table>";
}

function hiddenpowers(x){
 "use strict";
if(x<=0 || x>16)return null;
 var rets=[];
 for(var i=0;i<64;i++){
  if(Math.floor(i*15/63)===(x-1)){
   var ii=i;
   var ret=[];
   ret[0]|=((ii&1)===1) ? 1 : 0; ii=(ii>>1);//HP
   ret[1]|=((ii&1)===1) ? 1 : 0; ii=(ii>>1);//Atk
   ret[2]|=((ii&1)===1) ? 1 : 0; ii=(ii>>1);//Def
   ret[3]|=((ii&1)===1) ? 1 : 0; ii=(ii>>1);//Speed
   ret[4]|=((ii&1)===1) ? 1 : 0; ii=(ii>>1);//Sp. Atk
   ret[5]|=((ii&1)===1) ? 1 : 0; ii=(ii>>1);//Sp. Def
   rets.push(ret);
  }
 }
 return rets;
}

function hiddenpower(x){
 "use strict";
if(x<=0 || x>16)return null;
 var ret=[0,0,0,0,0,0];
 var mask=0;
 var count=0;
 for(var i=0;i<64;i++){
  if(Math.floor(i*15/63)===(x-1)){
   var ii=i;
   ret[0]|=((ii&1)===1) ? (1<<count) : 0; ii=(ii>>1);//HP
   ret[1]|=((ii&1)===1) ? (1<<count) : 0; ii=(ii>>1);//Atk
   ret[2]|=((ii&1)===1) ? (1<<count) : 0; ii=(ii>>1);//Def
   ret[3]|=((ii&1)===1) ? (1<<count) : 0; ii=(ii>>1);//Speed
   ret[4]|=((ii&1)===1) ? (1<<count) : 0; ii=(ii>>1);//Sp. Atk
   ret[5]|=((ii&1)===1) ? (1<<count) : 0; ii=(ii>>1);//Sp. Def
   window.console.log([i,ret]);
   mask|=(1<<count);
   count+=1;
  }
 }
 for(i=0;i<6;i++){
  if(ret[i]===mask)
   ret[i]=1; // this IV is always odd for this Hidden Power type
  else if(ret[i]!==0)
   ret[i]=-1; // this IV can be odd or even for this Hidden Power type
  // If 0, this IV is always even for this Hidden Power type
 }
 return ret;
}

function advCalcStatAll(b,lv,i,e){
 "use strict";
return [
  advCalcStat(b,lv,i,e,90),advCalcStat(b,lv,i,e,100),advCalcStat(b,lv,i,e,110)
 ];
}

function avgStatNatures(stat){ // 0=HP, 1=Atk, 2=Def, 3=Spd, 4=SA, 5=SD
 "use strict";
var ret=[];
 for(var i=0;i<25;i++){
  var nd5=Math.floor((i)/5);
  var nm5=Math.floor((i)%5);
  if(stat===0 || (nd5===nm5) || (nm5!==stat-1 && nd5!==stat-1)){
   ret.push(i);
  }
 }
 return ret;
}

function lowStatNatures(stat){ // 0=HP, 1=Atk, 2=Def, 3=Spd, 4=SA, 5=SD
 "use strict";
if(stat===0)return [];
 var ret=[];
 for(var i=0;i<25;i++){
  var nd5=Math.floor((i)/5);
  var nm5=Math.floor((i)%5);
  if(nd5!==nm5 && nm5===stat-1){
   ret.push(i);
  }
 }
 return ret;
}

function highStatNatures(stat){ // 0=HP, 1=Atk, 2=Def, 3=Spd, 4=SA, 5=SD
 "use strict";
if(stat===0)return [];
 var ret=[];
 for(var i=0;i<25;i++){
  var nd5=Math.floor((i)/5);
  var nm5=Math.floor((i)%5);
  if(nd5!==nm5 && nd5===stat-1){
   ret.push(i);
  }
 }
 return ret;
}

function findPossibleNatures(stats,bases,evs,level){
  "use strict";
  var maxhigh=0;
var possibleNatures=[];
  for(var i=0;i<25;i++){
   possibleNatures.push(i);
  }
  for(i=0;i<6;i++){
   var ii=[0,1,2,4,5,3][i];
   var low=advCalcStat(bases[ii],level,0,evs[ii],90);
   var avglow=advCalcStat(bases[ii],level,0,evs[ii],100);
   var avghigh=advCalcStat(bases[ii],level,31,evs[ii],100);
   var high=advCalcStat(bases[ii],level,31,evs[ii],110);
   var maxlow=advCalcStat(bases[ii],level,31,evs[ii],90);
   var minhigh=advCalcStat(bases[ii],level,0,evs[ii],110);
   maxhigh=minhigh;
   if(ii===0){
    low=advCalcHP(bases[ii],level,0,stats[ii]);
    high=advCalcHP(bases[ii],level,31,stats[ii]);
    avglow=low;avghigh=high;
    maxlow=low;maxhigh=high;
   }
   var stat=stats[ii];
   var natureresult="";
   if(stat<low||stat>high){
   } else if(ii===0){
   } else if(stat<avglow){
    possibleNatures=possibleNatures.and(lowStatNatures(ii));
   } else if(stat>avghigh){
    possibleNatures=possibleNatures.and(highStatNatures(ii));
   } else if(stat>maxlow && stat<minhigh){
    possibleNatures=possibleNatures.and(avgStatNatures(ii));
   } else if(stat>maxlow){
    possibleNatures=possibleNatures.and(avgStatNatures(ii).or(highStatNatures(ii)));
   } else if(stat<minhigh){
    possibleNatures=possibleNatures.and(avgStatNatures(ii).or(lowStatNatures(ii)));
   } else {
   }
  }
  return possibleNatures;
}

function statcalc(f){
 "use strict";
 var maxhigh=0;
var natures=["Hardy","Lonely","Brave","Adamant","Naughty",
"Bold","Docile","Relaxed","Impish","Lax","Timid","Hasty","Serious",
"Jolly","Naive","Modest","Mild","Quiet","Bashful","Rash","Calm",
"Gentle","Sassy","Careful","Quirky"];
 var bases=getbs(f);
 var level=spi(f.level);
 var natureresults=[];
 var i=0;
 var ii=0;
 var nature=spi(f.nature);
 var gen=radio(f.gen);
 var statnames=["HP","Attack","Defense","Special Attack","Special Defense","Speed"];
 var pvalues=[100,100,100,100,100];
 var result="";
 result+="<p><b>Stat Calculation</b><br>";
 if(nature!==0){
  result+="*based on level "+level+" and nature "+natures[nature-1]+"<br/>";
 } else {
  result+="*based on level "+level+" <br/>";
 }
 result+="<table summary=\"No summary available.\"><tr><th></th><th>Base Stats (EVs) Given*</th><th>Base stats (EVs): 0*</th>"+
   "<th>Base stats (EVs): 255*</th>";
 if(nature===0){
  result+="<th>Natures</th>";
 }
 result+="<th>Race Values</th>";
 if(nature===0){
  result+="<th>Max (+10%<br>nature)</th><th>Max (neutral<br>nature)</th><th>Max (-10%<br>nature)</th></tr>";
 } else {
  result+="<th>Max Stats</th></tr>";
 }
 if(nature!==0){
  var nd5=Math.floor((nature-1)/5);
  var nm5=Math.floor((nature-1)%5);
  if(nd5!==nm5){
   pvalues[nd5]=110;
   pvalues[nm5]=90;
  }
 }
 var smaxes=[];
 natureresults=[];
 for(i=0;i<6;i++){
  ii=(gen!==2) ? [0,1,2,4,5,3][i] : i;
  var smin=0,smax=0;
  var smin2=0,smax2=0;
  var smin3=0,smax3=0;
  if(ii===0){
   smin=advCalcHP(bases[ii],level,0,0);
   smax=advCalcHP(bases[ii],level,31,0);
   smin2=advCalcHP(bases[ii],level,0,255);
   smax2=advCalcHP(bases[ii],level,31,255);
   smin3=advCalcHP(bases[ii],level,0,spi(f["ev"+ii]));
   smax3=advCalcHP(bases[ii],level,31,spi(f["ev"+ii]));
  } else {
   if(nature===0){
    smin=advCalcStatAll(bases[ii],level,0,0).min();
    smax=advCalcStatAll(bases[ii],level,31,0).max();
    smin2=advCalcStatAll(bases[ii],level,0,255).min();
    smax2=advCalcStatAll(bases[ii],level,31,255).max();
    smin3=advCalcStatAll(bases[ii],level,0,spi(f["ev"+ii])).min();
    smax3=advCalcStatAll(bases[ii],level,31,spi(f["ev"+ii])).max();
   } else {
    smin=advCalcStat(bases[ii],level,0,0,pvalues[ii-1]);
    smax=advCalcStat(bases[ii],level,31,0,pvalues[ii-1]);
    smin2=advCalcStat(bases[ii],level,0,255,pvalues[ii-1]);
    smax2=advCalcStat(bases[ii],level,31,255,pvalues[ii-1]);
    smin3=advCalcStat(bases[ii],level,0,spi(f["ev"+ii]),pvalues[ii-1]);
    smax3=advCalcStat(bases[ii],level,31,spi(f["ev"+ii]),pvalues[ii-1]);
   }
  }
  smaxes.push([smin3,smax3,smin,smax,smin2,smax2]);
 }
 natureresults=[];
 var natureresultstrings=[];
 if(nature===0){
  var possibleNatures=[];
  for(i=0;i<25;i++){
   possibleNatures.push(i);
  }
  for(i=0;i<6;i++){
   ii=(gen!==2) ? [0,1,2,4,5,3][i] : i;
   var low=advCalcStat(bases[ii],level,0,spi(f.ev+ii),90);
   var avglow=advCalcStat(bases[ii],level,0,spi(f.ev+ii),100);
   var avghigh=advCalcStat(bases[ii],level,31,spi(f.ev+ii),100);
   var high=advCalcStat(bases[ii],level,31,spi(f.ev+ii),110);
   var maxlow=advCalcStat(bases[ii],level,31,spi(f.ev+ii),90);
   var minhigh=advCalcStat(bases[ii],level,0,spi(f.ev+ii),110);
   if(ii===0){
    low=advCalcHP(bases[ii],level,0,spi(f.ev+ii));
    high=advCalcHP(bases[ii],level,31,spi(f.ev+ii));
    avglow=low;avghigh=high;
    maxlow=low;maxhigh=high;
   }
   var stat=spi(f["stat"+ii]);
   var natureresult="";
   if(stat<low||stat>high){
    natureresults.push([null,null]);
   } else if(ii===0){
    natureresults.push([null,""]);
   } else if(stat<avglow){
    natureresults.push([lowStatNatures(ii)," (lower than usual)"]);
   } else if(stat>avghigh){
    natureresults.push([highStatNatures(ii)," (higher than usual)"]);
   } else if(stat>maxlow && stat<minhigh){
    natureresults.push([avgStatNatures(ii)," (average)"]);
   } else if(stat>maxlow){
    natureresults.push([avgStatNatures(ii).or(highStatNatures(ii))," (somewhat higher than usual)"]);
   } else if(stat<minhigh){
    natureresults.push([avgStatNatures(ii).or(lowStatNatures(ii))," (somewhat lower than usual)"]);
   } else {
    natureresults.push([null," (average)"]);
   }
   var lastresult=natureresults[natureresults.length-1][0];
   if((lastresult!==null && typeof lastresult!=="undefined")){
    possibleNatures=possibleNatures.and(lastresult);
   }
  }
  var transformfunc=function(o){ return natures[o]; };
  for(i=0;i<6;i++){
   var pn=(natureresults[i][0]===null) ? possibleNatures : possibleNatures.and(natureresults[i][0]);
   if(natureresults[i][1]===null){
    natureresultstrings.push("???");
   } else if(pn.length===0){
    natureresultstrings.push("???"+natureresults[i][1]);
   } else {
    natureresultstrings.push(pn.transform(transformfunc).join(", ")+natureresults[i][1]);
   }
  }
 }
  var hpwrap=function(b,lv,iv,ev){
   return "<b>"+advCalcHP(b,lv,iv,ev)+"</b>";
  };
  var statwrap=function(b,lv,iv,ev,n,rn){
   var ret="";
   ret+=""+advCalcStat(b,lv,iv,ev,n,rn);
   return ret;
  };
 for(i=0;i<6;i++){
  ii=(gen!==2) ? [0,1,2,4,5,3][i] : i;
  result+="<tr><td>"+statnames[i]+"</td>";
  result+="<td>"+smaxes[i][0]+"-"+smaxes[i][1]+"</td>";
  result+="<td>"+smaxes[i][2]+"-"+smaxes[i][3]+"</td>";
  result+="<td>"+smaxes[i][4]+"-"+smaxes[i][5]+"</td>";
  if(nature===0){
   ii=(gen!==2) ? [0,1,2,4,5,3][i] : i;
   result+="<td>"+natureresultstrings[i]+"</td>";
  }
  result+="<td>"+bases[ii]+"</td>";
  if(nature===0 || 110===pvalues[ii-1])result+="<td>"+(ii===0 ? advCalcHP(bases[ii],100,31,255) : statwrap(bases[ii],100,31,255,110,pvalues[ii-1]))+"</td>";
  if(nature===0 || ii===0 || 100===pvalues[ii-1])result+="<td>"+(ii===0 ? advCalcHP(bases[ii],100,31,255) : statwrap(bases[ii],100,31,255,100,pvalues[ii-1]))+"</td>";
  if(nature===0 || 90===pvalues[ii-1])result+="<td>"+(ii===0 ? advCalcHP(bases[ii],100,31,255) : statwrap(bases[ii],100,31,255,90,pvalues[ii-1]))+"</td>";
  result+="</tr>";
 }
 result+="</table>";
 return result;
}

function calcdefense(hp,defense,level){
 "use strict";
var power=[60,70,80,90,100,110,120];
 var attack=[60,70,80,90,100,110,120];
 var hpratios=0;
 defense=Math.max(defense,1);
 hp=Math.max(hp,1);
 for(var ai=0;ai<attack.length;ai++){
   attack[ai]=advCalcStat(attack[ai],level,31,255,100);
 }
 var count=0;
 for(var pi=0;pi<power.length;pi++){
   for(ai=0;ai<attack.length;ai++){
     var pp=power[pi]*attack[ai]*1.5;
     var damage=Math.floor(Math.floor(Math.floor(2*level/5+2)*pp/defense)/50)+2;
     damage*=2;
     if(damage<hp){
       hpratios+=(hp-damage)*1.0/hp;
       count+=1;
     }
   }
 }
 return (count<=0) ? 0 : (hpratios*1.0/count);
}

function calcHPWasteFree(base,level,iv,evref){
 "use strict";
var hp=advCalcHP(base,level,iv,evref[0]);
 while(evref[0]>0){
  var evm4=evref[0]-4;
  var hp2=advCalcHP(base,level,iv,evm4);
  if(hp2===hp){
   evref[0]=evm4; // lower Base stats since the same stat will result
  } else {
   break;
  }
 }
 return hp;
}

function calcStatWasteFree(base,level,iv,evref,pv){
 "use strict";
var hp=advCalcStat(base,level,iv,evref[0],pv);
 while(evref[0]>0){
  var evm4=evref[0]-4;
  var hp2=advCalcStat(base,level,iv,evm4,pv);
  if(hp2===hp){
   evref[0]=evm4; // lower Base stats since the same stat will result
  } else {
   break;
  }
 }
 return hp;
}


function bestdefevs(level,nature,availevs,basehp,basedef,basesd,hpiv,defiv,sdiv){
 "use strict";
 var hp,defense,spdef,sdeva;
availevs=Math.min(availevs,508);
 availevs-=availevs%4;
 if((hpiv===null || typeof hpiv==="undefined"))hpiv=31;
 if((defiv===null || typeof defiv==="undefined"))defiv=31;
 if((sdiv===null || typeof sdiv==="undefined"))sdiv=31;
 var bestcombo=[];
 var bestdef=0.0;
 var bestdifference=-1;
 var sdnature=100;
 var defnature=100;
 var divnature=Math.floor(nature/5);
 var modnature=Math.floor(nature%5);
 if(divnature!==modnature){
   if(divnature===4)sdnature=110;
   if(divnature===1)defnature=110;
   if(modnature===4)sdnature=90;
   if(modnature===1)defnature=90;
 }
 var availstatevs=Math.min(availevs,252);
 for(var hpev=0;hpev<=(basehp===1 ? 0 : availstatevs);hpev+=4){
   var hpeva=[hpev];
   hp=calcHPWasteFree(basehp,level,hpiv,hpeva);
   //if(hp%2==0)continue//odd HP lessens effect of Stealth Rock, poison, and so on.
   if(hpeva[0]!==hpev)continue;
   for(var defev=0;defev<=availstatevs;defev+=4){
    var defeva=[defev];
    defense=calcStatWasteFree(basedef,level,defiv,defeva,defnature);
    if(defeva[0]!==defev)continue;
    var sdev=availevs-hpeva[0]-defeva[0];
    if(sdev<0)continue;
    sdev=Math.min(252,sdev);
    sdeva=[sdev];
    var sd=calcStatWasteFree(basesd,level,sdiv,sdeva,sdnature);
    if(sdeva[0]!==sdev)continue;
    var defdamage=calcdefense(hp,defense,level);
    var sddamage=calcdefense(hp,sd,level);
    var damagediff=Math.abs(defdamage-sddamage);
    // Number of hits the Pokemon can take on average
    var defhits=(defdamage===1.0) ? 1000 : Math.ceil(1.0/(1.0-defdamage));
    var sdhits=(sddamage===1.0) ? 1000 : Math.ceil(1.0/(1.0-sddamage));
    var difference=Math.abs(defense-sd);
    var damage=Math.min(defdamage+sddamage)/2;
    if(damage>bestdef){
         bestdef=damage;
         bestcombo=[hpeva[0],defeva[0],sdeva[0]];
    } else if(damage===bestdef){
         var evtotal=bestcombo[0]+bestcombo[1]+bestcombo[2];
         if(hpeva[0]+defeva[0]+sdeva[0]<evtotal || // Less EVs used
             (bestdifference<0 || difference<bestdifference)){ // Defenses closer to equal
            bestcombo=[hpeva[0],defeva[0],sdeva[0]];
         }
    }
    bestdifference=(bestdifference<0) ? difference :
       Math.min(difference,bestdifference);
   }
 }
 if(bestdef===0){
   if(basedef<255 && basesd<255){
    return bestdefevs(level,nature,availevs,basehp,
       Math.min(255,Math.floor(basedef*1.5)),
       Math.min(255,Math.floor(basesd*1.5)),hpiv,defiv,sdiv);
   } if(basehp===1){
     defense=Math.min(availevs,252);
     availevs-=defense;
     spdef=Math.min(availevs,252);
     return [0,defense,spdef];
   } else {
     hp=Math.min(availevs,252);
     availevs-=hp;
     defense=Math.min((availevs/2),252);
     availevs-=defense;
     spdef=Math.min(availevs,252);
     return [hp,defense,spdef];
   }
 } else {
   return bestcombo;
 }
}

function getPossibleValues(pv){
 "use strict";
var count=0;
 var runmin=-1;
 var runmax=-1;
 var runended=false;
 var haverun=false;
 var values=[];
 for(var i=0;i<pv.length;i++){
  if(pv[i]){
   count+=1;
   values[values.length]=i;
   if(runmin===-1){
    runmin=i; runmax=i; haverun=true;
   } else if(runended){
    haverun=false;
   } else {
    runmax=i;
   }
  } else {
   if(haverun){
    runended=true;
   }
  }
 }
 if(count===0){
  return "?????";
 } else if(count===1){
  return ""+runmin;
 } else if(haverun){
  return runmin+"-"+runmax;
 } else {
  return values.join(", ");
 }
}

function getMinPossibleValue(pv){
 "use strict";
for(var i=0;i<pv.length;i++){
  if(pv[i])return i;
 }
 return 0;
}

function calcdefenserating(bs,level,ev,nature,eviolite){
 "use strict";
var pvalues=[100,100,100,100,100];
  var nd5=Math.floor((nature)/5);
  var nm5=Math.floor((nature)%5);
  if(nd5!==nm5){
   pvalues[nd5]=110;
   pvalues[nm5]=90;
  }
  var hp=advCalcHP(bs[0],level,31,ev[0]);
  var defense=advCalcStat(bs[2],level,31,ev[2],pvalues[1]);
  var spdef=advCalcStat(bs[5],level,31,ev[5],pvalues[4]);
  if(eviolite){
    defense=Math.floor(defense*3/2);
    spdef=Math.floor(spdef*3/2);
  }
  return calcdefense(hp,defense,level);
}


function ivcalci(f){
 "use strict";
var statnames=["HP","Attack","Defense","Special Attack","Special Defense","Speed"];
 var ivstring="Individual Values";
 var bases=getbs(f);
 var level=spi(f.level);
 var j=0;
 var mod=0;
 var ii=0;
 var stat=0;
 var stat30=0;
 var nature=spi(f.nature);
 var hpower=hiddenpower(spi(f.hptype));
 var gen=radio(f.gen);
 var memo=spi(f.memo);
 var pvalues=[100,100,100,100,100];
 var evtotal=0;
 var stattotal=0;
 for(var i=0;i<6;i++){
  stattotal+=Math.max(0,spi(f["stat"+i]));
 }
 var evs=[];
 var stats=[];
 for(i=0;i<6;i++){
  evs[i]=spi(f["ev"+i]);
  stats[i]=spi(f["stat"+i]);
  evtotal+=evs[i];
 }
 if(evtotal>510){
  return "<p>The given combination of Base Stats (EVs) is illegal.</p>";
 }
 var possibleNatures=findPossibleNatures(stats,bases,evs,level);
 if(nature===0){
  if(possibleNatures.length===1){
   nature=1+possibleNatures[0];
  }
 }
 if(nature!==0){
  var nd5=Math.floor((nature-1)/5);
  var nm5=Math.floor((nature-1)%5);
  if(nd5!==nm5){
   pvalues[nd5]=110;
   pvalues[nm5]=90;
  }
 }
 var result="";
 var ivs=[31,31,31,31,31,31];
 if(stattotal>0){
  result+="<p><b>Individual Value Calculation (based on current stats and Base stats [EVs])</b></p>";
  result+="<table summary=\"No summary available.\"><tr><th></th>";
  if(nature===0){
   result+="<th>IVs (+10% nature)</th><th>IVs (neutral nature)</th><th>IVs (-10% nature)</th>";
  } else {
   result+="<th>"+ivstring+"</th>";
  }
  if(evtotal===0 && nature!==0){
   result+="<th>Tips</th>";
  }
  result+="</tr>";
  var possibleValues=[[],[],[],[],[],[]]; // Arranged Sp. Def last
  var natvalues=(nature===0) ? 3 : 1;
  var pvtable=[[],[],[],[],[],[]];
  for(var nv=0;nv<natvalues;nv++){
   for(i=0;i<6;i++){
    for(j=0;j<32;j++){
     possibleValues[i][j]=false;
    }
   }
   for(i=0;i<6;i++){
    ii=(gen!==2) ? [0,1,2,4,5,3][i] : i;
    var ev=Math.min(spi(f.elements["ev"+ii]),255);
    stat=spi(f.elements["stat"+ii]);
    for(j=0;j<32;j++){
     var s=0;
     if(i===0){
      s=advCalcHP(bases[ii],level,j,ev);
     } else {
      s=advCalcStat(bases[ii],level,j,ev,(nature===0) ? [90,100,110][nv] : pvalues[ii-1]);
     }
     if(s===stat){
      possibleValues[ii][j]=true;
     }
    }
   }
   if(memo>0){
     stat=Math.floor((memo-1)/5);
     mod=(memo-1)%5;
     for(i=0;i<32;i++){
       if(i%5!==mod){
        possibleValues[stat][i]=false;
       }
     }
   }
   if((hpower!==null && typeof hpower!=="undefined")){
     stat=Math.floor((memo-1)/5);
     mod=(memo-1)%5;
     for(i=0;i<6;i++){
      if(hpower[i]===-1)continue;
      for(j=0;j<32;j++){
       if((j&1)!==hpower[i]){
        possibleValues[i][j]=false;
       }
      }
     }
   }
   for(i=0;i<6;i++){
    ii=(gen!==2) ? [0,1,2,4,5,3][i] : i;
    for(j=0;j<possibleValues[ii].length;j++){
     if(possibleValues[ii][j])ivs[ii]=j;
    }
    pvtable[i][nv]=getPossibleValues(possibleValues[ii]);
   }
  }
 if(evtotal===0 && nature!==0){
  for(i=0;i<6;i++){
   ii=(gen!==2) ? [0,1,2,4,5,3][i] : i;
   if(possibleValues[ii][31]===false || getMinPossibleValue(possibleValues[ii])===31){
    pvtable[i][1]="";
   } else {
    var statenh=0;
    evs=spi(f.ev+ii);
    var sename=["HP Up","Protein","Iron","Calcium","Zinc","Carbos"][i];
    var stat31=0;stat30=0;
    var lv=level;
    lv=level;stat31=0;stat30=0;
    while(stat31===stat30 && lv<=100){
     statenh=0;
     stat31=0;stat30=0;
     while(stat31===stat30 && statenh<=10){
      if(i===0){
       stat31=advCalcHP(bases[ii],lv,31,evs+statenh*10);
       stat30=advCalcHP(bases[ii],lv,30,evs+statenh*10);
      } else {
       stat31=advCalcStat(bases[ii],lv,31,evs+statenh*10,pvalues[ii-1]);
       stat30=advCalcStat(bases[ii],lv,30,evs+statenh*10,pvalues[ii-1]);
      }
      if(stat31!==stat30)break;
      statenh+=1;
     }
     lv+=1;
    }
    if(statenh===0 && lv===0){
     pvtable[i][1]=sprintf("If %s is %d, the IV is 31.",statnames[i],stat31);
    } else if(statenh>0 && lv===level){
     pvtable[i][1]=sprintf("Save, then give %dx %s, then if %s is %d, the IV is 31.",
        statenh,sename,statnames[i],stat31);
    } else if(lv!==level && statenh===0){
     pvtable[i][1]=sprintf("Level it up to %d, then if %s is %d, the IV is 31.",
        lv,statnames[i],stat31);
    } else if(level<=100){
     pvtable[i][1]=sprintf("Save, then level it up to %d and give %dx %s, then if %s is %d, the IV is 31.",
        lv,statenh,sename,statnames[i],stat31);
    }
   }
  }
 }
 var pvtabletrans=function(v){ return "<td>"+v+"</td>"; };
 for(i=0;i<6;i++){
   result+="<tr><td>"+statnames[i]+"</td>";
   result+=pvtable[i].transform(pvtabletrans).join("");
   result+="</tr>";
 }
 result+="</table>";
 }
 if(evtotal===0 && nature!==0){
  result+="<b>EV Training Recommendations (based on Pok&eacute;mon, stats, and nature)</b><p>For the best defensive ability, let the Pok&eacute;mon have the following base stats (EVs):</p>";
  var spend=[508,508-128,508-252,508-252-128,4];
  result+="<table summary=\"No summary available.\"><tr><th>Base Stats (EVs) to Spend</th><th>HP</th><th>Defense</th><th>Special Defense</th></tr>";
  for(i=0;i<spend.length;i++){
   result+="<tr><td>"+spend[i]+"</td>";
   evs=bestdefevs(100,nature-1,spend[i],bases[0],bases[2],bases[5],
     ivs[0],ivs[2],ivs[5]);
   result+="<td>"+evs[0]+"</td>";
   result+="<td>"+evs[1]+"</td>";
   result+="<td>"+evs[2]+"</td>";
   result+="</tr>";
  }
  result+="</table>";
 }
 return result;
}
function ivcalc(f){
 "use strict";
var o=document.getElementById("evformresults");
 var pkmn=parseInt(document.getElementById("movechkpokemon").value, 10);
 var gen=radio(f.gen);
 if(pkmn===0 && radio(f.custom)!==1){
  o.innerHTML="No Pok&eacute;mon was selected.";
  return;
 }
 writeFormFragment(f);
 if(((gen===1 && pkmn>251) || (gen===2 && pkmn>151)) && radio(f.custom)!==1){
  o.innerHTML="That Pok&eacute;mon doesn't exist in the selected games.";
  return;
 }
 if(gen===0){
  o.innerHTML=statcalc(f)+ivcalci(f)+statana(f);
 } else {
  o.innerHTML=statcalcgs(f)+ivcalcgs(f)+statanags(f);
 }
}



function statana(f){
 "use strict";
var bases=getbs(f);
 var level=spi(f.level);
 var nature=spi(f.nature);
 var gen=radio(f.gen);
 var pvalues=[100,100,100,100,100];
 var statnames=["HP","Attack","Defense","Special Attack","Special Defense","Speed"];
 var ivstring="IV";
 var evstring="Base Stats (EVs)";
 if(nature===0){
  var nd5=Math.floor((nature-1)/5);
  var nm5=Math.floor((nature-1)%5);
  if(nd5!==nm5){
   pvalues[nd5]=110;
   pvalues[nm5]=90;
  }
 }
 var result="";
 var havevalid=false;
 result+="<p><b>Base Stat Estimation (based on current stats)</b></p>";
 var stats=[];
 var stattotal=0;
 result+="<table summary=\"No summary available.\"><tr><th>"+ivstring+"</th>";
 for(var i=0;i<6;i++){
  stats[i]=spi(f.elements["stat"+i]);
  stattotal+=stats[i];
  result+="<th>"+statnames[i]+"</th>";
 }
 if(stattotal===0){
  return "";
 }
 result+="</tr>";
 for(var iv=0;iv<32;iv++){
  result+="<tr><td>"+iv+"</td>";
  for(i=0;i<6;i++){
   var ii=(gen!==2) ? [0,1,2,4,5,3][i] : i;
   var rmin=255;
   var rmax=0;
   for(var j=0;j<256;j++){
    var s=0;
    if(ii===0){
     s=advCalcHP(bases[ii],level,iv,j);
    } else {
     s=advCalcStat(bases[ii],level,iv,j,pvalues[ii-1]);
    }
    if(s===stats[ii]){
     rmin=Math.min(rmin,j);
     rmax=Math.max(rmax,j);
    }
    if(nature===0 && ii!==0){
     s=advCalcStat(bases[ii],level,iv,j,90);
     if(s===stats[ii]){
      rmin=Math.min(rmin,j);
      rmax=Math.max(rmax,j);
     }
     s=advCalcStat(bases[ii],level,iv,j,110);
     if(s===stats[ii]){
      rmin=Math.min(rmin,j);
      rmax=Math.max(rmax,j);
     }
    }
   }
   result+="<td>";
   if(rmin<rmax){
    result+=rmin+"-"+rmax;
    havevalid=true;
   } else if(rmin===rmax){
    result+=rmin;
    havevalid=true;
   } else {
    result+="?????";
   }
   result+="</td>";
  }
  result+="</tr>";
 }
 result+="</table>";
 if(!havevalid && stattotal>0){
  return "<p>None of the stats entered were valid.</p>";
 }
 return result;
}

function updateGen(f,recalc){
 "use strict";
var gen=radio(f.gen);
 sortSelectExceptZero(f.hptype);
 sortSelectExceptZero(f.nature);
 sortSelectExceptZero(f.memo);
 var result="";
 var hidebs=(radio(f.custom)!==1) ? " style='display:none'" : "";
 result+="<table summary=\"No summary available.\"><tr><th><b>Stat Type</b></th><th"+hidebs+">Race Values</th><th>"+(gen===0 ? "Base Stats (EVs)" : "Stat Experience")+"</th><th>Current Stats</th></tr>";
 var statnames=(gen!==2) ? ["HP","Attack","Defense","Special Attack","Special Defense","Speed"] :
             ["HP","Attack","Defense","Speed","Special"];
 if(gen===0){
  document.getElementById("movechkmemo").style.display="inline";
 } else {
  document.getElementById("movechkmemo").style.display="none";
 }
 if(gen!==2){
  document.getElementById("movechkhptype").style.display="inline";
 } else {
  document.getElementById("movechkhptype").style.display="none";
 }
 for(var i=0;i<statnames.length;i++){
  var ii=(gen!==2) ? [0,1,2,4,5,3][i] : i;
  result+="<tr><td>"+statnames[i]+"</td>";
  result+="<td"+hidebs+">"+numscan("bs"+ii,3,0,255,spi(f["bs"+ii]))+"</td>";
  if(gen!==1 || ii!==5){
   result+="<td>"+numscan("ev"+ii,(gen===0) ? 3 : 5,0,(gen===0) ? 255 : 65535,spi(f["ev"+ii]))+"</td>";
  } else {
   result+="<td></td>";
  }
  result+="<td>"+numscan("stat"+ii,3,0,999,spi(f["stat"+ii]))+"</td>";
  result+="</tr>";
 }
 result+="</table>";
 document.getElementById("gentable").innerHTML=result;
 if(recalc){
  ivcalc(f);
 }
}