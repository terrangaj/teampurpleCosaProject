"use strict";

function rollDie(numOfDice){
    
    for (let i = 1; i<numOfDice; i++){
        const img = document.getElementById(`dice${i}`);
        img.src = `/images/dice/dice${i}.png`;
    }
}