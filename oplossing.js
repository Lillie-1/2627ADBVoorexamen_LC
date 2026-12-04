// Maak 4 verschillende types van variabelen ( /4)

//Tel van 20 naar 0 (inclusief) en print enkel de negatieve getallen ( /2)
for(i=0; i<20; i++){
    if(i % 2 == 0){
        continue;        
    } else {
        console.log(i);
         
    }
}

//Tel alle even getallen met elkaar op uit deze array [10,9,5,8,4,2,3,6,8] ( /2)

const getal = [10,9,5,8,4,2,3,6,8];
let uitkomst = 0;
for(i=0; i<getal.length; i++){
    uitkomst += getal[i]
    console.log(uitkomst);   
}

//een random getal maak je met onderstaande code.
//  Gebruik een lus en gooi 10 keer. Tel het aantal keer dat je een oneven getal hebt geworpen.
//  Als resultaat zie je de hoeveelste worp het is, en de waarde van de worp.
//  Op het einde print je het aantal oneven getallen. ( /4)
// Math.floor(Math.random() * 6) + 1;

for(i=0; i<=10; i++) {
let worp = Math.floor(Math.random() * 6) + 1;
    if(worp %2 == 0){
        console.log(`even worp ${i}: ${worp}`);
    } else {
        console.log(`oneven worp ${i}: ${worp}`);               
    }
}

//Karel beschikt over 240 euro. Hij wil een aantal zaken kopen.[120, 10,16,70,100,20,17] 
// ["rolschaatsen", "zak snoep","party-gadgets","koptelefoon","draadloze speaker","micro","1 pizza"]
//  In de array vind je de prijzen van elk item, in de andere array de producten die hij wil kopen.
//  als je van links naar rechts aankoopt, wat kan hij dan allemaal kopen.
//  (TIP: als je op een punt komt dat het ene te duur is, 
// kan je mogelijks nog het volgende aankopen) ( /6) 
// output: toon alles wat hij heeft kunnen kopen (de prijs + product), 
// toon vervolgens wat hij niet heeft kunnen kopen.
let budget = 240;
const prijzen = [120, 10,16,70,100,20,17];
const producten = ["rolschaatsen", "zak snoep","party-gadgets","koptelefoon","draadloze speaker","micro","1 pizza"];

for(i=0; i<prijzen.length; i++){
    if(budget>prijzen[i]){
        budget -= prijzen[i];
        console.log(`${prijzen[i]} euro voor ${producten[i]} en ik heb nog ${budget} over`);        
    } else {
        console.log(`Dit heb ik niet kunnen kopen: ${prijzen[i]} euro voor ${producten[i]}`);       
    }   
}
