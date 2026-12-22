class Employee
{
    public int Id;
    public string Name;
    public string Department;
    public decimal Salary;


    //constructor initialisation
    public Employee(int id, string name,
                    string department, decimal salary)
    {
        Id = id;
        Name = name;
        Department = department;
        Salary = salary;

        Console.WriteLine("Constructor executed");
    }
    //constructor overloading --we can have multiple constructors
    public Employee() { }


    public void DisplayDetails()
    {
        Console.WriteLine($"ID: {Id}");
        Console.WriteLine($"Name: {Name}");
        Console.WriteLine($"Department: {Department}");
        Console.WriteLine($"Salary: {Salary}");
    }
}
