using System;
class Program
{
    public static void Main(string[] args)
    {
        Calculator calc = new Calculator();

        Console.WriteLine(calc.Add(10, 20));       // 30
        Console.WriteLine(calc.Add(10, 20, 30));   // 60
        Console.WriteLine(calc.Add(10.5, 20.5));   // 31.0
        Console.WriteLine(calc.Sub(20, 10));
        Console.WriteLine(calc.Sub(20, 30, 40));

      
        //Runtime-Dynamic polymorphism
        Employee e1 = new Developer { Name = "Rahul" };
        Employee e2 = new Manager { Name = "Priya" };

        e1.Work(); // Rahul is writing and debugging code.
        e2.Work(); // Priya is performing general duties. -> Priya is coordinating the team.
    }
}
