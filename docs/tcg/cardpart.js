var text=new Array("&nbsp;<br>&nbsp;",
 "Name - the name of the Pok&eacute;mon.",
 "Image - the picture of the Pok&eacute;mon that's named on the card.",
 "Energy - What type of Pok&eacute;mon this is.  It could be Fire, Water, Grass, Electric, Fighting, Psychic, Metal, Darkness, or Colorless.  This card is a -- type.",
 "Hit Points - How much damage the Pok&eacute;mon can take before it's Knocked Out.",
 "First Edition Symbol - This shows that this card is a First Edition card.  Not all Pok&eacute;mon cards have this. First Edition cards are usually more expensive.",
 "Attacks - This is a list of the different attacks the Pok&eacute;mon has and how many energy cards have to be attached to the Pok&eacute;mon for the attack to work (to the left).",
 "Weakness - This is the type of your Pok&eacute;mon that your Pok&eacute;mon is weak against.  Damage done by the type of Pok&eacute;mon that you're weak against is doubled.",
 "Resistance - This is the type of your Pok&eacute;mon that your Pok&eacute;mon is resistant to.  Damage done by the type of Pok&eacute;mon that you're resistant to is reduced by the amount shown.",
 "Flavor text - The Pok&eacute;mon's description, level (when compared to other cards with that Pok&eacute;mon) and Pok&eacute;mon number.  Adds something interesting to the game.",
 "Illustrator - the person who made the image on the card.  Not useful when playing the game.",
 "Number - The number of the card in the set.  Cards in expansion sets are numbered, and they're useful in card collecting.",
 "Rarity Symbol - Shows how rare the card is.  A circle means that card is common; a diamond, uncommon; and a star, rare.  Rare cards are harder to find because they're more expensive.",
 "Expansion Symbol - This symbol shows what expansion set this card is from. The Basic Set has no expansion symbol.",
 "Retreat Cost - How many attached Pok&eacute;mon cards you have to discard from your Pok&eacute;mon in order to return it to the Bench.",
 "Evolution - What stage the Pok&eacute;mon is at and what it evolves from.",
 "Pok&eacute;mon Info - The Pok&eacute;mon's class, height and weight.",
 "Pok&eacute;mon Power - Appears on the rarer cards. To use a Pok&eacute;mon Power, follow the directions on the card."
)
text[19]="Energy Cost - The number of Energy cards needed for the Pok&eacute;mon to use this attack. A <img src='../images/tcg/colorles.gif' width='16' height='16' alt='' /> icon means that any energy type can be used."
text[20]="Attack Name - The name of the attack. Some attacks give you instructions that explain how you should figure the damage on the attack."
text[21]="Damage - The amount of damage the attack does. If the number is followed by an 'x', '+', '-', or '?', the amount of damage done can change. Read the directions shown on the attack to find out more."
var br=(document.layers)?"<br>":""
document.write("<table><td width=\"85%\" height=\"75\">")
document.write("<div id='tkr' class='tkr'></div><span class='ticker' id='ticker1'><layer name='ticker1'>&nbsp;<br>&nbsp;<br>&nbsp;</layer></span>")
document.write("</td></tr></table>")
function ShowIt(num){
 setHTML('ticker1',null,"<span>"+text[num]+"</span>")
}
function setHTML(id,nestref,text){
 var o=obj_getObj(id)
 obj_write(o,text)
}