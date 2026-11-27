display = document.querySelector('#display');
const button = document.querySelectorAll('.btn');
const number = document.querySelectorAll('.number');
const operator = document.querySelectorAll('.operator');
const clear = document.querySelector('[data-action = "clear"]');
const del = document.querySelector('[data-action = "delete"]');
const calculate = document.querySelector('[data-action = "calculate"]');


let firstnumber = "";
let secondnumber = "";
let issecondnumber = false;
let operatorValue = "";

let calc = false;


operator.forEach(function(operator){
    operator.addEventListener('click',function(){
        
        if(operatorValue === ""){
            operatorValue = operator.textContent;
            display.textContent += operatorValue;
        }
        else if(operatorValue !== "" && secondnumber === ""){
            display.textContent = display.textContent.slice(0,-1);
            operatorValue = operator.textContent;
            display.textContent += operatorValue;
        }
        issecondnumber = true;
    })

})

number.forEach(function(number){
    number.addEventListener('click',function(){
        
        if(calc === true){
            firstnumber = "";
            secondnumber = "";
            issecondnumber = false;
            operatorValue = "";
            display.textContent = "";
            calc = false;
        }

        if(issecondnumber === true){
            secondnumber += number.textContent;
            display.textContent += number.textContent;
        }
        else{
            firstnumber += number.textContent;
            display.textContent += number.textContent;
        }

    })
})

clear.addEventListener('click',function(){
    display.textContent = "";
    firstnumber = "";
    secondnumber = "";
    operatorValue = "";
    issecondnumber = false;
    calc = false;
})

del.addEventListener('click',function(){
    display.textContent = display.textContent.slice(0,-1);
    if(secondnumber !== ""){
        secondnumber = secondnumber.slice(0,-1);
    }
    else if(operatorValue !== "" && secondnumber === ""){
        operatorValue = "";
        issecondnumber = false;
    }
    else{
        firstnumber = firstnumber.slice(0,-1);
    }
    
})

let result;

calculate.addEventListener('click',function(){
    if(operatorValue === "+"){
        result = Number(firstnumber) + Number(secondnumber);
    }
    else if(operatorValue === "-"){
        result = Number(firstnumber) - Number(secondnumber);
    }
    else if(operatorValue === "*"){
        result = Number(firstnumber) * Number(secondnumber);
    }
    else if(operatorValue === "/"){
        result = Number(firstnumber) / Number(secondnumber);
    }

    display.textContent = result;
    calc = true;
})
