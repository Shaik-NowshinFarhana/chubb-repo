var salary=50000;
if(true)
{
    var salary=80000;
    console.log("Inside block:",salary);
}
console.log("Outside block:",salary);

//using var, the variable is function-scoped or globally-scoped, not block-scoped
//using let, the variable is block-scoped


let salary = 50000;

if (true) {
  let salary = 80000;
  console.log("Inside block:", salary);
}

console.log("Outside block:", salary);