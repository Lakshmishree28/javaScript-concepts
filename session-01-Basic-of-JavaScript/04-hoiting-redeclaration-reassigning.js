/**
 * Why Use or Avoid var?
 * var is considered less safe than let or const due to its function scope and re-delaration ability.
 */
//Redeclaration and Reassigning both can perform
var data;//declaration
data="info1";//assigning
var data;//Redeclaration
data="info2";//Reassigning
console.log(data);

//Reassigning only can perform

let a;//declaration
a=12;//assigning
a=14;//reassigning
console.log(a);

//Redeclaration and Reassigning both cannot perform
const PI=3.14;

//hoisting
console.log(name1);
var name1;
//console.log(name1);

let name2="NandhiniDorai";
console.log(name2);

const PI1=3.14;
console.log(PI1);

//Function scope and Block scope
/**
 * Function scope:
 * Syntax:
 * function function_name(){
 * statement;
 * }
 * function_name();--->function call
 * 
 * Block Scope:
 * function function_name(){
 * if(condition){
 *      statement;---> block scope 
 * }
 * }
 */
//Hoisting with Function
greet();
function greet(){
    console.log("Hello");
}
//Hoisting with Function Expression
//sayHello();-->cannot be allowed before the function it causes error by the message -->its not a function
var sayHello=function(){
    console.log("Function Expression");
} 
sayHello();

//Real-Time Example for Hoisting
function  processData(){
    if(true){
        console.log(data);//-->undefined
        var  data="Data Loaded";
        console.log(data);//Data Loaded
    }
}
processData();
//Re-declaration with Function Scope
function test(){
    var data1=25;
    var data1=35;
    console.log(data1);//output :35
}
test();
//Re-declaration with Different Scope
let num1=10;
{
    let num=20;
    console.log(num1);//20
}
console.log(num1);//10
//var will be overwrite for var both output will be 20
//Reassigning in array using const
const arr=[1,2,3];
arr[0]=10;
console.log(arr);//[10,2,3]
//Reassigning properties in const objects
const obj={name:"abc",age:23};
obj.age=10;
console.log(obj);//age:10
//Reassigning in loops
let sum=0;
for(i=1;i<=5;i++){
    sum+=i;
}
console.log(sum);