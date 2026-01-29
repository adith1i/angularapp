const prompt=require('prompt-sync')();
const {styleText}=require('node:util');

function add(num1,num2){
return num1+num2;
}
var sub=(num1,num2)=>{
return(num1-num2)
}

var name=prompt(styleText(['red','bold'],'enter your name:  '));
console.log(styleText(['green','bold'],'Name: ')+name)

const number1 = parseFloat(prompt('Enter the first number: '));
const number2 = parseFloat(prompt('Enter the second number: '));


if (!isNaN(number1) && !isNaN(number2)) {
    console.log('Sum Result:', add(number1, number2));
    console.log('Sub Result:', sub(number1, number2));
} else {
    console.log('Error: Please enter valid numbers.');
}