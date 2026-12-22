class Program
{
    public static void Main(string[] args)
    {
        Employee emp1 = new Employee
        {
            Id = 101,
            Name = "Anil"
        };
        Employee emp2 = new Employee
        {
            Id = 101,
            Name = "Anil"
        };

        Console.WriteLine(emp1 == emp2);//false  -- reference

    }
}