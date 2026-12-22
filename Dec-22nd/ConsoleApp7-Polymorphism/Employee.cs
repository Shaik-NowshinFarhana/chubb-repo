//overriding implementation--Dynamic polymorphism
class Employee
{
    public string Name { get; set; } = "";

    public virtual void Work()
    {
        Console.WriteLine($"{Name} -- is performing general duties.");
    }
}

class Developer : Employee
{
    public override void Work()
    {
        Console.WriteLine($"{Name}--Developer  is writing and debugging code.");
    }
}

class Manager : Employee
{
    public override void Work()
    {
        base.Work(); // Optional: reuse base behavior
        Console.WriteLine($"{Name} --Manager is coordinating the team.");
    }
}
class Tester : Employee
{
    public override void Work()
    {
        
        Console.WriteLine($"{Name}-- Tester is coordinating the team.");
    }
}
