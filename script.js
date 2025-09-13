// =>q:1
var number1=20;
var number2=30;
if(number1>number2){
    console.log("The 1st number is maximum");
}
else{
    console.log("The 2nd number is maximum");
}
// =>q:2
var num1=15;
var num2=16;
var num3=17;
if(num1>num2 && num1>num3){
    console.log("The 1st number is maximum")
}
else if(num2>num1 && num2>num3){
    console.log("The 2nd number is maximum")
}
else{
    console.log("The 3rd number is maximum")
}
// =>q:3
var num=-2;
if(num==0){
    console.log("The number is zero")
}
else if(num>0){
    console.log("The number is positive")
}
else{
    console.log("The number is negative")
}
// =>q:4
var number=55;
if(number%5==0 && number%11==0){
    console.log("The number is divisible by both 5 and 11")
}
else{
    console.log("The number is not divisible by both 5 and 11")
}
// =>q:5
var num_1=45;
if(num_1%2==0){
    console.log("The number is even");
}
else{
       console.log("The number is odd");
}
// =>q:6
var year=2005;
if(year%2005==4){
console.log("The year is leap year")
}
else{
    console.log("The year is not a leap year")
}
// =>q:7
var alphabet=prompt("enter an alphabet");
if(alphabet=="a"||alphabet=="A"||alphabet=="e"||alphabet=="E"||alphabet=="i"||alphabet=="I"||alphabet=="o"
    ||alphabet=="O"||alphabet=="u"||alphabet=="U"){
        console.log("The alphabet is vowel.")
    }
    else{
        console.log("The alphabet is consonant.")
    }
    // =>q:8
    var ch=prompt("enter any alphabet");
    if(ch>="A" && ch<="Z"){
        console.log("The alphabet is uppercase")
    }
    else if(ch>="a" && ch<="z"){
        console.log("The alphabet is lowercase")
    }
    else{
        console.log("Character is invalid")
    }
// =>q:9
var ch=prompt("enter any character");
if((ch>="a" && ch<="z") || (ch>="A" &&  ch<="Z")){
    console.log("THE CHARACTER IS ALPHABET")
}
else if(ch>="0" && ch<="9"){
    console.log("THE CHARACTER IS DIGIT")
}
else{
    console.log("THE CHARCTER IS SPECIAL CHARACTER")
}
// =>q:10
var day=prompt("Enter day number");
switch(day){
    case "0":
        console.log("Sunday")
        break;
         case "1":
        console.log("Monday")
        break;
         case "2":
        console.log("Tuesday")
        break;
         case "3":
        console.log("Wednesday")
        break;
         case "4":
        console.log("Thursday")
        break;
         case "5":
        console.log("Friday")
        break;
         case "6":
        console.log("Saturday")
        break;
        default:
            console.log("invalid input")
}
// // =>q:11
var ch=prompt("Enter the character")
if((ch>="a" && ch<="z") ||(ch>="A" && ch<="Z")){
    console.log("The given character is an alphabet")
}
else{
     console.log("The given character isn't an alphabet")
}
// =>q:12
var month=prompt("Enter month name")
switch(month){
    case "january":
        console.log("There are 31 number of days in it.")
        break;
         case "febraury":
        console.log("There are 28 number of days in it.")
        break;
         case "march":
        console.log("There are 31 number of days in it.")
        break;
         case "april":
        console.log("There are 30 number of days in it.")
        break;
         case "may":
        console.log("There are 31 number of days in it.")
        break;
         case "june":
        console.log("There are 30 number of days in it.")
        break;
         case "july":
        console.log("There are 31 number of days in it.")
        break;
         case "august":
        console.log("There are 30 number of days in it.")
        break;
         case "september":
        console.log("There are 31 number of days in it.")
        break;
         case "october":
        console.log("There are 30 number of days in it.")
        break;
         case "november":
        console.log("There are 31 number of days in it.")
        break;
         case "december":
        console.log("There are 31 number of days in it.")
        break;
        default:
        console.log("invalid input.")
}
// =>q:13
var note=100;
var amount=prompt("enter your amount");
var no_of_notes=amount/100;
console.log(no_of_notes+" are the number of total notes in amount given.")
// =>q:14
var angle_1=prompt("Enter 1st angle")
var angle_2=prompt("Enter 2nd angle")
var angle_3=prompt("Enter 3rd angle")
var sum=angle_1+angle_2+angle_3;
if(sum<=180){
    console.log("The triangle is valid.")
}
else{
    console.log("The triangle is not valid.")
}
// =>q:15
var side_1=prompt("Enter 1st side")
var side_2=prompt("Enter 2nd side")
var side_3=prompt("Enter 3rd side")
var sum_of_sides=side_1+side_2+side_3;
if(sum_of_sides<=180){
    console.log("The triangle is valid.")
}
else{
    console.log("The triangle is not valid.")
}
// =>q:16
var side1=prompt("enter side 1")
var side2=prompt("enter side 2")
var side3=prompt("enter side 3")
if(side1==side2 && side2==side3 && side3==side1){
console.log("The triangle is equilateral")
}
else if((side1==side2 && side2==side3)||(side2==side3 && side3==side1)){
console.log("The triangle is isosceles")
}
else{
    console.log("The triangle is scalene")
}
// q:17
var beforeAmount=25000;
var afterAmount=30000;
var profit=afterAmount-beforeAmount;
console.log("the profit amount is"+profit)
var loss=beforeAmount-afterAmount;
console.log("the loss amount is"+loss)
// => q:18
var mTotal=500;
var mPhysics=prompt("enter physics marks")
var mBio=prompt("enter biology marks")
var mMaths=prompt("enter mathematics marks")
var mChem=prompt("enter chemistry marks")
var mComp=prompt("enter computer marks")
var mObt=mBio+mChem+mComp+mMaths+mPhysics;
var percent=mObt/mTotal*100;
if(percent>=90){
console.log("You have got A grade")
}
else if(percent>=80){
console.log("You have got B grade")
}
else if(percent>=70){
console.log("You have got C grade")
}
else if(percent>=60){
console.log("You have got D grade")
}
else if(percent>=40){
console.log("You have got E grade")
}
else if(percent<40){
console.log("You have got F grade.OOPS! You fail.")
}
else{
    console.log("invalid input")
}
// =>q:19
var income=20000;
if(income<=10000){
    var hra=(20/100)*income;
    var da=(80/100)*income;
    var Gross_salary=hra+da;
    console.log("GROSS SALARY IS RS:",Gross_salary)
}
else if(income<=20000){
    var hra=(25/100)*income;
    var da=(90/100)*income;
    var Gross_salary=hra+da;
    console.log("GROSS SALARY IS RS:",Gross_salary)
}
else {
    var hra=(30/100)*income;
    var da=(95/100)*income;
    var Gross_salary=hra+da;
    console.log("GROSS SALARY IS RS:",Gross_salary)
}
// q:21
var units = 275;
var bill = 0;


if (units <= 50) {
    bill = units * 0.50;
} else if (units <= 150) {
    bill = (50 * 0.50) + (units - 50) * 0.75;
} else if (units <= 250) {
    bill = (50 * 0.50) + (100 * 0.75) + (units - 150) * 1.20;
} else {
    bill = (50 * 0.50) + (100 * 0.75) + (100 * 1.20) + (units - 250) * 1.50;
}


var surcharge = bill * 0.20;
var totalbill = bill + surcharge;

console.log("Total bill is Rs:", totalbill);
