//1- function that takes number, determine whether it is even or odd.
function evenOrOdd(num) {
  if (num % 2 == 0) {
    console.log("Number " + num + " is Even");
  } else {
    console.log("Number " + num + " is odd");
  }
}
var x = prompt("Enter Your Number to check");
evenOrOdd(x);

//2- function that takes num1 and num2, print the larger number.
function largeNum(num1, num2) {
  if (num1 > num2) {
    console.log("Number " + num1 + " is larger than " + num2);
  } else if (num2 > num1) {
    console.log("Number " + num2 + " is larger than " + num1);
  } else {
    console.log(num1 + " " + num2 + " they are equal");
  }
}
var y = Number(prompt("Enter the first Number to check"));
var z = Number(prompt("Enter the second Number to check"));
largeNum(y, z);

//3- function that takes birth year, calculate age.
function calcAge(birthYear = 2026) {
  var result = 2026 - birthYear;
  console.log("Your Age is " + result);
}
var birth = prompt(" Enter your Birth Year ");
calcAge(birth);

// 4-function that takes number, print the odd number from 1 to the given number.
function print(Number) {
  for (var i = 1; i <= Number; i++) {
    if (i % 2 != 0) {
      console.log(i);
    }
  }
}
var N = prompt("Enter the Number");
print(N);

// 5- function that number, calculate the sumption from 1 to the given number
function calcSum(n) {
  var result = 0;
  for (var i = 1; i <= n; i++) {
    var result = i + result;
  }
  console.log(result);
}
var p = Number(prompt("Enter the Number"));
calcSum(p);
