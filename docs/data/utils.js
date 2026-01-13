

if(!("indexOf" in Array.prototype)){
 // This function is in the public domain.
  /**
* @param val Object
* @param num Number=0
* @return Number when not found return -1
*/
  Array.prototype.indexOf = function (val, num) {
    "use strict";
var i,
        len = this.length;

    num = num || 0;
    while (num < 0) {
      num += len - 1;
    }
    for (i = num; i < len; i += 1) {
      if (this[i] === val) {
        return i;
      }
    }
    return -1;
  };
}

if(!("push" in Array.prototype)){
Array.prototype.push=function(o){
 "use strict";
this[this.length]=o;
 return this.length;
};
}

Array.prototype.max=function(){
 "use strict";
if(this.length===0)return null;
 var ret=this[0];
 for(var i=1;i<this.length;i++){
  if(this[i]>ret)ret=this[i];
 }
 return ret;
};

Array.prototype.transform=function(func){
 "use strict";
var ret=[];
 for(var i=0;i<this.length;i++){
  ret.push(func(this[i]));
 }
 return ret;
};

Array.prototype.min=function(){
 "use strict";
if(this.length===0)return null;
 var ret=this[0];
 for(var i=1;i<this.length;i++){
  if(this[i]<ret)ret=this[i];
 }
 return ret;
};


Array.prototype.or=function(other){
 "use strict";
var ret=[];
 for(var i=0;i<this.length;i++){
  if(ret.indexOf(this[i])<0){
   ret.push(this[i]);
  }
 }
 for(i=0;i<other.length;i++){
  if(ret.indexOf(other[i])<0){
   ret.push(other[i]);
  }
 }
 return ret;
};

Array.prototype.and=function(other){
 "use strict";
var ret=[];
 for(var i=0;i<this.length;i++){
  if(ret.indexOf(this[i])<0 &&
     other.indexOf(this[i])>=0){
   ret.push(this[i]);
  }
 }
 return ret;
};


Array.prototype.xor=function(other){
 "use strict";
var ret=[];
 for(var i=0;i<this.length;i++){
  if(ret.indexOf(this[i])<0 &&
     other.indexOf(this[i])<0){
   ret.push(this[i]);
  }
 }
 for(i=0;i<other.length;i++){
  if(ret.indexOf(other[i])<0 &&
     this.indexOf(other[i])<0){
   ret.push(other[i]);
  }
 }
 return ret;
};

function isSamePage(linkhref){
 "use strict";
var fragment1=document.location.href.indexOf("#");
 var fragment2=linkhref.indexOf("#");
 if(fragment1<0)fragment1=document.location.href.length;
 if(fragment2<0)fragment2=linkhref.length;
 return document.location.href.substring(0,fragment1)===linkhref.substring(0,fragment2);
}


function encodeFragment(data){
 "use strict";
var f=encodeURIComponent(data);
 f=f.replace(/%3A/g,":");
 f=f.replace(/%3B/g,";");
 f=f.replace(/%2C/g,",");
 f=f.replace(/%40/g,"@");
 return f;
}
function decodeFragment(data){
 "use strict";
return decodeURIComponent(data);
}


function toFragment(data,delimiter){
 "use strict";
var ret="";
 if((delimiter===null || typeof delimiter==="undefined"))delimiter="/";
 for(var x in data){
  if(typeof data[x]==="number" ||
      typeof data[x]==="string"){
   if(ret.length>0)
    ret+=delimiter;
   ret+=x+"="+encodeFragment(data[x]);
  }
 }
 return ret;
}


function writeFragment(data,delimiter){
 "use strict";
document.location.replace("#"+toFragment(data,delimiter));
}

function readFragment(delimiter){
 "use strict";
var href=document.location.href;
 var fragment=href.indexOf("#");
 var ret={};
 if((delimiter===null || typeof delimiter==="undefined"))delimiter="/";
 if(fragment<0)
  return ret;
 var qstring=href.substring(fragment+1);
 var qs=qstring.split(delimiter);
 for(var i=0;i<qs.length;i++){
   var io=qs[i].indexOf("=");
   if(io>=0){
    ret[qs[i].substring(0,io)]=decodeFragment(qs[i].substring(io+1));
   }
 }
 return ret;
}


function hasFragment(){
 "use strict";
var f=readFragment();
 var ret=0;
  for(var i in f){
    ret+=1;
  }
 return (ret>0);
}

function getFormFragment(f){
 "use strict";
var frag={};
 for(var i=0;i<f.elements.length;i++){
  var e=f.elements[i];
  var n=e.name;
  if(e.tagName.toUpperCase()==="INPUT" && e.type==="radio"){
   if(e.checked){
    frag[n]=e.value;
   }
  } else if((n!==null && typeof n!=="undefined") && n!=="") {
   frag[n]=e.value;
  }
 }
 return toFragment(frag);
}


