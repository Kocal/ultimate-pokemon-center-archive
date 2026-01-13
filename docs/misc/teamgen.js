// Written by Peter O. Public domain.
// Adapted for Javascript from xz_crc32.c by Lasse Collin, which is in the public domain
var crc32table=null
function crc32init(){
 if(crc32table)return
 var poly = 0xEDB88320;
 var i,j,r;
 crc32table=[]
 for (i = 0; i < 256; ++i) {
  r = i;
  for (j = 0; j < 8; ++j)
    r = ((r >> 1)&0x7FFFFFFF) ^ (poly & (((r&1)==1) ? 0xFFFFFFFF : 0));
  crc32table[i] = r;
 }
}

function crc32(array, index, len){
 crc32init();
 var ret=0xFFFFFFFF;
 for(var i=0;i<len;i++){
  ret=(((crc32table[(ret&0xFF)^array[index]]|0)^((ret>>8)&0xFFFFFF))|0)
  index++;
 }
 return (~ret)|0;
}


// Written by Peter O. Public domain.
// Adapted from the Foundation library by Mattias Jansson, which
// is also in the public domain.

var Base64={}
Base64._base64_decode="|\0\0\0}rstuvwxyz{\0\0\0\0\0\0\0>?@ABCDEFGHIJKLMNOPQRSTUVW\0\0\0\0\0\0XYZ[\\]^_`abcdefghijklmnopq";
Base64._base64_code="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"
Base64.encode=function(src){
 var carr=0
 var dest=[]
 var bits,len
 var srcsize=src.length
 len = ( srcsize / 3 ) * 4;
 if( srcsize % 3 )
  len += 4;
 while( srcsize > 2 )
 {
  bits = ( src[carr] >> 2 ) & 0x3F; dest[dest.length]=Base64._base64_code[bits];
  bits = (( ( src[carr] & 0x3 ) << 4 ) | ( ( src[carr+1] >> 4 ) & 0xF ))&0xFF; dest[dest.length] = Base64._base64_code[bits];
  bits = (( ( src[carr+1] & 0xF ) << 2 ) | ( ( src[carr+2] >> 6 ) & 0x3 ))&0xFF; dest[dest.length] = Base64._base64_code[bits];
  bits = src[carr+2] & 0x3F; dest[dest.length]= Base64._base64_code[bits];
  srcsize -= 3;
  carr += 3;
 }
 if( srcsize == 2 )
 {
  bits = ( src[carr] >> 2 ) & 0x3F; dest[dest.length] = Base64._base64_code[bits];
  bits = (( ( src[carr] & 0x3 ) << 4 ) | ( ( src[carr+1] >> 4 ) & 0xF ))&0xFF; dest[dest.length] = Base64._base64_code[bits];
  bits = ( ( src[carr+1] & 0xF ) << 2 )&0xFF; dest[dest.length] = Base64._base64_code[bits];
   dest[dest.length]= '=';
 }
 else if( srcsize == 1 )
 {
  bits = ( src[carr] >> 2 ) & 0x3F; dest[dest.length] = Base64._base64_code[bits];
  bits = ( ( src[carr] & 0x3 ) << 4 )&0xFF; dest[dest.length] = Base64._base64_code[bits];
  dest[dest.length] = '=';
  dest[dest.length] = '=';
 }
 return dest.join("")
}
Base64.decode=function(src){
 var cdst=[]
 var output=[0,0,0]
 var i, length, blocksize;
 length = src.length;
 var srcptr=0;
 var loop=0;
 while( length>0 )
 {
   var input=[0,0,0,0]; //Always build blocks of 4 bytes to decode, pad with 0
   loop++;
   blocksize = 0;
  for( i = 0; length>0 && ( i < 4 ); i++ )
  {
   var v = 0;
   while( length>0 && v==0 ) //Consume one valid byte from input, discarding invalid data
   {
      v = src.charCodeAt(srcptr++);
    v = ( ( v < 43 || v > 122 ) ? 0 : Base64._base64_decode.charCodeAt( v - 43 ) );
    if( v!=0 ){
     input[i] = ( v - 62 )&0xFF;
     blocksize++;
    }
    --length;
   }
  }
  if( blocksize>0 ){
     output[ 0 ] = ( input[0] << 2 | input[1] >> 4 )&0xFF;
     output[ 1 ] = ( input[1] << 4 | input[2] >> 2 )&0xFF;
     output[ 2 ] = ( ( ( input[2] << 6 ) & 0xc0 ) | input[3] )&0xFF;
   for( i = 0; ( i < blocksize - 1 ); ++i ){
       cdst[cdst.length]=output[i]
     }
  }
 }
 return cdst
}

$trainers=[
"PkMn TRAINER (m)",
"PkMn TRAINER (f)",
"LASS",
"YOUNGSTER",
"HIKER",
"BEAUTY",
"FISHERMAN",
"LADY",
"TRIATHLETE",
"TEAM AQUA",
"TWINS",
"SWIMMERfE",
"BUG CATCHER",
"SCHOOL KID",
"RICH BOY",
"SR. AND JR.",
"BLACK BELT",
"PkMn TRAINER",
"TEAM AQUA",
"TUBER",
"HEX MANIAC",
"PkMn BREEDER",
"TEAM MAGMA",
"TEAM MAGMA",
"INTERVIEWER",
"TUBER",
"YOUNG COUPLE",
"GUITARIST",
"GENTLEMAN",
"CHAMPION Steven",
"MAGMA LEADER Maxie",
"TRIATHLETE",
"TRIATHLETE",
"BATTLE GIRL",
"TRIATHLETE",
"SWIMMERmA",
"POKéFAN",
"EXPERT",
"EXPERT",
"TRIATHLETE",
"TRIATHLETE",
"DRAGON TAMER",
"BIRD KEEPER",
"NINJA BOY",
"PARASOL LADY",
"BUG MANIAC",
"SAILOR",
"COLLECTOR",
"PkMn BREEDER",
"PkMn RANGER",
"PkMn RANGER",
"MAGMA ADMIN (m)",
"MAGMA ADMIN (f)",
"AROMA LADY",
"RUIN MANIAC",
"COOLTRAINER",
"COOLTRAINER",
"POKéMANIAC",
"KINDLER",
"CAMPER",
"PICNICKER",
"PSYCHIC",
"PSYCHIC",
"SCHOOL KID",
"POKéFAN",
"SIS AND BRO",
"OLD COUPLE",
"AQUA ADMIN (m)",
"AQUA ADMIN (f)",
"TEAM AQUA (m)",
"AQUA LEADER Archie",
"LEADER Roxanne",
"LEADER Brawly",
"LEADER Wattson",
"LEADER Flannery",
"LEADER Norman",
"LEADER Winona",
"LEADERS Liza &amp; Tate",
"LEADER Wallace",
"ELITE FOUR Sidney",
"ELITE FOUR Phoebe",
"ELITE FOUR Glacia",
"ELITE FOUR Drake",
];
$dstrainers=[
"PKMN Trainer (male)",/*0, 000*/
"PKMN Trainer (female)",/*1, 001*/
"Youngster",/*2, 002*/
"Lass",/*3, 003*/
"Camper",/*4, 004*/
"Picnicker",/*5, 005*/
"Bug Catcher",/*6, 006*/
"Aroma Lady",/*7, 007*/
"Twins",/*8, 008*/
"Hiker",/*9, 009*/
"Battle Girl",/*10, 00A*/
"Fisherman",/*11, 00B*/
"Cyclist",/*12, 00C*/
"Cyclist",/*13, 00D*/
"Black Belt",/*14, 00E*/
"Artist",/*15, 00F*/
"PKMN Breeder",/*16, 010*/
"PKMN Breeder",/*17, 011*/
"Cowgirl",/*18, 012*/
"Jogger",/*19, 013*/
"Pokéfan",/*20, 014*/
"Pokéfan",/*21, 015*/
"Poké Kid",/*22, 016*/
"Young Couple",/*23, 017*/
"Ace Trainer",/*24, 018*/
"Ace Trainer",/*25, 019*/
"Waitress",/*26, 01A*/
"Veteran",/*27, 01B*/
"Ninja Boy",/*28, 01C*/
"Dragon Tamer",/*29, 01D*/
"Bird Keeper",/*30, 01E*/
"Double Team",/*31, 01F*/
"Rich Boy",/*32, 020*/
"Lady",/*33, 021*/
"Gentleman",/*34, 022*/
"Socialite",/*35, 023*/
"Beauty",/*36, 024*/
"Collector",/*37, 025*/
"Policeman",/*38, 026*/
"PKMN Ranger",/*39, 027*/
"PKMN Ranger",/*40, 028*/
"Scientist",/*41, 029*/
"Swimmer&#x2642;",/*42, 02A*/
"Swimmer&#x2640;",/*43, 02B*/
"Tuber",/*44, 02C*/
"Tuber",/*45, 02D*/
"Sailor",/*46, 02E*/
"Sis and Bro",/*47, 02F*/
"Ruin Maniac",/*48, 030*/
"Psychic",/*49, 031*/
"Psychic",/*50, 032*/
"PI",/*51, 033*/
"Guitarist",/*52, 034*/
"Ace Trainer",/*53, 035*/
"Ace Trainer",/*54, 036*/
"Skier",/*55, 037*/
"Skier",/*56, 038*/
"Roughneck",/*57, 039*/
"Clown",/*58, 03A*/
"Worker",/*59, 03B*/
"School Kid",/*60, 03C*/
"School Kid",/*61, 03D*/
"Leader Byron",/*62, 03E*/
"PKMN Trainer (Rival)",/*63, 03F*/
"Leader Roark",/*64, 040*/
"Elite Four Aaron",/*65, 041*/
"Elite Four Bertha",/*66, 042*/
"Elite Four Flint",/*67, 043*/
"Elite Four Lucian",/*68, 044*/
"Champion Cynthia",/*69, 045*/
"Belle &#x26; Pa",/*70, 046*/
"Rancher",/*71, 047*/
"Commander Saturn",/*72, 048*/
"Galactic Grunt",/*73, 049*/
"Leader Gardenia",/*74, 04A*/
"Leader Wake",/*75, 04B*/
"Leader Maylene",/*76, 04C*/
"Leader Fantina",/*77, 04D*/
"Leader Candice",/*78, 04E*/
"Leader Volkner",/*79, 04F*/
"Parasol Lady",/*80, 050*/
"Waiter",/*81, 051*/
"Interviewers",/*82, 052*/
"Cameraman",/*83, 053*/
"Reporter",/*84, 054*/
"Idol",/*85, 055*/
"Galactic Boss",/*86, 056*/
"Commander Jupiter",/*87, 057*/
"Commander Mars",/*88, 058*/
"Galactic Grunt",/*89, 059*/
"PKMN Trainer (Aroma Lady)",/*90, 05A*/
"PKMN Trainer (Rich Boy)",/*91, 05B*/
"PKMN Trainer (Picnicker)",/*92, 05C*/
"PKMN Trainer (Camper)",/*93, 05D*/
"PKMN Trainer (POKé Kid)",/*94, 05E*/
"PKMN Trainer (male)",/*95, 05F*/
"PKMN Trainer (female)",/*96, 060*/
"Tower Tycoon"/*97, 061*/
];

