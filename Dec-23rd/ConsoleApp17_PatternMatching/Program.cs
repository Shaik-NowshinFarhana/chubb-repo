using System;
class Program
{
    public static void Main(string[] args)
    {
        object[] values = { 100, "Anil", 25.5, true };
        foreach(object value in values)
        {
            switch (value)
            {
                case int number:
                    Console.WriteLine($"Integer:{number}");
                    break;
                case string name:
                    Console.WriteLine($"Name:{name}");
                    break;
                case double amount:
                    Console.WriteLine($"Double:{amount}");
                    break;
                case bool status:
                    Console.WriteLine($"Boolean:{status}");
                    break;
                default:
                    Console.WriteLine("Unknown type");
                    break;

            }
        }
    }
}