function displayEmployee()
{   let employeeName="John Doe";
    console.log("Name: " + employeeName);
}
displayEmployee();
console.log(employeeName);//ReferenceError: employeeName is not defined because it is scoped to the function