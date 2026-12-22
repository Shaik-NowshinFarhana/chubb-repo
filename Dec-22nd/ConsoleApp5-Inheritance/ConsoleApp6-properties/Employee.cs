class Employee
{
    private decimal salary;

    public decimal Salary
    {
        get
        {
            return salary;
        }
        set
        {
            if (value >= 0)
            {
                salary = value;
            }
            else
            {
                Console.WriteLine("Invalid salary");//backend code //angular ui-validation salary invalid
            }
        }
    }
}