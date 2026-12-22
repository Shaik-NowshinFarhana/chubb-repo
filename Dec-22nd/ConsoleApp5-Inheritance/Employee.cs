using System;

namespace ConsoleApp5_Inheritance
{
    public class Employee
    {
        public int Id { get; set; }
        public string Name { get; set; } = "";
        public decimal Salary { get; set; }

        public Employee() { }

        public Employee(string name)
        {
            Name = name;
            Console.WriteLine("Employee constructor " + Name);
        }

        public void DisplayDetails()
        {
            Console.WriteLine($"ID: {Id}, Name: {Name}, Salary: {Salary}");
        }
    }
}