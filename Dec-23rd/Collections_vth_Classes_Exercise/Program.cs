using System;
using System.Collections;
using System.Collections.Generic;
using System.Diagnostics.Metrics;
using System.Net.NetworkInformation;
using System.Xml;
class Program
{
    public static void Main(string[] args)
    {
        Console.WriteLine("===============1.Inventory Management=============");
        List<Product> products = new List<Product> {
            new Product(101, "Laptop", 55000, 10),
            new Product(102, "Mouse", 800, 25),
            new Product(103, "Keyboard", 1500, 15),
            new Product(104, "Monitor", 12000, 3),
            new Product(105, "Webcam", 3000, 2)
        };

        //1.Add a new product, ensuring the ID is unique.
        //2.Search for a product by ID.
        //3.Update the quantity of a product.
        //4.Remove a product by ID.
        //5.Display products with quantity below 5.
        //6.Calculate the total inventory value(Price * Quantity).
        //7.Display the most expensive product.

        //1.Add a new product, ensuring the ID is unique.
        AddProduct(products, new Product(106, "Headset", 2500, 5));
        AddProduct(products, new Product(101, "Duplicate Laptop", 50000, 1)); // Duplicate check


        //2.Search for a product by ID.
        Product found = FindProductById(products, 103);
        if(found!=null)
        {
            Console.WriteLine($"Found product: {found.Name} with ID {found.Id}");
        }
        else
        {
            Console.WriteLine("Product not found.");
        }

        //3.Update the quantity of a product.
        Product toUpdateQuantity = FindProductById(products, 104);
        if(toUpdateQuantity != null)
        {
            toUpdateQuantity.Quantity = 10;
            Console.WriteLine($"Updated quantity of Monitor :{toUpdateQuantity.Quantity}");
        }
        else
        {
            Console.WriteLine("Product not found for quantity update.");
        }

        //4.Remove a product by ID.
        Console.WriteLine("product webcam removing from the inventory");
        Product toRemove=FindProductById(products, 105);
        if (toRemove != null)
        {
            products.Remove(toRemove);
            Console.WriteLine($"Removed product: {toRemove.Name} with ID {toRemove.Id}");

        }
        else
        {
            Console.WriteLine("Product not found for removal.");
        }


        //5.Display products with quantity below 5.

        Console.WriteLine("The items where the quantity is less than 5 are:");
        bool anyLowStock = false;
        foreach (Product product in products)
        {
            if(product.Quantity < 5)
            {
                Console.WriteLine($"Product Id: {product.Id}, Name: {product.Name}, Price: {product.Price}, Quantity: {product.Quantity}");
                anyLowStock = true;
            }
            
        };
        if (!anyLowStock)
        {
            Console.WriteLine("None.");
        }


        //6.Calculate the total inventory value(Price * Quantity).
        Console.WriteLine("Calculating total inventory value...");
        long totalInventoryValue = 0;
        foreach(Product product in products)
        {
            int itemValue = product.Price * product.Quantity;
            totalInventoryValue += itemValue;
        };
        Console.WriteLine($"Total Inventory Value: {totalInventoryValue}");


        //7.Display the most expensive product.
        if (products.Count>0)
        {
            Product mostExpensive= products[0];
            foreach (Product product in products)
            {
                if(product.Price >mostExpensive.Price)
                {
                    mostExpensive= product;
                }
            }
            Console.WriteLine($"Most expensive product: {mostExpensive.Name} with Price: {mostExpensive.Price}");
        }

        Console.WriteLine("===============2.Employee Management=============");
        Dictionary<string, List<Employee>> employees = new Dictionary<string, List<Employee>>()
        {

            { "IT", new List<Employee> {
                new Employee(1, "Rahul", "Software Engineer"),
                new Employee(2, "Priya", "System Administrator"),
                new Employee(3, "Arjun", "Database Administrator"),
            }},

            { "HR", new List<Employee> {
                new Employee(4, "Sneha", "HR Manager"),
                new Employee(5, "Kiran", "Recruiter")
            }},
          
            { "Operations", new List<Employee> {
                new Employee(6, "Amit", "Accountant"),
                new Employee(7, "Neha", "Financial Analyst")
            }}
        };

        newDepartment(employees, "Finance");
        AddEmployee(employees, "IT", new Employee(8, "Vikram", "Network Engineer"));
        //search for an employee by ID in a specific department
        FindEmployee(employees, "HR", 5);
        transferEmployee(employees, "HR", "Finance", 5);
        DisplayCountofEacDepartment(employees);
        HighestEmployees(employees);
        TotalNoOfEmployees(employees);

        Console.WriteLine("===============3.Technical Support Management=============");

        //1.Add new tickets to the queue.
        //2.Process tickets in FIFO order.
        //3.Change the processed ticket's status to Resolved .
        //4.Move resolved tickets into a stack.
        //5.Display all pending tickets.
        //6.Display the most recently resolved ticket without removing it.
        //7.Reopen the most recently resolved ticket by removing it from the stack, changing its status to
        //Pending and adding it back to the queue.
        //8.Display pending and resolved ticket counts.
         Queue <Ticket> q1 = new Queue<Ticket>();
        Stack<Ticket> s1 = new Stack<Ticket>();
        q1.Enqueue(new Ticket(101, "Password reset", "Pending"));
        q1.Enqueue(new Ticket(102, "Network issue", "Pending"));
        q1.Enqueue(new Ticket(103, "Software Installation", "Pending"));
        q1.Enqueue(new Ticket(104, "Printer issue", "Pending"));
        q1.Enqueue(new Ticket(105, "Email configuration", "Pending"));

        //1.Add into queue
        q1.Enqueue(new Ticket(106, "VPN access", " Pending"));

        //2,3,4 processing FIFO order,resolve,move to stack
        if (q1.Count > 0)
        {
            Ticket current = q1.Dequeue();
            current.Status = "Resolved";
            s1.Push(current);
            Console.WriteLine($"Processed & resolved: {current}");
        }
        //5--pending tickets
        Console.WriteLine("Pending tickets:");
        foreach (Ticket t in q1)
        {
            Console.WriteLine($"  {t}");
        }

        //6
        if (s1.Count > 0)
        {
            Console.WriteLine($"Most recently resolved (Peek): {s1.Peek()}");
        }

        //7
        if (s1.Count > 0)
        {
            Ticket reopened = s1.Pop();
            reopened.Status = "Pending";
            q1.Enqueue(reopened);
            Console.WriteLine($"Reopened: {reopened}");
        }

        // 8. Display counts
        Console.WriteLine($"Pending count: {q1.Count}, Resolved count: {s1.Count}");



        Console.WriteLine("===============4.Training Registration System=============");

        Dictionary<string, HashSet<string>> courses = new Dictionary<string, HashSet<string>>
        {
            ["C#"] = new HashSet<string> { "Rahul", "Priya", "Amit" },
            ["Angular"] = new HashSet<string> { "Priya", "Sneha", "Rahul" },
            ["SQL"] = new HashSet<string> { "Amit", "Kiran", "Sneha" }
        };

        // 1 & 2. Register a new participant and prevent duplicates within a course
        RegisterParticipant(courses, "C#", "Kiran");
        RegisterParticipant(courses, "C#", "Rahul");          // Duplicate
        RegisterParticipant(courses, "Python", "Rahul");        // Missing course

        // 3. Remove a participant from a course
        RemoveParticipant(courses, "Angular", "Sneha");
        RemoveParticipant(courses, "Angular", "Unknown");      // Missing participant

        // 4. Display all unique participants across the courses
        HashSet<string> allUnique = GetAllUniqueParticipants(courses);
        Console.WriteLine("All unique participants across courses:");
        foreach (string participant in allUnique)
        {
            Console.WriteLine($"  - {participant}");
        }

        // 5. Participants attending both C# and Angular
        List<string> bothCSharpAndAngular = GetIntersectionOfTwo(courses, "C#", "Angular");
        Console.WriteLine("Participants attending both C# and Angular:");
        PrintList(bothCSharpAndAngular);

        // 6. Participants attending all three courses
        List<string> allThree = GetIntersectionOfAll(courses);
        Console.WriteLine("Participants attending all three courses:");
        PrintList(allThree);

        // 7. Course-wise participant count
        Console.WriteLine("Course-wise participant count:");
        foreach (KeyValuePair<string, HashSet<string>> entry in courses)
        {
            Console.WriteLine($"  {entry.Key}: {entry.Value.Count}");
        }

        // 8. Total number of unique participants
        Console.WriteLine($"Total unique participants: {allUnique.Count}");

    }




