// 2024-01-15058 Bitancur
let base_number = 8;

// Problem 1: Grade Calculator
function calculateGrade(score) {
    if (score >= 90 && score <= 100) 
    return "A";
    else if (score >= 80) 
    return "B";
    else if (score >= 70) 
    return "C";
    else if (score >= 60) 
    return "D";
    else 
    return "F";
}

let score = base_number * 10 + 5;
console.log("Problem 1: Grade Calculator");
console.log("Score:", score, "Grade:", calculateGrade(score));
console.log("-----------------------------");
//End Problem 1

//Problem 2: Star Pattern
function showStars(rows){
   for (let row = 1; row <= rows; row++) {
    let pattern = ''; 
    for (let i = 0; i < row; i++)
      pattern += '*';
    console.log(pattern);
    }
}
console.log("Problem 2: Star Pattern");
showStars(base_number + 2);
console.log("-----------------------------");
//End Problem 2

// Problem 3: Prime Number Checker
function isPrime(n) {
  if (n < 2) return false; // 0 and 1 are not prime

  for (let factor = 2; factor <= Math.sqrt(n); factor++) {
    if (n % factor === 0) {
      return false; 
    }
  }
  return true; 
}

let checkNumber = base_number + 10;  // 8 + 10 = 18
console.log("Problem 3: Prime Number Checker");
console.log(checkNumber, "is prime?", isPrime(checkNumber));
console.log("-----------------------------");
//End Problem 3 

//Problem 4: Multiplication Table
function multiplicationTable(n){
  for(let i = 1; i <= 10; i++){
    console.log(`${n} x ${i} = ${n * i}`);
  }
}

console.log("Problem 4: Multiplication Table");
multiplicationTable(base_number);
console.log("-----------------------------");