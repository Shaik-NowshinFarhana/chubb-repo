using System;

class Program
{
    public delegate int Operation(int a, int b);

    public static void Main(string[] args)
    {
        Operation add = (a, b) => a + b; // Lambda Expression

        Operation subtract = (a, b) => a - b;

        Operation multiply = (a, b) => a * b;

        Console.WriteLine("Addition: " + add(20, 10));

        Console.WriteLine("Subtraction: " + subtract(20, 10));

        Console.WriteLine("Multiplication: " + multiply(20, 10));

        Operation calculate = (a, b) =>
        {
            int result=a + b;
            Console.WriteLine("Calculating...");
            return result;
        };

        Console.WriteLine(calculate(10, 20));  
    
    }
}