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
let oneven = 0;
let worp = Math.floor(Math.random() * 6) + 1;

for(i=0; i<=10; i++) {
    if(worp<0){
        console.log(`worp ${oneven++}: ${worp}`);        
    }
}