/* global setPageX, setPageY, setWidth, setHeight, eventDetails,
   addListener, hasClass, getAncestorByTagName, nlist,
   getViewportWidth, addReadyListener */
(function(){

"use strict";
function valueToTeam(team){
 var data=team.split("|");
 var pname=data[0];
 if(pname==="Nidoran\u2642")pname="Nidoran-M";
 if(pname==="Nidoran\u2640")pname="Nidoran-F";
 var ret=pname+" @ "+data[2]+"\n";
 if(data[3] && data[3].length>0)ret+="Trait: "+data[3]+"\n";
 ret+="EVs: ";
 var evkinds=["HP","Atk","Def","SAtk","SDef","Spd"];
 var evdata=data[4].split(",");
 var evstring=[];
 for(var i=0;i<6;i++){
  if(evdata[i] && evdata[i].length>0 && evdata[i]!=="0"){
   evstring.push(evdata[i]+" "+evkinds[i]);
  }
 }
 ret+=evstring.join(" / ")+"\n"+data[1]+" Nature\n";
 for(i=5;i<9;i++){
  if(data[i] && data[i].length>0){
    ret+="- "+data[i]+"\n";
  }
 }
 return ret;
}

function teamFromForm(form){
 var pkmn=[];
 for(var i=0;i<form.elements.length;i++){
   if(form.elements[i].name==="pkmn" && form.elements[i].checked){
    pkmn.push(valueToTeam(form.elements[i].value));
   }
 }
 return pkmn.join("\n");
}

function formOnChange(form){
 var box;
 var team=teamFromForm(form);
 if(team.length>0){
  var display=document.getElementById("teamdisplay");
  box=document.getElementById("teambox");
  display.value=team;
  box.style.display="block";
 } else {
  box=document.getElementById("teambox");
  box.style.display="none";
 }
}
addReadyListener(function(){
 var form=document.getElementById("teamform");
 var boxelement=document.createElement("div");
 boxelement.id="teambox";
 boxelement.style.position="fixed";
 boxelement.style.backgroundColor="white";
 boxelement.style.border="1px solid black";
 boxelement.style.zIndex=100000;
 boxelement.innerHTML="<form><textarea id='teamdisplay' style='width:100%;height:166px'></textarea><br/>"+
    "<input id='teamdisplayinfo' type='button' value='More Info'/>  <input id='teamdisplayclear' type='button' value='Clear'/>";
 boxelement.style.display="none";
 document.body.appendChild(boxelement);
 setPageX(boxelement,Math.max(400,getViewportWidth()-300)-50);
 setPageY(boxelement,20);
 setWidth(boxelement,300);
 setHeight(boxelement,200);
 var teaminfo=document.getElementById("teamdisplayinfo");
 var teamclear=document.getElementById("teamdisplayclear");
 addListener(teamclear,"click",function(){
   form.reset();
   formOnChange(form);
 });
 var clickfunction=function(e){
   e=eventDetails(e);
   var o=e.target;
   var gen=5;
   if(hasClass(o,"pkmninfo5")){ gen=5; }
   if(hasClass(o,"pkmninfo4")){ gen=4; }
   if(hasClass(o,"pkmninfo3")){ gen=3; }
   var tr=getAncestorByTagName(o,"tr");
   var inputs=tr.getElementsByTagName("input");
   for(var i=0;i<inputs.length;i++){
     if(inputs[i].name==="pkmn"){
        var team=valueToTeam(inputs[i].value);
        document.location.href="/data/pokemoninfo.php#gen="+gen+"&pokemon="+window.encodeURIComponent(team);
        break;
     }
   }
 };
 nlist(".pkmninfo").each(function(o){
  addListener(o,"click",clickfunction);
 });
 addListener(teaminfo,"click",function(){
  var team=teamFromForm(form);
  if(team.length>0){
   var gen=5;
   var loc=document.location.href;
   if(loc.match(/\/(dp)\//))gen=4;
   if(loc.match(/\/(emerald|rs)\//))gen=3;
   document.location.href="/data/pokemoninfo.php#gen="+gen+"&pokemon="+window.encodeURIComponent(team);
  }
 });
 addListener(form,"change",function(){
   formOnChange(form);
 });
 formOnChange(form);
});

})();