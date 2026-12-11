if(true)
{
    let salary =65000;
    const bonus = 5000;
    console.log("Salary: " + salary);
    console.log("Bonus: " + bonus);
}
console.log(salary);//ReferenceError: salary is not defined because it is scoped to the block
console.log(bonus);//ReferenceError: bonus is not defined because it is scoped to the block