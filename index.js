// Q-1.  Your school has the following grading system based upon the marks (M) obtained by a student:
// If M≤10, the grade will be E.
// If 11≥M≤20, the grade will be D.
// If 21≥M≤30, the grade will be C.
// If 31≥M≤40, the grade will be B.
// If 41≥M≤50, the grade will be A.
// Your friend will enter his marks out of 50, and your task is to print his grades using a switch statement.

let m = 35;
switch (true) {
    case m<10:
        console.log("Grade E");
        break;
    case m>=11 && m<=20:
        console.log("Grade D");
        break;
    case m>=21 && m<=30:
        console.log("Grade  C");
        break;
    case m>=31 && m<=40:
        console.log("Grade B");
        break;
    case m>=41 && m<=50:
        console.log("Grade A");
        break;
    default:
        break;
}



// -------------------------------------------------------------------------------------------------------------
// Q-2.  You are provided with a table containing some characters and their corresponding values.
// Your task will be to find the value from the table corresponding to an input character and return it.
// | P or p - PrepBytes |
// | Z or z - Zenith |
// | E or e - Expert Coder |
// | D or d - Data Structure |

let alphabet = prompt("Enter the alphabet");
if(alphabet == "P" || alphabet == "p"){
    console.log("PrepBytes");
}
else if(alphabet == "Z" || alphabet == "z"){
    console.log("Zenith");
}
else if(alphabet == "E" || alphabet == "e"){
    console.log("Expert Coder");
}
else if(alphabet == "D" || alphabet == "d"){
    console.log("Data Structure");
}
else{
    console.log("Invalid");
}



// -------------------------------------------------------------------------------------------------------------
// Q-3.  Take three numbers and print the largest number among them if all of three are same print −1.

let A = 2;
let B = 2;
let C = 2;

if(A>B && A>C){
    console.log("A is the largest number");
}
else if(B>A && B>C){
    console.log("B is the largest number"); 
}
else if(C>A && C>B){
    console.log("C is the largest number");
}
else{
    console.log("-1");
}




// ---------------------------------------------------------------------------------------------------------------
// Q-4.  You are given 3 distinct integers X, Y and Z and your task is to find and return the second smallest integer among the three provided integers.

let X = 10;
let Y= 15;
let Z = 20;

if((X>Y && X<Z) ||(X>Z && X<Y)){
    console.log("X is the second smallest integer");
}
else if((Y>X && Z>Y) || (Y<X && Y>Z)){
    console.log("Y is the second smallest integer");
}
else{
    console.log("Z is the second smallest integer");  
}




// -----------------------------------------------------------------------------------------------------
// Q-5.  Write a program takes takes three angles and checks whether the triangle is acute or obtuse.

let angleOne = 60;
let angleTwo = 110;
let angleThree = 60;

if(angleOne<=90 && angleTwo<=90 && angleThree<=90){
    console.log("This is an acute triangle");
}
else{
    console.log("This is an obtuse triangle");
}