function writeFormFragment(f){
 "use strict";
document.location.href="#"+getFormFragment(f);
}

function setRadioValue(elem,value){
 "use strict";
for(var i=0;i<elem.length;i++){
  if(""+elem[i].value===""+value){
   elem[i].checked=true;
  } else {
   elem[i].checked=false;
  }
 }
}

function readFormFragment(f){
 "use strict";
var qs=readFragment();
 var changed=false;
 for(var i=0;i<f.elements.length;i++){
  var e=f.elements[i];
  var n=e.name;
  if(!n)continue;
  if(qs[n]===null||qs[n]===""||typeof qs[n]==="undefined")continue;
  if(e.tagName.toUpperCase()==="INPUT" && e.type==="radio"){
   if(e.value===qs[n]){
    changed|=(e.checked===false);
    e.checked=true;
   } else {
    changed|=(e.checked===true);
    e.checked=false;
   }
  } else if((n!==null && typeof n!=="undefined") && n!=="") {
   changed|=(e.value!==qs[n]);
   e.value=qs[n];
  }
 }
 return changed;
}


function arrayIndexOf(arr,value){
 "use strict";
if(!arr)return -1;
 return arr.indexOf(value);
}


// sprintfHelper and sprintf are in the public domain
function sprintfHelper(args){
 "use strict";
if (!args || args.length < 1 || !RegExp) {
  return;
 }
 var subst;
 var str = args[0];
 var re = /([^%]*)%('.|0|\x20)?(-)?(\d+)?(\.\d+)?(%|b|c|d|u|f|o|s|x|X)(.*)/;
 var a = [], numSubstitutions = 0, numMatches = 0;
 while ((a = re.exec(str))!==null) {
  var leftpart = a[1], pPad = a[2], pJustify = a[3], pMinLength = a[4];
  var pPrecision = a[5], pType = a[6], rightPart = a[7];
  numMatches++;
  if (pType === "%") {
   subst = "%";
  } else {
   numSubstitutions++;
   var param = args[numSubstitutions];
   var pad = "";
   var padstr="";
   if (pPad && pPad.substr(0,1) === "'") pad = leftpart.substr(1,1);
   else if (pPad) pad = pPad;
   var justifyRight = true;
   if (pJustify && pJustify === "-") justifyRight = false;
   var minLength = -1;
   if (pMinLength) minLength = parseInt(pMinLength, 10);
   var precision = -1;
   if (pPrecision && pType === "f") precision = parseInt(pPrecision.substring(1), 10);
   subst = param;
   if (pType === "b") subst = parseInt(param, 10).toString(2);
   else if (pType === "c") subst = String.fromCharCode(parseInt(param, 10));
   else if (pType === "d") subst = parseInt(param, 10) ? parseInt(param, 10) : 0;
   else if (pType === "u") subst = Math.abs(param);
   else if (pType === "f") subst = (precision > -1) ?
       Math.round(parseFloat(param) * Math.pow(10, precision)) /
         Math.pow(10, precision): parseFloat(param);
   else if (pType === "o") subst = parseInt(param, 10).toString(8);
   else if (pType === "s") subst = param;
   else if (pType === "x") subst = ("" + parseInt(param, 10).toString(16)).toLowerCase();
   else if (pType === "X") subst = ("" + parseInt(param, 10).toString(16)).toUpperCase();
   subst=subst+"";
   if(pad!==""){
    for(var i=subst.length;i<minLength;i++){
     padstr+=pad;
    }
    subst=padstr+subst;
   }
  }
  str = leftpart + subst + rightPart;
 }
 return str;
}
function sprintf(){"use strict";
return sprintfHelper(arguments);}


function writeBoxEx(label, id, arr, size, nm){
 "use strict";
document.write("<label for='"+id+"'>"+label+"</label> <select id='"+id+"' name='"+(nm ? nm : id)+"'>");
 document.write("<option value='0'>---</option>");
 var sorted=[];
 for(var i=1;i<=size;i++){
  var str=arr[i];
  sorted.push([i,str]);
 }
 sorted=sorted.sort(function(a,b){
  if (a[1]===b[1]){
   if(a[0]===b[0]) return 0;
   return (a[0]<b[0]) ? -1 : 1;
  }
  return (a[1]<b[1]) ? -1 : 1;
 });
 for(i=0;i<sorted.length;i++){
  document.write("<option value='"+sorted[i][0]+"'>"+sorted[i][1]+"</option>");
 }
 document.write("</select><br "+"/"+">");
}