    // Inventory Management Methods

    static Product FindProductById(List<Product> products, int id)
    {
        foreach (Product product in products)
        {
            if (product.Id == id)
            {
                return product;
            }
        }
        return null;
    }
    static void AddProduct(List<Product> products, Product newProduct)
    {
        if (FindProductById(products, newProduct.Id) != null)
        {
            Console.WriteLine($"Skipped adding '{newProduct.Name}': ID {newProduct.Id} already exists.");
            return;
        }
        products.Add(newProduct);
        Console.WriteLine($"Added new product: {newProduct.Name} with ID {newProduct.Id}");
    }

    //Department Management Methods
    public static void AddEmployee(Dictionary<string, List<Employee>> employees, string department, Employee newEmployee)
    {
        if (!employees.ContainsKey(department))
        {
            employees[department] = new List<Employee>();
        }
        // Check for duplicate employee ID in the department
        foreach (var emp in employees[department])
        {
            if (emp.Id == newEmployee.Id)
            {
                Console.WriteLine($"Skipped adding '{newEmployee.Name}': ID {newEmployee.Id} already exists in {department} department.");
                return;
            }
        }
        employees[department].Add(newEmployee);
        Console.WriteLine($"Added new employee: {newEmployee.Name} with ID {newEmployee.Id} to {department} department.");
    }

