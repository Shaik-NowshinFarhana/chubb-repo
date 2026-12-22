using System;
using System.Collections.Generic;
using System.Runtime.InteropServices;
using static System.Runtime.InteropServices.JavaScript.JSType;
class Program
{
    static void PrintList(string label, List<string> list)
    {
        Console.WriteLine($"{label}: {string.Join(", ", list)}");
    }


    //Department+List
    static void PrintDepartments(string stage, Dictionary<string, List<string>> departments)
    {
        Console.WriteLine($"--- {stage} ---");
        foreach (var dept in departments)
        {
            Console.WriteLine($"{dept.Key}: {string.Join(", ", dept.Value)}");
        }
        Console.WriteLine();
    }


    public static void Main(string[] args)
    {
        List<string> L1 = new List<string>
        {
            "Rahul","Priya","Arjun","Sneha","Kiran"
        };
        //1.Add two new students.
        //2.Insert a student at index 2.
        //3.Remove "Arjun" from the list.
        //4.Replace "Priya" with "Anjali".
        //5.Check whether "Sneha" exists.
        //6.Sort the names alphabetically.
        //7.Display all students and the total count.

        Console.WriteLine("Student Names -- List");
        PrintList("Initial", L1);

        L1.AddRange(new[] { "Anil", "Nowshin" });
        PrintList("After AddRange", L1);

        L1.Insert(2, "Farhana");
        PrintList("After Insert at 2", L1);

        L1.Remove("Arjun");
        PrintList("After Remove Arjun", L1);
        int priyaIndex = L1.IndexOf("Priya");
        if (priyaIndex != -1)
        {
            L1[priyaIndex] = "Anjali";
        }
        PrintList("After replacing Priya", L1);

        bool existOrNot = L1.Contains("Sneha");
        Console.WriteLine($"Sneha exists or not: {existOrNot}");

        L1.Sort();
        Console.WriteLine("Sorted names:");
        foreach (string name in L1)
        {
            Console.WriteLine(name);
        }

        Console.WriteLine($"Count: {L1.Count}");



        Console.WriteLine("====================Dictionary=====================");
        //1.Add "Webcam" with a price of 3000.
        //2.Update the Laptop price to 52000.
        //3.Remove Mouse.
        //4.Display the price of Monitor.
        //5.Check whether "Printer" exists.
        //6.Attempt to add another Keyboard using TryAdd() .
        //7.Retrieve the price of Printer using TryGetValue() .
        //8.Display all products and prices.
        //9.Display the total number of products.
        Dictionary<string, int> dict = new Dictionary<string, int>
        {
            { "Lapotp",55000 },
            { "Mouse",800 },
            { "Keyboard",1500},
            { "Monitor",12000 },
            { "Headphones",2500}
        };

        dict.Add("Webcam", 3000);
        dict["Laptop"] = 52000;
        dict.Remove("Mouse");
        int monitorPrice=dict.GetValueOrDefault("Monitor");
        Console.WriteLine($"Monitor price: {monitorPrice}");
        bool hasPrinter=dict.ContainsKey("Printer");
        Console.WriteLine($"Printer exists: {hasPrinter}");
        bool addedKeyboard=dict.TryAdd("Keyboard", 1500);
        Console.WriteLine($"TryAdd Keyboard: {addedKeyboard}");
        if (dict.TryGetValue("Printer", out int printerPrice))
            Console.WriteLine($"Printer price: {printerPrice}");
        else
            Console.WriteLine("Printer not found.");
        Console.WriteLine("\nProducts and Prices:");
        foreach (var item in dict)
        {
            Console.WriteLine($"{item.Key}: {item.Value}");
        }
        Console.WriteLine($"Total products: {dict.Count}");


        Console.WriteLine("====================Dictionary,List=====================");

        Dictionary<string, List<string>> Dlist = new Dictionary<string, List<string>>()
        {
            {"IT",["Rahul","Priya","Arjun"]},
            {"HR",["Sneha","Kiran"]},
            { "Finance",["Amit","Neha"]}

        };
        PrintDepartments("Initial", Dlist);
        //1.Add a new employee to IT.
        //2.Remove Kiran from HR.
        //3.Create a new department named Marketing with two employees.
        //4.Display only IT employees.
        //5.Display each department and its employee count.
        //6.Display all departments along with their employees
        
        Dlist["IT"].Add("Anil");
        PrintDepartments("After adding Anil to IT", Dlist);


        Dlist["HR"].Remove("Kiran");
        PrintDepartments("After removing Kiran from HR", Dlist);

        Dlist.Add("Marketing", new List<string> { "Ashuu", "Sofii" });
        PrintDepartments("After adding Marketing", Dlist);

        Console.WriteLine("IT Employees:");
        foreach(string emp in Dlist["IT"])
        {
            Console.WriteLine(emp);
        }
        Console.WriteLine();

        Console.WriteLine("--- Employee Count by Department ---");
        Console.WriteLine("IT Employees:");
        foreach(var dept in Dlist)
        {
            Console.WriteLine($"{dept.Key}: {dept.Value.Count}");
        }
        Console.WriteLine();

        Console.WriteLine("--- Final Output ---");
        Console.WriteLine("\nAll Departments:");
        foreach (var dept in Dlist)
        {
            Console.WriteLine(dept.Key);
            foreach (string emp in dept.Value)
            {
                Console.WriteLine(emp);
            }
            Console.WriteLine();
        }

    }
    
}