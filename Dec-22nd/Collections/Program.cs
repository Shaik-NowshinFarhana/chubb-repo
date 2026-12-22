
using System.Collections;

class Program
{
    public static void Main(string[]args)
    {
        ArrayList items = new ArrayList();
        items.Add(100);
        items.Add(200);
        items.Add("Rahul");

        //unboxing
        int first = (int)items[0];
        int second = (int)items[1];

        //reference type casting
        string name = (string)items[2];

        Console.WriteLine(first + second);
        Console.WriteLine(name);



        List<int> numbers = new List<int>() { 10, 20, 30, 40, 50 };

        //add
        numbers.Add(60);
        numbers.AddRange(new int[] { 70, 80 });
        numbers.Insert(2, 25);
        Console.WriteLine(numbers[0]);

        numbers[0] = 100;
        numbers.Remove(30);
        numbers.RemoveAt(1);
        Console.WriteLine(numbers.Contains[40]);
        Console.WriteLine(numbers.IndexOf(100));
        Console.WriteLine(numbers.Count);
        Console.WriteLine(numbers.Capacity);
        numbers.Sort();
        numbers.Reverse();
        foreach(int number in numbers)//forward only iteratoin
        {
            Console.WriteLine(numbers);

        }

        for (int i = 0; i < numbers.Count; i++)//more  control and flexibility--both fwd and bckwd iteration possible
        {

            Console.WriteLine(numbers[i]);
        }

        Dictionary<int, string> employees = new Dictionary<int, string>();

        // 1. Add elements
        employees.Add(101, "Rahul");
        employees.Add(102, "Priya");
        employees.Add(103, "Arjun");
        employees.Add(104, "Sneha");

        // 2. Access by key
        Console.WriteLine(employees[102]);

        // 3. Update a value
        employees[102] = "Anjali";

        // 4. Remove an element
        employees.Remove(103);

        // 5. Check if a key exists
        Console.WriteLine(employees.ContainsKey(101));

        // 6. Check if a value exists
        Console.WriteLine(employees.ContainsValue("Rahul"));

        // 7. Add without throwing a duplicate key exception
        bool added = employees.TryAdd(101, "Kiran");
        Console.WriteLine("Added: " + added);

        // 8. Safely retrieve a value
        if (employees.TryGetValue(999, out string? name))
        {
            Console.WriteLine(name);
        }
        else
        {
            Console.WriteLine("Employee not found");
        }

        // 9. Display all keys
        foreach (int key in employees.Keys)
        {
            Console.WriteLine(key);
        }

        // 10. Display all values
        foreach (string value in employees.Values)
        {
            Console.WriteLine(value);
        }

        // 11. Display all key-value pairs
        foreach (var emp in employees)
        {
            Console.WriteLine($"{emp.Key} - {emp.Value}");
        }

        // 12. Count elements
        Console.WriteLine(employees.Count);

        // 13. Clear all elements
        employees.Clear();

        Console.WriteLine(employees.Count);

    }
}