    public static void newDepartment(Dictionary<string, List<Employee>> employees, string department)
    {
        if (!employees.ContainsKey(department))
        {
            employees[department] = new List<Employee>();
            Console.WriteLine($"Created new department: {department}");
        }
        else
        {
            Console.WriteLine($"Department '{department}' already exists.");
        }
    }

    public static void TotalNoOfEmployees(Dictionary<string, List<Employee>> employees)
    {
        int totalCount = 0;
        foreach (var department in employees)
        {
            totalCount += department.Value.Count;
        }
        Console.WriteLine($"Total number of employees across all departments: {totalCount}");
    }

    public static void HighestEmployees(Dictionary<string, List<Employee>> employees)
    {
        int maxcount = 0;
        string departmentName = "";
        foreach (var department in employees)
        {
            if (department.Value.Count > maxcount)
            {
                maxcount = department.Value.Count;
                departmentName = department.Key;
            }
        }
        Console.WriteLine($"Department with highest No.of employees:{departmentName},No.of Employees:{maxcount}");
     }

    public static void DisplayCountofEacDepartment(Dictionary<string, List<Employee>> employees)
    {
        foreach(var department in employees)
        {
            Console.WriteLine($"Department:{department.Key},count:{department.Value.Count}");
        }

    }

    public static void FindEmployee(Dictionary<string, List<Employee>> employees, string department, int id)
    {
        if (employees.ContainsKey(department))
        {
            foreach (var emp in employees[department])
            {
                if (emp.Id == id)
                {
                    Console.WriteLine($"Found employee: {emp.Name} with ID {emp.Id} in {department} department.");
                    return;
                }
            }
            Console.WriteLine($"Employee with ID {id} not found in {department} department.");
        }
        else
        {
            Console.WriteLine($"Department '{department}' does not exist.");
        }
    }

