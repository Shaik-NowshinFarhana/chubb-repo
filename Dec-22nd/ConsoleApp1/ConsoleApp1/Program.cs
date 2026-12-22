using ConsoleApp1;
public class Program
{ 
    public static void main()
    {
        Employee emp = new Employee();
        emp.ID = 87678;
        emp .Name = "Rohit";
        emp. Department = "IT";
        emp. Salary = 60000;

        emp.DisplayDetails();

        CalculatorApp calc = new CalculatorApp();
        Console.WriteLine(calc.Add(5, 6));
        Console.WriteLine(calc.Sub(4, 2));
        Console.WriteLine(calc.Mul(5, 3));
        Console.WriteLine(calc.div(5, 3));
        Console.WriteLine(calc.div(5, 0));
    }

}
