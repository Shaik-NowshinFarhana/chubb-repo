class Program
{
    public static void Main(string[] args)
    {
        Employee emp1 = new Employee();

        emp1.Salary = 50000;
        Console.WriteLine(emp1.Salary);

        emp1.Salary = -20000;
        Console.WriteLine(emp1.Salary);
    }
}