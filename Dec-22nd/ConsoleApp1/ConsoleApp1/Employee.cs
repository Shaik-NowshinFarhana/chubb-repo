using System;
using System.Collections.Generic;
using System.Text;
namespace ConsoleApp1 {
    internal class Employee
    {
        public int ID { get; set; }
//public int ID { get; }  Read only property
        public string Name { get; set; }
        public string Department { get; set; }
        public int Salary { get; set; }

        public void DisplayDetails()
        {
            Console.WriteLine($"ID:{ID}");
            Console.WriteLine($"Name:{Name}");
            Console.WriteLine($"Department:{Department}");
            Console.WriteLine($"Salary:{Salary}");
        }

    }


    //calculator class---Add,Sub,Mul,Div,----call the methods from Main

    public class CalculatorApp
    {
        public int Add(int a,int b)
        {
            return a + b;
        }

        public int Sub(int a, int b)
        {
            return a - b;
        }
        public int Mul(int a, int b)
        {
            return a * b;
        }
        public int div(int a, int b)
        {
            if (b==0)
            {
                    return 0;
            }
            return a / b;
        }
    }
}