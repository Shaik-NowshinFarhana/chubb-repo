class Exercise_Collections
{
    public static void Main(string[]args)
    {
        List<string> L1 = new List<string>
        {
            "Rahul","Priya","Arjun","Sneha","Kiran"
        };
        Console.WriteLine("Student Names--List");
        Console.WriteLine(L1);
        L1.AddRange(new[] { "Anil", "Nowshin" });
        Console.WriteLine(L1);
        L1.Insert(2,"Farhana");
        Console.WriteLine(L1);
        L1.Remove("Arjun");
        Console.WriteLine(L1);
        L1[1] = "Anjali";
        Console.WriteLine(L1);
        bool existOrNot=L1.Contains("Sneha");
        Console.WriteLine($"Sneha exists or not {existOrNot}");
        L1.Sort();
        foreach(string name in L1)
        {
            Console.WriteLine(name);
        }
        Console.WriteLine(L1.Count);
    }
}