function TrainerSelect($name,$imgname){
 $ret="<img src=\"/images/trainers/dp/trainer000.png\" "+
  " alt=\"\" id=\""+$imgname+"\" /><br/>\r\n";
 $ret+="<select name=\""+$name+"\" ";
 $ret+="onchange=\"changeTrainer('"+$imgname+"',parseInt(this.options[this.selectedIndex].value,10))\">\r\n";
 for($i=0;$i<($dstrainers).length;$i++){
  $ret+="<option value=\""+($i+($trainers).length)+"\">"+$dstrainers[$i]+"</option>\r\n";
 }
 for($i=0;$i<($trainers).length;$i++){
  $ret+="<option value=\""+$i+"\">"+$trainers[$i]+"</option>\r\n";
 }
 $ret+="</select><br/>\r\n";
 return $ret;
}

function ImageTrainerIcon(context,$index,$x,$y){
 $filename="";
 if($index>=($trainers).length){
  $index-=($trainers).length;
  $filename="../images/trainers/dp/trainer"+pad3($index)+".png";
  $x-=8;
  $y-=8;
 } else {
  $filename="../images/trainers/rs/rstrain"+index+".gif";
 }
 var image=new Image();
 addListener(image,"load",drawImageFunction(context,image,$x,$y));
 image.src=$filename;   
}


var $sortednames=[]
function PokemonSelect($name){
 if(($sortednames).length==0){
  for($i=1;$i<=649;$i++){
   $sortednames[$i-1]=[pokemonnames[$i],$i];
  }
  $sortednames=$sortednames.sort(function(a,b){
    if(a[0]==b[0])return 0; return (a[0]<b[0]) ? -1 : 1;
  });
 }
 var echostr="";
 echostr+="<tr><td>Pokemon #"+$name+":</td><td>";
 echostr+="<select name=\"poke"+$name+"\" onchange='formchange()'>\r\n";
 echostr+="<option value=\"0\">-------</option>\r\n";
 for($i=0;$i<649;$i++){
  echostr+="<option value=\""+$sortednames[$i][1]+"\">"+$sortednames[$i][0]+"</option>\r\n";
 }
 echostr+="</select></td>\r\n";
 echostr+="<td><input type=\"text\" name=\"pokenick"+$name+"\" maxlength=\"10\" /></td></tr>\r\n";
 return echostr;
}

function PokemonSelectSimple($number,$name){
 if(($sortednames).length==0){
  for($i=1;$i<=649;$i++){
   $sortednames[$i-1]=[pokemonnames[$i],$i];
  }
  $sortednames=$sortednames.sort(function(a,b){
    if(a[0]==b[0])return 0; return (a[0]<b[0]) ? -1 : 1;
  });
 }
 var echostr="";
 echostr+="Pokemon #"+$number+":<br/>";
 echostr+="<select name=\"poke"+$name+"\" onchange='formchange()'>\r\n";
 echostr+="<option value=\"0\">-------</option>\r\n";
 for($i=0;$i<649;$i++){
  echostr+="<option value=\""+$sortednames[$i][1]+"\">"+$sortednames[$i][0]+"</option>\r\n";
 }
 echostr+="</select><br/>\r\n";
 return echostr;
}

