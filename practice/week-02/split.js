"use strict";

const people = 2;
const total = 100;
const percent = -10;

let withTip = (total, percent) => {
    if(isNaN(total)){
        return null;
    }else{
        return total + (total*(percent/100));
    }
}

let splitEqual = function(totalWithTip, people){
    if(people<= 0 || isNaN(totalWithTip)){
        return null;
    }else{
        return totalWithTip/people;
    }
}

const totalWithTip = withTip(total, percent);
const perPersonTotal = splitEqual(totalWithTip, people);

if(totalWithTip == null || perPersonTotal == null){
    console.log("No se puede dividir: revisa el total y el número de personas.");
}else{
    console.log(`El total de la cuenta con propina del ${percent}% es de: $${totalWithTip}`);
    console.log(`Cada una persona de las ${people} personas debe pagar: $${perPersonTotal}`);
}