    public static void transferEmployee(Dictionary<string, List<Employee>> employees, string fromDepartment, string toDepartment, int id)
    {
        if (!employees.ContainsKey(fromDepartment))
        {
            Console.WriteLine($"Department '{fromDepartment}' does not exist.");
            return;
        }
        if (!employees.ContainsKey(toDepartment))
        {
            employees[toDepartment] = new List<Employee>();
            Console.WriteLine($"Created new department: {toDepartment}");
        }
        Employee employeeToTransfer = null;
        foreach (var emp in employees[fromDepartment])
        {
            if (emp.Id == id)
            {
                employeeToTransfer = emp;
                break;
            }
        }
        if (employeeToTransfer != null)
        {
            employees[fromDepartment].Remove(employeeToTransfer);
            employees[toDepartment].Add(employeeToTransfer);
            Console.WriteLine($"Transferred employee: {employeeToTransfer.Name} with ID {employeeToTransfer.Id} from {fromDepartment} to {toDepartment}.");
        }
        else
        {
            Console.WriteLine($"Employee with ID {id} not found in {fromDepartment} department.");
        }
    }

    //4.registration sytem methods
    static void RegisterParticipant(Dictionary<string, HashSet<string>> courses, string course, string participant)
    {
        if (!courses.ContainsKey(course))
        {
            Console.WriteLine($"Course '{course}' not found. Cannot register '{participant}'.");
            return;
        }

        if (!courses[course].Add(participant))
        {
            Console.WriteLine($"'{participant}' is already registered in '{course}'. Duplicate prevented.");
            return;
        }

        Console.WriteLine($"Registered '{participant}' for '{course}'.");
    }

    static void RemoveParticipant(Dictionary<string, HashSet<string>> courses, string course, string participant)
    {
        if (!courses.ContainsKey(course))
        {
            Console.WriteLine($"Course '{course}' not found. Cannot remove '{participant}'.");
            return;
        }

        if (courses[course].Remove(participant))
        {
            Console.WriteLine($"Removed '{participant}' from '{course}'.");
        }
        else
        {
            Console.WriteLine($"'{participant}' is not registered in '{course}'.");
        }
    }

    static HashSet<string> GetAllUniqueParticipants(Dictionary<string, HashSet<string>> courses)
    {
        HashSet<string> union = new HashSet<string>();
        foreach (KeyValuePair<string, HashSet<string>> entry in courses)
        {
            foreach (string participant in entry.Value)
            {
                union.Add(participant);
            }
        }
        return union;
    }

    static List<string> GetIntersectionOfTwo(Dictionary<string, HashSet<string>> courses, string courseA, string courseB)
    {
        List<string> result = new List<string>();
        if (!courses.ContainsKey(courseA) || !courses.ContainsKey(courseB))
        {
            return result;
        }

        foreach (string participant in courses[courseA])
        {
            if (courses[courseB].Contains(participant))
            {
                result.Add(participant);
            }
        }
        return result;
    }

    static List<string> GetIntersectionOfAll(Dictionary<string, HashSet<string>> courses)
    {
        List<string> result = new List<string>();
        if (courses.Count == 0)
        {
            return result;
        }

        HashSet<string> firstSet = null;
        foreach (HashSet<string> set in courses.Values)
        {
            firstSet = set;
            break;
        }

        foreach (string participant in firstSet)
        {
            bool inAll = true;
            foreach (HashSet<string> set in courses.Values)
            {
                if (!set.Contains(participant))
                {
                    inAll = false;
                    break;
                }
            }
            if (inAll)
            {
                result.Add(participant);
            }
        }
        return result;
    }

    static void PrintList(List<string> items)
    {
        if (items.Count == 0)
        {
            Console.WriteLine("  (none)");
            return;
        }

        foreach (string item in items)
        {
            Console.WriteLine($"  - {item}");
        }
    }
}