var fntEmerald={};
fntEmerald[32]=[3,3,""];
fntEmerald[33]=[4,3,"AP8A/wDbANsA2wDbANsA2wAAAAAAAAAAAAAAAAAAAAAA2wDrAP8A2wDrAP8A/w=="];
fntEmerald[36]=[6,3,"8P/w/7DVYNpg22DboNWw2gAAAAAAAAAAAAAAAAAAAACwVbCasFWwmvDr8P/w/w=="];
fntEmerald[37]=[6,3,"8P/w/2BXYGagZbBZsKbw9gAAAAAAAAAAAAAAAAAAAABw2WDWYGZgZaCu8P/w/w=="];
fntEmerald[39]=[3,3,"APwAWABYAJgAaACsAPwA/AAAAAAAAAAAAAAAAAAAAAAA/AD8APwA/AD8APwA/A=="];
fntEmerald[40]=[4,3,"AP8A2wBrAG8AbwBvAG8AbwAAAAAAAAAAAAAAAAAAAAAAbwBvAG8AbwBvAJsA6w=="];
fntEmerald[41]=[4,3,"AP8A2wDmAPYA9gD2APYA9gAAAAAAAAAAAAAAAAAAAAAA9gD2APYA9gD2ANoA6w=="];
fntEmerald[42]=[7,3,"/P/8//z//P/8//z/2G9omwAAAAAAAAAAAAAAAAAAAACs5bz1bNqYa+iv/P/8/w=="];
fntEmerald[43]=[6,3,"8P/w//D/8P/w//D28PZgVQAAAAAAAAAAAAAAAAAAAACgpvD28Prw//D/8P/w/w=="];
fntEmerald[44]=[3,3,"APwA/AD8APwA/AD8APwA/AAAAAAAAAAAAAAAAAAAAAAA/AD8AFgAWACYAGgArA=="];
fntEmerald[45]=[6,3,"8P/w//D/8P/w//D/8P9gVQAAAAAAAAAAAAAAAAAAAACgqvD/8P/w//D/8P/w/w=="];
fntEmerald[46]=[3,3,"APwA/AD8APwA/AD8APwA/AAAAAAAAAAAAAAAAAAAAAAA/AD8AFgAWACoAPwA/A=="];
fntEmerald[47]=[6,3,"8P/w/2D/YP+g/bD9sPbw9gAAAAAAAAAAAAAAAAAAAADw2vDb8Gvwb/Cv8P/w/w=="];
fntEmerald[48]=[6,3,"8P/w//D/sNVgamBvYG9gbwAAAAAAAAAAAAAAAAAAAABgb2BvYG+glbDq8P/w/w=="];
fntEmerald[49]=[6,3,"8P/w//D/8Nbw5vD28Pbw9gAAAAAAAAAAAAAAAAAAAADw9vD28Paw1bDq8P/w/w=="];
fntEmerald[50]=[6,3,"8P/w//D/sNVgamCvYP+g/QAAAAAAAAAAAAAAAAAAAACw9vDa8GtgVaCq8P/w/w=="];
fntEmerald[51]=[6,3,"8P/w//D/sNVgamCvYP+w9QAAAAAAAAAAAAAAAAAAAABg+mD/YG+glbDq8P/w/w=="];
fntEmerald[52]=[6,3,"8P/w//D/sPWw2bBpsG2wbQAAAAAAAAAAAAAAAAAAAACwbWBVoKmw/bD+8P/w/w=="];
fntEmerald[53]=[6,3,"8P/w//D/YFWgavBv8G+wVQAAAAAAAAAAAAAAAAAAAABgqmD/YP+gVbCq8P/w/w=="];
fntEmerald[54]=[6,3,"8P/w//D/sNVgaqBv8G+wVQAAAAAAAAAAAAAAAAAAAABgamBvYG+glbDq8P/w/w=="];
fntEmerald[55]=[6,3,"8P/w//D/YFVgqmD/YP+g/QAAAAAAAAAAAAAAAAAAAACw/bD9sPbw9vD68P/w/w=="];
fntEmerald[56]=[6,3,"8P/w//D/sNVgamBvYG+w1QAAAAAAAAAAAAAAAAAAAABgamBvYG+glbDq8P/w/w=="];
fntEmerald[57]=[6,3,"8P/w//D/sNVgamBvYG9glQAAAAAAAAAAAAAAAAAAAABg6mD/YG+glbDq8P/w/w=="];
fntEmerald[58]=[3,8,"APwA/AD8APwA/ABYAFgAqAAAAAAAAAAAAAAAAAAAAAAA/ABYAFgAqAD8APwA/A=="];
fntEmerald[59]=[3,3,"APwA/AD8APwA/ABYAFgAqAAAAAAAAAAAAAAAAAAAAAAA/ABYAFgAmABoAKwA/A=="];
fntEmerald[61]=[8,3,"////////////////W9Wr6gAAAAAAAAAAAAAAAAAAAAD//1vVq+r//////////w=="];
fntEmerald[63]=[6,3,"8P/w/7DVYGpgb2CvoP2w9gAAAAAAAAAAAAAAAAAAAADw9vD68P/w9vD68P/w/w=="];
fntEmerald[65]=[6,3,"8P/w//D/sNVgamBvYG9gbwAAAAAAAAAAAAAAAAAAAABgVWBqYG9gb6Cv8P/w/w=="];
fntEmerald[66]=[6,3,"8P/w//D/sFVgamBvYG+wVQAAAAAAAAAAAAAAAAAAAABgamBvYG+gVbCq8P/w/w=="];
fntEmerald[67]=[6,3,"8P/w//D/sNVgaqBv8G/wbwAAAAAAAAAAAAAAAAAAAADwb/BvYG+glbDq8P/w/w=="];
fntEmerald[68]=[6,3,"8P/w//D/sFVgamBvYG9gbwAAAAAAAAAAAAAAAAAAAABgb2BvYG+gVbCq8P/w/w=="];
fntEmerald[69]=[6,3,"8P/w//D/YFWgavBv8G+wVQAAAAAAAAAAAAAAAAAAAACwavBv8G9gVaCq8P/w/w=="];
fntEmerald[70]=[6,3,"8P/w//D/YFWgavBv8G+wVQAAAAAAAAAAAAAAAAAAAACwavBv8G/wb/Cv8P/w/w=="];
fntEmerald[71]=[6,3,"8P/w//D/sNVgaqBv8G/wbwAAAAAAAAAAAAAAAAAAAABgbWBuYG+glbDq8P/w/w=="];
fntEmerald[72]=[6,3,"8P/w//D/YG9gb2BvYG9gVQAAAAAAAAAAAAAAAAAAAABgamBvYG9gb6Cv8P/w/w=="];
fntEmerald[73]=[6,3,"8P/w//D/YFWgpvD28Pbw9gAAAAAAAAAAAAAAAAAAAADw9vD28PZgVaCq8P/w/w=="];
fntEmerald[74]=[6,3,"8P/w//D/YP9g/2D/YP9g/wAAAAAAAAAAAAAAAAAAAABg/2D/YG+glbDq8P/w/w=="];
fntEmerald[75]=[6,3,"8P/w//D/YG+gbbBm8FrwWwAAAAAAAAAAAAAAAAAAAADwW/BmsGlgbqCv8P/w/w=="];
fntEmerald[76]=[6,3,"8P/w//D/8G/wb/Bv8G/wbwAAAAAAAAAAAAAAAAAAAADwb/Bv8G9gVaCq8P/w/w=="];
fntEmerald[77]=[6,3,"8P/w//D/YG9gWWBZYGZgZgAAAAAAAAAAAAAAAAAAAABgamBvYG9gb6Cv8P/w/w=="];
fntEmerald[78]=[6,3,"8P/w//D/YG9gW2BbYGZgZgAAAAAAAAAAAAAAAAAAAABgaWBtYG5gb6Cv8P/w/w=="];
fntEmerald[79]=[6,3,"8P/w//D/sNVgamBvYG9gbwAAAAAAAAAAAAAAAAAAAABgb2BvYG+glbDq8P/w/w=="];
fntEmerald[80]=[6,3,"8P/w//D/sFVgamBvYG9gbwAAAAAAAAAAAAAAAAAAAACgVbBq8G/wb/Cv8P/w/w=="];
fntEmerald[81]=[6,3,"8P/w//D/sNVgamBvYG9gbwAAAAAAAAAAAAAAAAAAAABgb2BWYGmQleDq8P/w/w=="];
fntEmerald[82]=[6,3,"8P/w//D/sFVgamBvYG9gbwAAAAAAAAAAAAAAAAAAAACwVfBmsGlgbqCv8P/w/w=="];
fntEmerald[83]=[6,3,"8P/w//D/sNVgaqBv8G+wlQAAAAAAAAAAAAAAAAAAAABg6mD/YG+glbDq8P/w/w=="];
fntEmerald[84]=[6,3,"8P/w//D/YFWgpvD28Pbw9gAAAAAAAAAAAAAAAAAAAADw9vD28Pbw9vD68P/w/w=="];
fntEmerald[85]=[6,3,"8P/w//D/YG9gb2BvYG9gbwAAAAAAAAAAAAAAAAAAAABgb2BvYG+glbDq8P/w/w=="];
fntEmerald[86]=[6,8,"8P/w//D/YG9gb2BvYG9gbwAAAAAAAAAAAAAAAAAAAACgmbDZsObw9vD68P/w/w=="];
fntEmerald[87]=[6,8,"8P/w//D/YG9gb2BvYG9gZgAAAAAAAAAAAAAAAAAAAABgZmBZYFlgbqCv8P/w/w=="];
fntEmerald[88]=[6,8,"8P/w//D/YG9gb7DZsNnw9gAAAAAAAAAAAAAAAAAAAACw2bDZYG9gb6Cv8P/w/w=="];
fntEmerald[89]=[6,8,"8P/w//D/YG9gb2BvoJmw2QAAAAAAAAAAAAAAAAAAAACw5vD28Pbw9vD68P/w/w=="];
fntEmerald[90]=[6,8,"8P/w//D/YFVgqqD9sP2w9gAAAAAAAAAAAAAAAAAAAADw2vDb8GtgVaCq8P/w/w=="];
fntEmerald[96]=[3,3,"APwA2ABsAFgAWACoAPwA/AAAAAAAAAAAAAAAAAAAAAAA/AD8APwA/AD8APwA/A=="];
fntEmerald[97]=[6,8,"8P/w//D/8P/w//D/sNVg6gAAAAAAAAAAAAAAAAAAAABg1WBqYG9glaDq8P/w/w=="];
fntEmerald[98]=[6,8,"8P/w//D/8G/wb/BvsFVgagAAAAAAAAAAAAAAAAAAAABgb2BvYG+gVbCq8P/w/w=="];
fntEmerald[99]=[6,8,"8P/w//D/8P/w//D/sNVgagAAAAAAAAAAAAAAAAAAAACgb/BvYG+glbDq8P/w/w=="];
fntEmerald[100]=[6,8,"8P/w//D/YP9g/2D/YNVgagAAAAAAAAAAAAAAAAAAAABgb2BvYG9glaDq8P/w/w=="];
fntEmerald[101]=[6,8,"8P/w//D/8P/w//D/sNVgagAAAAAAAAAAAAAAAAAAAABgVbBqYG+glbDq8P/w/w=="];
fntEmerald[102]=[6,8,"8P/w//D/YP2g9vD2YFWgpgAAAAAAAAAAAAAAAAAAAADw9vD28Pbw9vD68P/w/w=="];
fntEmerald[103]=[6,8,"8P/w//D/8P/w//D/sNVgagAAAAAAAAAAAAAAAAAAAABgb2BvYJVg6mB/oJWw6g=="];
fntEmerald[104]=[6,8,"8P/w//D/8G/wb/BvsFVgagAAAAAAAAAAAAAAAAAAAABgb2BvYG9gb6Cv8P/w/w=="];
fntEmerald[105]=[4,8,"AP8A/wD/ANsA6wD/ANsA2wAAAAAAAAAAAAAAAAAAAAAA2wDbANsA2wDrAP8A/w=="];
fntEmerald[106]=[5,8,"wP/A/8D/gP2A/sD/gP2A/QAAAAAAAAAAAAAAAAAAAACA/YD9gP2A/YBtgJbA6g=="];
fntEmerald[107]=[6,8,"8P/w//D/8G/wb/BvYG+gbQAAAAAAAAAAAAAAAAAAAACwZvBWsGlgbqCv8P/w/w=="];
fntEmerald[108]=[4,8,"AP8A/wD/ANsA2wDbANsA2wAAAAAAAAAAAAAAAAAAAAAA2wDbANsA2wDrAP8A/w=="];
fntEmerald[109]=[6,8,"8P/w//D/8P/w//D/sFVgZgAAAAAAAAAAAAAAAAAAAABgZmBmYGZgZqC78P/w/w=="];
fntEmerald[110]=[6,8,"8P/w//D/8P/w//D/sFVgagAAAAAAAAAAAAAAAAAAAABgb2BvYG9gb6Cv8P/w/w=="];
fntEmerald[111]=[6,8,"8P/w//D/8P/w//D/sNVgagAAAAAAAAAAAAAAAAAAAABgb2BvYG+glbDq8P/w/w=="];
fntEmerald[112]=[6,8,"8P/w//D/8P/w//D/sFVgagAAAAAAAAAAAAAAAAAAAABgb2BvoFWwavBv8G/wrw=="];
fntEmerald[113]=[6,8,"8P/w//D/8P/w//D/YNVgagAAAAAAAAAAAAAAAAAAAABgb2BvYJVg6mD/YP+g/w=="];
fntEmerald[114]=[5,8,"wP/A/8D/wP/A/8D/gGWAWgAAAAAAAAAAAAAAAAAAAADAa8BvwG/Ab8CvwP/A/w=="];
fntEmerald[115]=[6,8,"8P/w//D/8P/w//D/sNVgagAAAAAAAAAAAAAAAAAAAADwm7DlYGqglbDq8P/w/w=="];
fntEmerald[116]=[6,8,"8P/w//D/8P/w9vD2YFWgpgAAAAAAAAAAAAAAAAAAAADw9vD28PZg+aD+8P/w/w=="];
fntEmerald[117]=[6,8,"8P/w//D/8P/w//D/YG9gbwAAAAAAAAAAAAAAAAAAAABgb2BvYG9glaDq8P/w/w=="];
fntEmerald[118]=[6,8,"8P/w//D/8P/w//D/YG9gbwAAAAAAAAAAAAAAAAAAAABgb6CZsNmw5vD68P/w/w=="];
fntEmerald[119]=[6,8,"8P/w//D/8P/w//D/YHdgZgAAAAAAAAAAAAAAAAAAAABgZmBmYGagmbDu8P/w/w=="];
fntEmerald[120]=[6,8,"8P/w//D/8P/w//D/YG+gmQAAAAAAAAAAAAAAAAAAAACw5vD2sNlgaqCv8P/w/w=="];
fntEmerald[121]=[6,8,"8P/w//D/8P/w//D/YG9gbwAAAAAAAAAAAAAAAAAAAABgb2BvYJVg6mB/oJWw6g=="];
fntEmerald[122]=[6,8,"8P/w//D/8P/w//D/YFWgqQAAAAAAAAAAAAAAAAAAAACw9vDa8GtgVaCq8P/w/w=="];
fntEmerald[161]=[4,3,"AP8A/wD/AP8A2wDrAP8A2wAAAAAAAAAAAAAAAAAAAAAA2wDbANsA2wDbANsA6w=="];
fntEmerald[170]=[6,3,"8P+w1bBpsG2wbWCWoOvw/wAAAAAAAAAAAAAAAAAAAADw//D/8P/w//D/8P/w/w=="];
fntEmerald[186]=[6,3,"8P+w1WBqYG9gb6CVsOrw/wAAAAAAAAAAAAAAAAAAAADw//D/8P/w//D/8P/w/w=="];
fntEmerald[191]=[6,3,"8P/w//D/8P/w9vD68P/w9gAAAAAAAAAAAAAAAAAAAADw9vDa8Gtgb2BvoJWw6g=="];
fntEmerald[192]=[6,10,"8Naw/fD/sNVgamBvYG9gbwAAAAAAAAAAAAAAAAAAAABgVWBqYG9gb6Cv8P/w/w=="];
fntEmerald[193]=[6,10,"sPXw2/D/sNVgamBvYG9gbwAAAAAAAAAAAAAAAAAAAABgVWBqYG9gb6Cv8P/w/w=="];
fntEmerald[196]=[6,8,"YG+gr/D/sNVgamBvYG9gbwAAAAAAAAAAAAAAAAAAAABgVWBqYG9gb6Cv8P/w/w=="];
fntEmerald[199]=[6,8,"8P/w//D/sNVgaqBv8G/wbwAAAAAAAAAAAAAAAAAAAADwb2BvoJXw5rD5sNbw6g=="];
fntEmerald[200]=[6,10,"8Naw/fD/YFWgavBv8G+wVQAAAAAAAAAAAAAAAAAAAACwavBv8G9gVaCq8P/w/w=="];
fntEmerald[201]=[6,10,"sPXw2/D/YFWgavBv8G+wVQAAAAAAAAAAAAAAAAAAAACwavBv8G9gVaCq8P/w/w=="];
fntEmerald[202]=[6,8,"8Paw3fD/YFWgavBv8G+wVQAAAAAAAAAAAAAAAAAAAACwavBv8G9gVaCq8P/w/w=="];
fntEmerald[203]=[6,10,"YG+gr/D/YFWgavBv8G+wVQAAAAAAAAAAAAAAAAAAAACwavBv8G9gVaCq8P/w/w=="];
fntEmerald[204]=[6,10,"8Naw/fD/YFWgpvD28Pbw9gAAAAAAAAAAAAAAAAAAAADw9vD28PZgVaCq8P/w/w=="];
fntEmerald[205]=[6,3,"sPXw2/D/YFWgpvD28Pbw9gAAAAAAAAAAAAAAAAAAAADw9vD28PZgVaCq8P/w/w=="];
fntEmerald[206]=[6,10,"8Paw3fD/YFWgpvD28Pbw9gAAAAAAAAAAAAAAAAAAAADw9vD28PZgVaCq8P/w/w=="];
fntEmerald[207]=[6,10,"YG+gr/D/YFWgpvD28Pbw9gAAAAAAAAAAAAAAAAAAAADw9vD28PZgVaCq8P/w/w=="];
fntEmerald[209]=[6,10,"0NZgbfD/YG9gW2BbYGZgZgAAAAAAAAAAAAAAAAAAAABgaWBtYG5gb6Cv8P/w/w=="];
fntEmerald[210]=[6,10,"8Naw/fD/sNVgamBvYG9gbwAAAAAAAAAAAAAAAAAAAABgb2BvYG+glbDq8P8="];
fntEmerald[211]=[6,10,"sPXw2/D/sNVgamBvYG9gbwAAAAAAAAAAAAAAAAAAAABgb2BvYG+glbDq8P8="];
fntEmerald[212]=[6,10,"8Paw3fD/sNVgamBvYG9gbwAAAAAAAAAAAAAAAAAAAABgb2BvYG+glbDq8P8="];
fntEmerald[214]=[6,8,"YG+gr/D/sNVgamBvYG9gbwAAAAAAAAAAAAAAAAAAAABgb2BvYG+glbDq8P8="];
fntEmerald[217]=[6,10,"8Naw/fD/YG9gb2BvYG9gbwAAAAAAAAAAAAAAAAAAAABgb2BvYG+glbDq8P/w/w=="];
fntEmerald[218]=[6,10,"sPXw2/D/YG9gb2BvYG9gbwAAAAAAAAAAAAAAAAAAAABgb2BvYG+glbDq8P/w/w=="];
fntEmerald[219]=[6,10,"8Paw3fD/YG9gb2BvYG9gbwAAAAAAAAAAAAAAAAAAAABgb2BvYG+glbDq8P/w/w=="];
fntEmerald[220]=[6,8,"YG+gr/D/YG9gb2BvYG9gbwAAAAAAAAAAAAAAAAAAAABgb2BvYG+glbDq8P/w/w=="];
fntEmerald[223]=[6,10,"8P/w//D/8FawabBtsG3wVgAAAAAAAAAAAAAAAAAAAACwaWBuoG2wbvCv8P/w/w=="];
fntEmerald[224]=[6,10,"8P/w//D/8Naw/fD/sNVg6gAAAAAAAAAAAAAAAAAAAABg1WBqYG9glaDq8P/w/w=="];
fntEmerald[225]=[6,10,"8P/w//D/sPXw2/D/sNVg6gAAAAAAAAAAAAAAAAAAAABg1WBqYG9glaDq8P/w/w=="];
fntEmerald[226]=[6,3,"8P/w//D/8Paw3fD/sNVg6gAAAAAAAAAAAAAAAAAAAABg1WBqYG9glaDq8P/w/w=="];
fntEmerald[228]=[6,8,"8P/w//D/YG+gr/D/sNVg6gAAAAAAAAAAAAAAAAAAAABg1WBqYG9glaDq8P/w/w=="];
fntEmerald[231]=[6,3,"8P/w//D/8P/w//D/sNVgagAAAAAAAAAAAAAAAAAAAADwb2BvoJXw5rD5sNbw6g=="];
fntEmerald[232]=[6,3,"8P/w//D/8Naw/fD/sNVgagAAAAAAAAAAAAAAAAAAAABgVbBqYG+glbDq8P/w/w=="];
fntEmerald[233]=[6,3,"8P/w//D/sPXw2/D/sNVgagAAAAAAAAAAAAAAAAAAAABgVbBqYG+glbDq8P/w/w=="];
fntEmerald[234]=[6,3,"8P/w//D/8Paw3fD/sNVgagAAAAAAAAAAAAAAAAAAAABgVbBqYG+glbDq8P/w/w=="];
fntEmerald[235]=[6,3,"8P/w//D/YG+gr/D/sNVgagAAAAAAAAAAAAAAAAAAAABgVbBqYG+glbDq8P/w/w=="];
fntEmerald[236]=[6,3,"8P/w//D/8Naw/fD/8Pbw9gAAAAAAAAAAAAAAAAAAAADw9vD28Pbw9vD68P/w/w=="];
fntEmerald[237]=[6,3,"8P/w//D/sPXw2/D/8Pbw9gAAAAAAAAAAAAAAAAAAAADw9vD28Pbw9vD68P/w/w=="];
fntEmerald[238]=[6,3,"8P/w//D/8Paw3fD/8Pbw9gAAAAAAAAAAAAAAAAAAAADw9vD28Pbw9vD68P/w/w=="];
fntEmerald[239]=[6,3,"8P/w//D/YG+gr/D/8Pbw9gAAAAAAAAAAAAAAAAAAAADw9vD28Pbw9vD68P/w/w=="];
fntEmerald[241]=[6,3,"8P/w//D/0NZgbfD/sFVgagAAAAAAAAAAAAAAAAAAAABgb2BvYG9gb6Cv8P/w/w=="];
fntEmerald[242]=[6,3,"8P/w//D/8Naw/fD/sNVgagAAAAAAAAAAAAAAAAAAAABgb2BvYG+glbDq8P/w/w=="];
fntEmerald[243]=[6,3,"8P/w//D/sPXw2/D/sNVgagAAAAAAAAAAAAAAAAAAAABgb2BvYG+glbDq8P/w/w=="];
fntEmerald[244]=[6,3,"8P/w//D/8Paw3fD/sNVgagAAAAAAAAAAAAAAAAAAAABgb2BvYG+glbDq8P/w/w=="];
fntEmerald[246]=[6,8,"8P/w//D/YG+gr/D/sNVgagAAAAAAAAAAAAAAAAAAAABgb2BvYG+glbDq8P/w/w=="];
fntEmerald[249]=[6,3,"8P/w//D/8Naw/fD/YG9gbwAAAAAAAAAAAAAAAAAAAABgb2BvYG9glaDq8P/w/w=="];
fntEmerald[250]=[6,3,"8P/w//D/sPXw2/D/YG9gbwAAAAAAAAAAAAAAAAAAAABgb2BvYG9glaDq8P/w/w=="];
fntEmerald[251]=[6,3,"8P/w//D/8Paw3fD/YG9gbwAAAAAAAAAAAAAAAAAAAABgb2BvYG9glaDq8P/w/w=="];
fntEmerald[252]=[6,8,"8P/w//D/YG+gr/D/YG9gbwAAAAAAAAAAAAAAAAAAAABgb2BvYG9glaDq8P/w/w=="];
var fntFireLeaf={};
fntFireLeaf[32]=[3,3,""];
fntFireLeaf[33]=[6,3,"8P/w9vD28Pbw9vD28Pbw9gAAAAAAAAAAAAAAAAAAAADw//D28Pbw+vD/8P8="];
fntFireLeaf[36]=[8,3,"//9v9Zv22/bb9mv1v/Zb1QAAAAAAAAAAAAAAAAAAAACr5lvVq+b/+v//////////"];
fntFireLeaf[37]=[8,3,"AADbVttma2ZvVq+pv/1W9gAAAAAAAAAAAAAAAAAAAABm9mbbVtuq6w=="];
fntFireLeaf[39]=[3,3,"/1v/W/+b/2v/r////////wAAAAAAAAAAAAAAAAAAAAD/////////////////////"];
fntFireLeaf[40]=[5,3,"AADA9sDawNvA28DbwNvA2wAAAAAAAAAAAAAAAAAAAADA28DbwNvA28DmwPrA/8D/"];
fntFireLeaf[41]=[5,3,"AADA28DmwPbA9sD2wPbA9gAAAAAAAAAAAAAAAAAAAADA9sD2wPbA9sDawOvA/8D/"];
fntFireLeaf[42]=[9,3,"///////////229rma/lv/QDAAMAAwADAAMAAwADAAMCb9uba+uv//wAAAAAAAAAAAMAAwADAAMA="];
fntFireLeaf[43]=[8,3,"AAD///////+//b/9W9Wr6QAAAAAAAAAAAAAAAAAAAAC//b/+//////////8="];
fntFireLeaf[44]=[5,3,"wP/A/8D/wP/A/8D/wP/A/wAAAAAAAAAAAAAAAAAAAADA/8DWwNbA5sDawOvA/8D/"];
fntFireLeaf[45]=[6,3,"8P/w//D/8P/w//D/YFWgqgAAAAAAAAAAAAAAAAAAAADw//D/8P/w/w=="];
fntFireLeaf[46]=[5,3,"wP/A/8D/wP/A/8D/wP/A/wAAAAAAAAAAAAAAAAAAAADA/8DWwNbA6g=="];
fntFireLeaf[47]=[6,3,"8P9g/2D/oP2w/bD28Pbw2gAAAAAAAAAAAAAAAAAAAADw2/Br8G/wrw=="];
fntFireLeaf[48]=[6,3,"8P/w/7DVYGpgb2BvYG9gbwAAAAAAAAAAAAAAAAAAAABgb2BvoJWw6vD/8P8="];
fntFireLeaf[49]=[6,3,"8P/w//D28Nbw5vD28Pbw9gAAAAAAAAAAAAAAAAAAAADw9vD2sNWw6vD/8P8="];
fntFireLeaf[50]=[6,3,"8P/w/7DVYGpgb2CvoP2w9gAAAAAAAAAAAAAAAAAAAADw2vBrYFWgqvD/8P8="];
fntFireLeaf[51]=[6,3,"8P/w/7DVYGpgr2D/sPVg+gAAAAAAAAAAAAAAAAAAAABg/2B/oJWw6vD/8P8="];
fntFireLeaf[52]=[6,3,"8P/w/7D1sNmw2bBpsG2wbQAAAAAAAAAAAAAAAAAAAABgVaCpsP2w/vD/8P8="];
fntFireLeaf[53]=[6,3,"8P/w/2BVoGrwb/BvsFVgqgAAAAAAAAAAAAAAAAAAAABg/2B/oJWw6vD/8P8="];
fntFireLeaf[54]=[6,3,"8P/w/7DVYGqgb/BvsFVgagAAAAAAAAAAAAAAAAAAAABgb2BvoJWw6vD/8P8="];
fntFireLeaf[55]=[6,3,"8P/w/2BVYKpg/2D/oP2w/QAAAAAAAAAAAAAAAAAAAACw9vD28Pbw+vD/8P8="];
fntFireLeaf[56]=[6,3,"8P/w/7DVYGpgb2BvsJVgagAAAAAAAAAAAAAAAAAAAABgb2BvoJWw6vD/8P8="];
fntFireLeaf[57]=[6,3,"8P/w/7DVYGpgb2BvYNVg6gAAAAAAAAAAAAAAAAAAAABg/2BvoJWw6vD/8P8="];
fntFireLeaf[58]=[5,8,"wP/A/8D/wP/A1sDWwOrA/wAAAAAAAAAAAAAAAAAAAADA1sDWwOrA/w=="];
fntFireLeaf[59]=[5,3,"AADA/8D/wP/A1sDWwOrA/wAAAAAAAAAAAAAAAAAAAADA1sDWwObA2sDrwP/A/8D/"];
fntFireLeaf[61]=[8,3,"AAD//////////1vVq+r//wAAAAAAAAAAAAAAAAAAAABb1avq////////////////"];
fntFireLeaf[63]=[6,3,"8P+w1WBqYG9gb6ClsPbw9gAAAAAAAAAAAAAAAAAAAADw//D28Pbw+vD/8P8="];
fntFireLeaf[65]=[6,3,"8P/w//D/sNVgamBvYG9gVQAAAAAAAAAAAAAAAAAAAABgamBvYG+gr/D/8P8="];
fntFireLeaf[66]=[6,3,"8P/w//D/sFVgamBvsFVgagAAAAAAAAAAAAAAAAAAAABgb2BvoFWwqvD/8P8="];
fntFireLeaf[67]=[6,3,"8P/w//D/sNVgaqBv8G/wbwAAAAAAAAAAAAAAAAAAAADwb2BvoJWw6vD/8P8="];
fntFireLeaf[68]=[6,3,"8P/w//D/sFVgamBvYG9gbwAAAAAAAAAAAAAAAAAAAABgb2BvoFWwqvD/8P8="];
fntFireLeaf[69]=[6,3,"8P/w//D/YFWgavBvsFWwagAAAAAAAAAAAAAAAAAAAADwb/BvYFWgqvD/8P8="];
fntFireLeaf[70]=[6,3,"8P/w//D/YFWgavBvsFWwagAAAAAAAAAAAAAAAAAAAADwb/Bv8G/wr/D/8P8="];
fntFireLeaf[71]=[6,3,"8P/w//D/sNVgamBv8G9gbQAAAAAAAAAAAAAAAAAAAABgbmBvoJWw6vD/8P8="];
fntFireLeaf[72]=[6,3,"8P/w//D/YG9gb2BvYFVgagAAAAAAAAAAAAAAAAAAAABgb2BvYG+gr/D/8P8="];
fntFireLeaf[73]=[6,3,"8P/w//D/YFWgpvD28Pbw9gAAAAAAAAAAAAAAAAAAAADw9vD2YFWgqvD/8P8="];
fntFireLeaf[74]=[6,3,"8P/w//D/YP9g/2D/YP9g/wAAAAAAAAAAAAAAAAAAAABg/2BvoJWw6vD/8P8="];
fntFireLeaf[75]=[6,3,"8P/w//D/YG+wbfBm8FvwWwAAAAAAAAAAAAAAAAAAAADwZrBtYG+gr/D/8P8="];
fntFireLeaf[76]=[6,3,"8P/w//D/8G/wb/Bv8G/wbwAAAAAAAAAAAAAAAAAAAADwb/BvYFWgqvD/8P8="];
fntFireLeaf[77]=[6,3,"8P/w//D/YG9gWWBZYGZgZgAAAAAAAAAAAAAAAAAAAABgamBvYG+gr/D/8P8="];
fntFireLeaf[78]=[6,3,"8P/w//D/YG9gW2BbYGZgaQAAAAAAAAAAAAAAAAAAAABgbWBuYG+gr/D/8P8="];
fntFireLeaf[79]=[6,3,"8P/w//D/sNVgamBvYG9gbwAAAAAAAAAAAAAAAAAAAABgb2BvoJWw6vD/8P8="];
fntFireLeaf[80]=[6,3,"8P/w//D/sFVgamBvYG+gVQAAAAAAAAAAAAAAAAAAAACwavBv8G/wr/D/8P8="];
fntFireLeaf[81]=[6,3,"8P/w//D/sNVgamBvYG9gbwAAAAAAAAAAAAAAAAAAAABgVmBpkJXg6vD/8P8="];
fntFireLeaf[82]=[6,3,"8P/w//D/sFVgamBvYG+gVQAAAAAAAAAAAAAAAAAAAACwaWBuYG+gr/D/8P8="];
fntFireLeaf[83]=[6,3,"8P/w//D/sNVgavBv8Jaw6QAAAAAAAAAAAAAAAAAAAABg/2BvoJWw6vD/8P8="];
fntFireLeaf[84]=[6,3,"8P/w//D/YFWgpvD28Pbw9gAAAAAAAAAAAAAAAAAAAADw9vD28Pbw+vD/8P8="];
fntFireLeaf[85]=[6,3,"8P/w//D/YG9gb2BvYG9gbwAAAAAAAAAAAAAAAAAAAABgb2BvoJWw6vD/8P8="];
fntFireLeaf[86]=[6,8,"8P/w//D/YG9gb2BvYG+gmQAAAAAAAAAAAAAAAAAAAACw2bDm8Pbw+vD/8P8="];
fntFireLeaf[87]=[6,8,"8P/w//D/YG9gb2BmYGZgZgAAAAAAAAAAAAAAAAAAAABgWWBZYGqgr/D/8P8="];
fntFireLeaf[88]=[6,8,"8P/w//D/YG9gb7DZsObw9gAAAAAAAAAAAAAAAAAAAACw2WBuYG+gr/D/8P8="];
fntFireLeaf[89]=[6,8,"8P/w//D/YG9gb6CZsNmw5gAAAAAAAAAAAAAAAAAAAADw9vD28Pbw+vD/8P8="];
fntFireLeaf[90]=[6,8,"8P/w//D/YFVgqqD9sPbw9gAAAAAAAAAAAAAAAAAAAADw2vBrYFWgqvD/8P8="];
fntFireLeaf[96]=[3,3,"/9v/b/9b/1v/q////////wAAAAAAAAAAAAAAAAAAAAD/////////////////////"];
fntFireLeaf[97]=[6,8,"8P/w//D/8P/w//D/YNVgagAAAAAAAAAAAAAAAAAAAABgb2BtYJag6/D/8P8="];
fntFireLeaf[98]=[6,8,"8P/w//D/8G/wb/BvsFVgagAAAAAAAAAAAAAAAAAAAABgb2BvoFWwqvD/8P8="];
fntFireLeaf[99]=[6,8,"8P/w//D/8P/w//D/sNVgagAAAAAAAAAAAAAAAAAAAADwb2BvoJWw6vD/8P8="];
fntFireLeaf[100]=[6,8,"8P/w//D/YP9g/2D/YNVgagAAAAAAAAAAAAAAAAAAAABgb2BvYJWg6vD/8P8="];
fntFireLeaf[101]=[6,8,"8P/w//D/8P/w//D/sNVgagAAAAAAAAAAAAAAAAAAAABgVbBqYJWw6vD/8P8="];
fntFireLeaf[102]=[5,8,"8P/w//D/sPXw2vDbsFWwmgAAAAAAAAAAAAAAAAAAAADw2/Db8Nvw6/D/8P8="];
fntFireLeaf[103]=[6,8,"8P/w//D/8P/w//D/sNVgagAAAAAAAAAAAAAAAAAAAABgb2BvYJVg6qDVsOo="];
fntFireLeaf[104]=[6,8,"8P/w//D/8G/wb/BvsFVgagAAAAAAAAAAAAAAAAAAAABgb2BvYG+gr/D/8P8="];
fntFireLeaf[105]=[4,8,"AP8A/wD/ANsA6wD/ANsA2wAAAAAAAAAAAAAAAAAAAAAA2wDbANsA6wD/AP8="];
fntFireLeaf[106]=[6,8,"8P/w//D/sP2w/vD/sP2w/QAAAAAAAAAAAAAAAAAAAACw/bD9sG2wbbCW8Oo="];
fntFireLeaf[107]=[5,8,"wP/A/8D/wG/Ab8BvgG3AZgAAAAAAAAAAAAAAAAAAAADAW8BmgGmArsD/wP8="];
fntFireLeaf[108]=[5,8,"wP/A/8D/wNbA5sD2wPbA9gAAAAAAAAAAAAAAAAAAAADA9sD2wPbA+sD/wP8="];
fntFireLeaf[109]=[6,8,"8P/w//D/8P/w//D/sFVgZgAAAAAAAAAAAAAAAAAAAABgZmBmYGagu/D/8P8="];
fntFireLeaf[110]=[5,8,"wP/A/8D/wP/A/8D/wFaAaQAAAAAAAAAAAAAAAAAAAACAbYBtgG2ArsD/wP8="];
fntFireLeaf[111]=[6,8,"8P/w//D/8P/w//D/sNVgagAAAAAAAAAAAAAAAAAAAABgb2BvoJWw6vD/8P8="];
fntFireLeaf[112]=[6,8,"8P/w//D/8P/w//D/sFVgagAAAAAAAAAAAAAAAAAAAABgb2BvoFWwavBv8K8="];
fntFireLeaf[113]=[6,8,"8P/w//D/8P/w//D/YNVgagAAAAAAAAAAAAAAAAAAAABgb2BvYJVg6mD/oP8="];
fntFireLeaf[114]=[5,8,"wP/A/8D/wP/A/8D/gGWAWgAAAAAAAAAAAAAAAAAAAADAa8BvwG/Ar8D/wP8="];
fntFireLeaf[115]=[5,8,"wP/A/8D/wP/A/8D/gFWAagAAAAAAAAAAAAAAAAAAAADAloDpgFWAqsD/wP8="];
fntFireLeaf[116]=[5,8,"wP/A/8D/wP/A28DbgFWAmgAAAAAAAAAAAAAAAAAAAADA28DbgNWA6sD/wP8="];
fntFireLeaf[117]=[6,8,"8P/w//D/8P/w//D/sG2wbQAAAAAAAAAAAAAAAAAAAACwbbBtcJaw6/D/8P8="];
fntFireLeaf[118]=[6,8,"8P/w//D/8P/w//D/YG9gbwAAAAAAAAAAAAAAAAAAAACgmbDZsObw+vD/8P8="];
fntFireLeaf[119]=[6,8,"8P/w//D/8P/w//D/YGZgZgAAAAAAAAAAAAAAAAAAAABgZmBmoJmw6vD/8P8="];
fntFireLeaf[120]=[6,8,"8P/w//D/8P/w//D/YG+gmQAAAAAAAAAAAAAAAAAAAADw5rDZYG6gr/D/8P8="];
fntFireLeaf[121]=[6,8,"8P/w//D/8P/w//D/YG9gbwAAAAAAAAAAAAAAAAAAAABgb2BvYJVg6qBVsOo="];
fntFireLeaf[122]=[6,8,"8P/w//D/8P/w//D/YFWgqQAAAAAAAAAAAAAAAAAAAACw9vDaYFWgqvD/8P8="];
fntFireLeaf[161]=[6,3,"AADw//D/8Pbw9vD/8Pbw9gAAAAAAAAAAAAAAAAAAAADw9vD28Pbw9vD28Prw//D/"];
fntFireLeaf[170]=[6,3,"sNWwabBtsG1glqDr8P/w/wAAAAAAAAAAAAAAAAAAAADw//D/8P/w//D/8P8="];
fntFireLeaf[186]=[6,3,"sNVgamBvYG+glbDq8P/w/wAAAAAAAAAAAAAAAAAAAADw//D/8P/w//D/8P8="];
fntFireLeaf[191]=[6,3,"AADw//D/8Pbw9vD/8Pbw9gAAAAAAAAAAAAAAAAAAAADw1mBqYG9gb6CVsOrw//D/"];
fntFireLeaf[192]=[6,12,"8Naw6fD/sNVgamBvYG9gVQAAAAAAAAAAAAAAAAAAAABgamBvYG+gr/D/8P8="];
fntFireLeaf[193]=[6,12,"sPXw2vD/sNVgamBvYG9gVQAAAAAAAAAAAAAAAAAAAABgamBvYG+gr/D/8P8="];
fntFireLeaf[196]=[6,8,"YG+gr/D/sNVgamBvYG9gVQAAAAAAAAAAAAAAAAAAAABgamBvYG+gr/D/8P8="];
fntFireLeaf[199]=[6,8,"8P/w//D/sNVgaqBv8G/wbwAAAAAAAAAAAAAAAAAAAABgb2CVsOaw+bDW8Os="];
fntFireLeaf[200]=[6,10,"8Naw6fD/YFWgavBvsFWwagAAAAAAAAAAAAAAAAAAAADwb/BvYFWgqvD/8P8="];
fntFireLeaf[201]=[6,10,"sPXw2vD/YFWgavBvsFWwagAAAAAAAAAAAAAAAAAAAADwb/BvYFWgqvD/8P8="];
fntFireLeaf[202]=[6,10,"8Paw2fD/YFWgavBvsFWwagAAAAAAAAAAAAAAAAAAAADwb/BvYFWgqvD/8P8="];
fntFireLeaf[203]=[6,10,"YG+gr/D/YFWgavBvsFWwagAAAAAAAAAAAAAAAAAAAADwb/BvYFWgqvD/8P8="];
fntFireLeaf[204]=[6,10,"8Naw6fD/YFWgpvD28Pbw9gAAAAAAAAAAAAAAAAAAAADw9vD2YFWgqvD/8P8="];
fntFireLeaf[205]=[6,3,"sPXw2vD/YFWgpvD28Pbw9gAAAAAAAAAAAAAAAAAAAADw9vD2YFWgqvD/8P8="];
fntFireLeaf[206]=[6,10,"8Paw2fD/YFWgpvD28Pbw9gAAAAAAAAAAAAAAAAAAAADw9vD2YFWgqvD/8P8="];
fntFireLeaf[207]=[6,10,"YG+gr/D/YFWgpvD28Pbw9gAAAAAAAAAAAAAAAAAAAADw9vD2YFWgqvD/8P8="];
fntFireLeaf[209]=[6,10,"0NZgbfD/YG9gW2BbYGZgaQAAAAAAAAAAAAAAAAAAAABgbWBuYG+gr/D/8P8="];
fntFireLeaf[210]=[6,10,"8Naw6fD/sNVgamBvYG9gbwAAAAAAAAAAAAAAAAAAAABgb2BvoJWw6vD/8P8="];
fntFireLeaf[211]=[6,10,"sPXw2vD/sNVgamBvYG9gbwAAAAAAAAAAAAAAAAAAAABgb2BvoJWw6vD/8P8="];
fntFireLeaf[212]=[6,10,"8Paw2fD/sNVgamBvYG9gbwAAAAAAAAAAAAAAAAAAAABgb2BvoJWw6vD/8P8="];
fntFireLeaf[214]=[6,8,"YG+gr/D/sNVgamBvYG9gbwAAAAAAAAAAAAAAAAAAAABgb2BvoJWw6vD/8P8="];
fntFireLeaf[217]=[6,10,"8Naw6fD/YG9gb2BvYG9gbwAAAAAAAAAAAAAAAAAAAABgb2BvoJWw6vD/8P8="];
fntFireLeaf[218]=[6,10,"sPXw2vD/YG9gb2BvYG9gbwAAAAAAAAAAAAAAAAAAAABgb2BvoJWw6vD/8P8="];
fntFireLeaf[219]=[6,10,"8Paw2fD/YG9gb2BvYG9gbwAAAAAAAAAAAAAAAAAAAABgb2BvoJWw6vD/8P8="];
fntFireLeaf[220]=[6,8,"YG+gr/D/YG9gb2BvYG9gbwAAAAAAAAAAAAAAAAAAAABgb2BvoJWw6vD/8P8="];
fntFireLeaf[223]=[6,10,"8P/w//D/8FawabBt8FawaQAAAAAAAAAAAAAAAAAAAABgbqBtsG7wr/D/8P8="];
fntFireLeaf[224]=[6,10,"8P/w//D/8Naw6fD/YNVgagAAAAAAAAAAAAAAAAAAAABgb2BtYJag6/D/8P8="];
fntFireLeaf[225]=[6,10,"8P/w//D/sPXw2vD/YNVgagAAAAAAAAAAAAAAAAAAAABgb2BtYJag6/D/8P8="];
fntFireLeaf[226]=[6,3,"8P/w//D/8Paw2fD/YNVgagAAAAAAAAAAAAAAAAAAAABgb2BtYJag6/D/8P8="];
fntFireLeaf[228]=[6,8,"8P/w//D/YG+gr/D/YNVgagAAAAAAAAAAAAAAAAAAAABgb2BtYJag6/D/8P8="];
fntFireLeaf[231]=[6,3,"8P/w//D/8P/w/7DVYGrwbwAAAAAAAAAAAAAAAAAAAABgb6CVsOaw+bDW8Oo="];
fntFireLeaf[232]=[6,3,"8P/w//D/8Naw6fD/sNVgagAAAAAAAAAAAAAAAAAAAABgVbBqYJWw6vD/8P8="];
fntFireLeaf[233]=[6,3,"8P/w//D/sPXw2vD/sNVgagAAAAAAAAAAAAAAAAAAAABgVbBqYJWw6vD/8P8="];
fntFireLeaf[234]=[6,3,"8P/w//D/8Paw2fD/sNVgagAAAAAAAAAAAAAAAAAAAABgVbBqYJWw6vD/8P8="];
fntFireLeaf[235]=[6,3,"8P/w//D/YG+gr/D/sNVgagAAAAAAAAAAAAAAAAAAAABgVbBqYJWw6vD/8P8="];
fntFireLeaf[236]=[6,3,"8P/w//D/8Naw6fD/8Pbw9gAAAAAAAAAAAAAAAAAAAADw9vD28Pbw+vD/8P8="];
fntFireLeaf[237]=[6,3,"8P/w//D/sPXw2vD/8Pbw9gAAAAAAAAAAAAAAAAAAAADw9vD28Pbw+vD/8P8="];
fntFireLeaf[238]=[6,3,"8P/w//D/8Paw2fD/8Pbw9gAAAAAAAAAAAAAAAAAAAADw9vD28Pbw+vD/8P8="];
fntFireLeaf[239]=[6,3,"8P/w//D/YG+gr/D/8Pbw9gAAAAAAAAAAAAAAAAAAAADw9vD28Pbw+vD/8P8="];
fntFireLeaf[241]=[6,3,"8P/w//D/0NZgbfD/sNVg2gAAAAAAAAAAAAAAAAAAAABg22DbYNug6/D/8P8="];
fntFireLeaf[242]=[6,3,"8P/w//D/8Naw6fD/sNVgagAAAAAAAAAAAAAAAAAAAABgb2BvoJWw6vD/8P8="];
fntFireLeaf[243]=[6,3,"8P/w//D/sPXw2vD/sNVgagAAAAAAAAAAAAAAAAAAAABgb2BvoJWw6vD/8P8="];
fntFireLeaf[244]=[6,3,"8P/w//D/8Paw2fD/sNVgagAAAAAAAAAAAAAAAAAAAABgb2BvoJWw6vD/8P8="];
fntFireLeaf[246]=[6,8,"8P/w//D/YG+gr/D/sNVgagAAAAAAAAAAAAAAAAAAAABgb2BvoJWw6vD/8P8="];
fntFireLeaf[249]=[6,3,"8P/w//D/8Naw6fD/sG2wbQAAAAAAAAAAAAAAAAAAAACwbbBtYJag6/D/8P8="];
fntFireLeaf[250]=[6,3,"8P/w//D/sPXw2vD/sG2wbQAAAAAAAAAAAAAAAAAAAACwbbBtYJag6/D/8P8="];
fntFireLeaf[251]=[6,3,"8P/w//D/8Paw2fD/sG2wbQAAAAAAAAAAAAAAAAAAAACwbbBtYJag6/D/8P8="];
fntFireLeaf[252]=[6,8,"8P/w//D/YG+gr/D/sG2wbQAAAAAAAAAAAAAAAAAAAACwbbBtYJag6/D/8P8="];

