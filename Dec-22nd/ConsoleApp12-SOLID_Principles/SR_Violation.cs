class Employee//breaking Single responsibility
{
    public void CalculateSalary
    {

        Console.WriteLine("Calculating Salary");
    }
    public void SaveToDatabase()
    {
    Console.WriteLine("Saving employee to DB");
    }
    public void SendEmail()
    {
    Console.WriteLine("Sending Email");
    }
}

//SR_Violation_SOLUTION
class SalaryService
{
    public void CalculateSalary()
    {
        Console.WriteLine("Calculating Salary");
    }
}

class EmployeeRepository
{
    public void Save()
    {
        Console.WriteLine("Saving employee to database");
    }
    //update,delete data
    //excecute a sp
    //execute a funtion
}

class EmailService
{
    public void SendEmail()
    {
        Console.WriteLine("Sending Email");
    }
    //draft email
    //get email approval
}

