// Question one
/*var userName = window.prompt("Whats your name ?");
var age = window.prompt("How old are you ? ");
console.log(
  "Hallo " +
    userName +
    "! " +
    "You are " +
    age +
    " years old and you were born around " +
    (2026 - age),
);*/

// Question tow

/* var egp = window.prompt("enter number of money ");
console.log(
  egp +
    " EGP = $" +
    egp / 47.22 +
    " USD,  €" +
    egp / 54.35 +
    " EUR, £" +
    egp / 61.95 +
    " GBP",
);*/

// Question three

/*var num = window.prompt(" enter your number");

if (num % 2 === 0) {
  console.log(num + " is an even number ");
} else {
  console.log(num + " is an odd number ");
}*/

// Question four

/*var hour = window.prompt("enter your hour ");

if (hour >= 0 && hour <= 11) {
  console.log("Good morning!");
} else if (hour >= 12 && hour <= 17) {
  console.log("Good afternoon!");
} else {
  console.log("Good evening!");
}*/

// Question five

/*

var score1 = window.prompt("enter score one ");
var score2 = window.prompt("enter score tow ");
var score3 = window.prompt("enter score three ");
var total = +score1 + +score2 + +score3;
console.log("Average: " + (total / 300) * 100);

if (score1 + score2 + score3 >= 150) {
  console.log(" Statue : pass");
} else {
  console.log(" statue : fail");
}*/

// Question six
/*
var num1 = window.prompt(" enter number one!");
var num2 = window.prompt(" enter number tow !");
var ope = window.prompt("enter operator + , - , / , * ");

if (ope === "+") {
  console.log(+num1 + +num2);
} else if (ope === "-") {
  console.log(num1 - num2);
} else if (ope === "*") {
  console.log(num1 * num2);
} else if (ope === "/") {
  console.log(num1 / num2);
} else {
  console.log("the operator is wronge ");
}
*/

//Question seven

/*var num = Number(window.prompt("enter your number"));

for (i = 0; i <= 10; i++) {
  console.log(num * i);
}*/

// Question eight

/*for (i = 2; i <= 10; i += 2) {
  console.log(i);
}*/

// Question nine

/*var factorial = 1;

for (var i = 5; i >= 1; i--) {
    factorial *= i;
}

console.log(factorial);
*/

// Quesion ten

/*var n = 1 

while (n*n <= 50 )
{
  n++
}
console.log (n )
*/

// Question eleven

/*var a =Number( window.prompt( "enter number one "))
var b =Number( window.prompt("enter number tow "))

a = a + b;
b = a - b;
a = a - b;

console.log("a = " + a);
console.log("b = " + b);*/

// Question twelve

/*var age = window.prompt(" Enter your age ");
var hasTisket = window.prompt("Enter your has tisket ");

if (age >= 18 || hasTisket === "yes") {
  console.log("Access granted: true");
} else {
  console.log("Access granted: false");
}*/

// Question 13
/*var a = Number(window.prompt("enter number one "));
var b = Number(window.prompt("enter number tow "));
var c = Number(window.prompt("enter number three "));

if (a > b) {
  if (a > c) {
    console.log("Largest number: " + a);
  } else {
    console.log("Largest number: " + c);
  }
} else {
  if (b > c) {
    console.log("Largest number: " + b);
  } else {
    console.log("Largest number: " + c);
  }
}*/

// Question 14

/*var hoursWorked = Number(window.prompt("Enter hours worked"));
var hourlyRate = Number(window.prompt("Enter hourly rate"));

var salary;

if (hoursWorked > 40) {
  var overtime = hoursWorked - 40;
  salary = 40 * hourlyRate + overtime * hourlyRate * 1.5;
} else {
  salary = hoursWorked * hourlyRate;
}

console.log("Your salary is: " + salary);*/

// Question 15

/*var weight = Number(window.prompt("Enter your weight (kg)"));
var height = Number(window.prompt("Enter your height (m)"));

var bmi = weight / (height * height);

if (bmi < 18.5) {
  console.log("Underweight");
} else if (bmi < 25) {
  console.log("Normal");
} else if (bmi < 30) {
  console.log("Overweight");
} else {
  console.log("Obese");
}

console.log("Your BMI is: " + bmi);*/

// Quesion 16

/*var amount = Number(window.prompt(" Enter amount of money !"));
var tax = amount * 0.1;
var discount;
var final;
if (amount > 100) {
  discount = 0.05 * amount;
} else {
  discount = 0;
}
final = amount + tax - discount;
console.log(
  "Subtotal: $" +
    amount +
    ", Tax: $" +
    tax +
    ", Discount: $" +
    discount +
    ", Final: $" +
    final,
);

*/

// Question 17

/*var balance = 1000;

var operation = Number(
  window.prompt("Choose operation:\n1: Balance\n2: Withdraw\n3: Deposit"),
);

var amount = Number(window.prompt("Enter amount"));

if (operation === 1) {
  console.log("Your balance is: $" + balance);
} else if (operation === 2) {
  if (amount > 0 && amount <= balance) {
    balance = balance - amount;
    console.log("Withdrawal successful!");
    console.log("New balance: $" + balance);
  } else {
    console.log("Invalid amount or insufficient balance");
  }
} else if (operation === 3) {
  if (amount > 0) {
    balance = balance + amount;
    console.log("Deposit successful!");
    console.log("New balance: $" + balance);
  } else {
    console.log("Invalid amount");
  }
} else {
  console.log("Invalid operation");
}
*/

// Question 18

/*for (i = 1; i <= 100; i++) {
  if (i % 3 === 0) {
    console.log("fizz");
  } else if (i % 5 === 0) {
    console.log("buzz");
  } else {
    console.log(i);
  }
}
  */


// Questtion 19 

// مش فاهمه نهائي 

var rows = 5;

for (var i = 1; i <= rows; i++) {

    var stars = "";

    for (var j = 1; j <= i; j++) {
        stars += "*";
    }

    console.log(stars);
}