function FontStringSize($fontfile,$str){
 var size=0;
 for(var i=0;i<$str.length;i++){
  var c=$str.charCodeAt(i);
  if(c<256 && $fontfile[c]){
   size+=$fontfile[c][0];
  }
 }
 return size;
}


function imagesetpixel($image,$x,$y,$pixel){
 if($x>=0 && $y>=0 && $x<$image.width && $y<$image.height){
  $x|=0; $y|=0;
  $image.data[($x+$y*$image.width)*4]=$pixel[0];
  $image.data[($x+$y*$image.width)*4+1]=$pixel[1];
  $image.data[($x+$y*$image.width)*4+2]=$pixel[2];
 }
}

function ImageFontString($image, $fontfile, $str, $x, $y, $pixel1, $pixel2){
 $xoffsets=[$x,$x+8,$x,$x+8];
 $yoffsets=[$y,$y,$y+8,$y+8];
 for($i=0;$i<$str.length;$i++){
  $c=$str.charCodeAt($i);
  if($c>=256 || !$fontfile[$c])continue;
  $ch=$fontfile[$c];
  $ystart=$ch[1];
  if(typeof $ch[2]=="string"){
   $ch[2]=Base64.decode($ch[2]);
  }
  $character=$ch[2];
  for($j=0;$j<$character.length;$j+=2){
   $line=($character[$j]||0)|(($character[$j+1]||0)<<8);
   $xoffset=$xoffsets[$j>>4];
   $yoffset=$yoffsets[$j>>4]+(($j>>1)&0x07);
   if($line!=0){
    for($k=0;$k<8;$k++){
     $index=($line>>14)&3;
     if($index==1){
      imagesetpixel($image,$xoffset+$k,$yoffset,$pixel1);
     }
     if($index==2){
      imagesetpixel($image,$xoffset+$k,$yoffset,$pixel2);
     }
     $line=($line<<2)&0xFFFF;
    }
   }
  }
  $size=$ch[0];
  $xoffsets[0]+=$size;
  $xoffsets[1]+=$size;
  $xoffsets[2]+=$size;
  $xoffsets[3]+=$size;
 }
}


function setInt32BE(array,index,value){
 value|=0 // ensure a 32 bit integer
 array[index]=(value>>24)&0xFF
 array[index+1]=(value>>16)&0xFF
 array[index+2]=(value>>8)&0xFF
 array[index+3]=(value)&0xFF
}


