class Program
{
    public static void Main(string[] args)
    {
        Employee emp1 = new Employee(101, "Rahul", "IT", 50000);

        emp1.DisplayDetails();

        Employee emp2 = new Employee(
            102, "Priya", "HR", 45000
        );



        emp2.DisplayDetails();
    }
}
