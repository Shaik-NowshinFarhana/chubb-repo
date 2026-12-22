// Compile-time polymorphism (method overloading) example
class Calculator
{
    // Adds two integers
    public int Add(int a, int b)
    {
        return a + b;
    }

    // Overloaded by parameter count (three integers)
    public int Add(int a, int b, int c)
    {
        return a + b + c;
    }

    // Overloaded by parameter type (two doubles)
    public double Add(double a, double b)
    {
        return a + b;
    }

    // Subtracts two integers
    public int Sub(int a, int b)
    {
        return a - b;
    }

    // Uses double return type to avoid implicit conversion loss from double - int
    public double Sub(double a, int b)
    {
        return a - b;
    }

    // Overloaded by parameter count (three integers)
    public int Sub(int a, int b, int c)
    {
        return a - b - c;
    }
}