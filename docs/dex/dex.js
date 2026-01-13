/* global addReadyListener, addListener, fromQueryString, AjaxRequest,
    hasClass, loadScripts, hasClass, getQuery, htmlspecialcharsquotes, nlist,
setPageX, setPageY, setWidth, getHeight, toQueryString, movechkex,
getViewport,
getWidth,eventDetails,urlpath,getAncestorByTagName*/
(function(){

"use strict";
var _tooltip=null;
var _tooltipPos=null;

function positionTooltip(pageX,pageY){
 ensureTooltip();
 var viewport=getViewport();
 var vpleft=viewport.left;
 var vptop=viewport.top;
 var vpright=vpleft+viewport.width;
 var vpbottom=vptop+viewport.height;
 var width=getWidth(_tooltip);
 var height=getHeight(_tooltip);
 var x=pageX+6;
 var y=pageY+6;
 if(x+width>=vpright)x=vpright-width;
 if(x<vpleft)x=vpleft;
 if(y+height>=vpbottom)y=pageY-6-height;
 if(y<vptop)y=vptop;
 setPageX(_tooltip,x);
 setPageY(_tooltip,y);
}

function ensureTooltip(){
 if(!_tooltip){
  _tooltip=document.createElement("div");
  _tooltip.style.visibility="hidden";
  _tooltip.style.zIndex=3000;
  _tooltip.style.position="absolute";
  document.body.appendChild(_tooltip);
  addListener(document,"mousemove",function(e){
   e=eventDetails(e);
   _tooltipPos={x:e.pageX(),y:e.pageY()};
   if(_tooltip.style.visibility==="visible")
    positionTooltip(_tooltipPos.x,_tooltipPos.y);
  });
 }
}

function showTooltip(text){
  ensureTooltip();
  _tooltip.style.visibility="hidden";
  setTooltipHTML(text);
  _tooltip.style.visibility="visible";
}

function setTooltipHTML(text){
  ensureTooltip();
  var vpw=getViewport().width;
  var desiredWidth=vpw/3;
  var lastChange=-1;
  var phase=0;
  var desiredHeight=-1;
  if(!text || text===""){
   _tooltip.innerHTML="";
   setWidth(_tooltip,0);
   return;
  }
  _tooltip.style.whiteSpace="normal";
  var testtext=text;
  testtext=testtext.replace(/<audio[^>]+>/g,"");
  while(true){
   setWidth(_tooltip,desiredWidth);
   _tooltip.innerHTML=testtext;
   var height=getHeight(_tooltip);
//   console.log([height,desiredWidth,"ttwidth",getWidth(_tooltip)])
   var currchange=-1;
   if(height>desiredWidth){ // not wide enough
    desiredWidth+=32;
    desiredWidth=Math.min(desiredWidth,vpw);
    currchange=0;
   } else if(height*4<desiredWidth){ // too wide
    desiredWidth-=32;
    desiredWidth=Math.min(desiredWidth,vpw);
    currchange=1;
   } else break;
   if(currchange!==lastChange)phase++;
   if(phase>=3)break;
   lastChange=currchange;
  }
  setWidth(_tooltip,desiredWidth);
  _tooltip.innerHTML=text;
  if(_tooltipPos){
   positionTooltip(_tooltipPos.x,_tooltipPos.y);
  }
}
function hideTooltip(){
  ensureTooltip();
  _tooltip.style.visibility="hidden";
  var intcount=0;
  var interval=setInterval(function(){
    if(_tooltip.style.visibility==="visible"){
      clearInterval(interval);
    } else if(intcount>=10){ _tooltip.innerHTML=""; clearInterval(interval);
    } else { intcount++; }
  },100);
}

///////////////////////////////////////////////

function innerXML(node){
 var ret="";
 var ch=false;
 var i;
 var chnodes=node.childNodes;
 if(node.nodeType===1){
  ret="<"+node.nodeName;
  for(i=0;i<node.attributes.length;i++){
   ret+=" "+node.attributes[i].nodeName+"=\""+
           htmlspecialcharsquotes(node.attributes[i].nodeValue)+"\"";
  }
  ret+=">";
 } else if(node.nodeType===8){
  ret+="<!--"+node.nodeValue+"-->";
  return ret;
 }
 for(i=0;i<node.childNodes.length;i++){
  ret+=innerXML(node.childNodes[i]); ch=true;
 }
 if(!ch)ret+=node.nodeValue;
 if(node.nodeType===1){
  ret+="</"+node.nodeName+">";
 }
 return ret;
}

function innerText(node){
 if(!node)return "";
 var ret="";
 if(node.nodeType!==1 && node.nodeType!==8 && node.data && node.data.length>0){
   if(ret.length>0)ret+=" ";
   ret+=node.data;
 }
 for(var i=0;i<node.childNodes.length;i++){
  var d=innerText(node.childNodes[i]);
  if(d.length>0){
   if(ret.length>0)ret+=" ";
   ret+=d;
  }
 }
 return ret;
}

function getDescription(xml,id){
  if(!xml)return "";
  var moves=xml.getElementsByTagName("move");
  for(var i=0;i<moves.length;i++){
   if(parseInt(moves[i].getAttribute("id"),10)===id){
     var el=moves[i];
     while(el!==null){
       if(el.tagName==="effect")break;
       el=el.parentNode;
     }
     if(el && el.getElementsByTagName("description").length>0){
        var subeffects=el.getElementsByTagName("subeffect");
        var ret=innerText(el.getElementsByTagName("description")[0]);
        for(var j=0;j<subeffects.length;j++){
           var applicmoves=subeffects[j].getElementsByTagName("move");
           for(var k=0;k<applicmoves.length;k++){
               if(parseInt(applicmoves[k].getAttribute("id"),10)===id){
                  ret+=" "+innerText(subeffects[j].getElementsByTagName("description")[0]);
                  break;
               }
           }
        }
        return ret;
     }
   }
  }
  return "";
}

var $xml={};

addReadyListener(function(){
  function bgsoundControl(o){
 var bgs=o.getElementsByTagName("bgsound")[0];
 if(!bgs){
  var href=o.getAttribute("data-href");
  bgs=document.createElement("bgsound");
  bgs.src="";
  bgs.loop=1;
  o.appendChild(bgs);
  var span=document.createElement("a");
  span.href="javascript:void(null)";
  span.innerHTML="&#x25b6; Play "+href;
  o.appendChild(span);
    if(o.style.display==="none"){
     bgs.src=href;
    } else {
     addListener(o,"click",function(){ bgs.src=href; });
    }
   }
  }
  if((hasClass(document.documentElement,"ie6")) ||
      (hasClass(document.documentElement,"ie7")) ||
      (hasClass(document.documentElement,"ie8"))){
    var func=function(){
      nlist("span.bgsound, div.bgsound").each(function(o){ bgsoundControl(o); });
    };
    func();
    setInterval(func,1000);
  }
});

function embedAudioHidden(file){
 return "<span class=\"noprint\">"+
   "<"+"!--[if lte IE 9]><span class=\"bgsound\" data-href=\""+
    htmlspecialcharsquotes(file)+
    "\" style=\"display:none\"></span><"+
    "![endif]-->"+
   "<"+"!--[if gt IE 9]"+"><!--"+"><audio src=\""+
   htmlspecialcharsquotes(file)+
   "\" autoplay=\"autoplay\" autobuffer=\"autobuffer\"><!--"+
   "><"+"![endif]--></span>";
}
function displayData(id,type){
  var xmlfile="/games/bw/guides/attacks.xml";
  if(type===493)xmlfile="/games/dp/guides/attacks.xml";
  if(type===386)xmlfile="/games/rs/guides/attacks.xml";
  if(type===251)xmlfile="/games/gs/guides/attacks.xml";
  if(type===151)xmlfile="/games/rby/guides/attacks.xml";
  if($xml[xmlfile]){
    var desc=getDescription($xml[xmlfile],id);
    showTooltip("<table><tr><td>"+desc+"</td></tr></table>");
    return;
  }
  var tmp=new AjaxRequest(xmlfile,{
   onSuccess:function(req){
    var xml=req.getResponseXML();
    $xml[xmlfile]=xml;
    var desc=getDescription(xml,id);
    showTooltip("<table><tr><td>"+desc+"</td></tr></table>");
   }
  });
}

function urlfragment(url){
 var io=url.indexOf("#");
 return (io>=0) ? url.substr(io+1) : "";
}

function mouseOverFunction(mlid,mltype){
 return function(e){
      displayData(mlid,mltype);
 };
}

function pad(x){
  var ret="000"+parseInt(x,10);
  return ret.substr(ret.length-3);
}

function setIfValid(h,k,v){
 if(typeof v!=="undefined" && v!==null){
  h[k]=v;
 }
}

function clearFloatingElementProc(){
 hideTooltip();
}

function mouseOverFunctionImage(mlid,mltype){
 return function(e){
      var qs=fromQueryString(mlid.substr(1));
      var imgurl="";
      var newqs={};
      newqs.view="image";
      setIfValid(newqs,"number",qs.number);
      setIfValid(newqs,"name",qs.name);
      setIfValid(newqs,"version",qs.version);
      if((typeof newqs.number==="undefined" || newqs.number==="")  &&
         (typeof newqs.name==="undefined" || newqs.name==="")){
          return;
      }
      imgurl="/dex/?"+toQueryString(newqs);
      showTooltip("<table><tr><td><img src='"+
            htmlspecialcharsquotes(imgurl)+"'/>"+embedAudioHidden("/images/cries/"+pad(mltype)+"Cry.mp3")+"</td>"+
           "</tr></table>");
 };
}

function processPictures(normalImageFunc){
 addReadyListener(function(){
  nlist("span.pokepic").each(function(pokepic){
   var mlid=0;
   var mltype=493;
   var cn=(pokepic.className || "");
   cn.scan(/pokepic(\d+)/,function(m){
     mlid=parseInt(m[1],10);
   });
   var mlx=32*Math.floor(mlid%16);
   var mly=24*Math.floor(mlid/16);
   mlx=-mlx;mly=-mly;
   pokepic.style.width="32px";
   pokepic.style.height="24px";
   pokepic.style.fontSize="24px";
   pokepic.style.position="relative";
   pokepic.style.display="inline-block";
   pokepic.style.backgroundImage="url(/dex/icons2.png)";
   pokepic.style.backgroundPosition=mlx+"px "+mly+"px";
  });
 });
}

function showMoveLearnDetails(learnlist,pkmn,move,gen){
 if(learnlist && !isNaN(move) && !isNaN(pkmn)){
   loadScripts(
         ["/data/dpmoves.js","/data/bwmoves.js","/data/movedata.js",
           "/data/utils.js","/data/movechecker.js",
           "/data/movecheckeradv.js","/data/events.js"],
         function(){
            learnlist.innerHTML=movechkex(pkmn,move,0,0,0,100,
               (gen===null || isNaN(gen)) ? null : gen);
   });
 }
}

addReadyListener(function(){
 var href=document.location.href;
 var fragment=href.indexOf("#");
 if(fragment>=0){
  var frag=href.substr(fragment+1);
  frag.scan(/^move(\d+)$/,function(m){
   var e=document.getElementById(frag);
   if(!e){
    document.location.replace("#cantlearn");
   } else {
    var move=parseInt(m[1],10);
    var poke=0;
    var gen=0;
    var clsname=(e.className||"");
    clsname.scan(/poke(\d+)/,function(m2){ poke=parseInt(m2[1],10); });
    clsname.scan(/gen(\d+)/,function(m2){ gen=parseInt(m2[1],10); });
    var learnlist=(e.getElementsByTagName("ul"))[0];
    showMoveLearnDetails(learnlist,poke,move,gen);
   }
  });
 }
});

addReadyListener(function(){
 if(hasClass(document.documentElement,"ie6"))return;
 var locationqs=getQuery();
 var defaultmltype=649;
 var thisversion=(locationqs.version||"");
 if(thisversion==="diamond"||thisversion==="pearl"||
    thisversion==="platinum"||thisversion==="heartgold"||thisversion==="soulsilver"){
   defaultmltype=493;
 }
 nlist("a").each(function(movelink){
  var hr=(movelink.href || "");
  var hrtmp=hr;
  if(urlpath(hr)==="/data/pokemoninfo.php"){
    var query=urlfragment(hr);
    if(!(/pokemon=\d+/.test(query)))return;
    var fragment=fromQueryString(query,"&");
    var move=parseInt(fragment.move1,10);
    var pkmn=parseInt(fragment.pokemon,10);
    var gen=parseInt(fragment.gen,10);
    if(movelink && !isNaN(pkmn)){
     movelink.href="javascript:void(null)";
     addListener(movelink,"click",function(){
       var learnlist=getAncestorByTagName(movelink,"ul");
       showMoveLearnDetails(learnlist,pkmn,move,gen);
     });
    }
  }
  if(hasClass(movelink,"movelink")){
   var mlid=0;
   var mltype=649;
   var cn=(movelink.className || "");
   cn.scan(/ml(\d+)/,function(m){
     mlid=parseInt(m[1],10);
   });
   var mltypeindex=cn.indexOf("mltype");
   if(mltypeindex>=0){
     mltype=parseInt(cn.substr(mltypeindex+6),10);
     if(isNaN(mltype))mltype=649;
   }
   if(mlid!==0){
     addListener(movelink,"mouseover",mouseOverFunction(mlid,mltype));
     addListener(movelink,"mouseout",clearFloatingElementProc);
   }
  }
});
});
})();