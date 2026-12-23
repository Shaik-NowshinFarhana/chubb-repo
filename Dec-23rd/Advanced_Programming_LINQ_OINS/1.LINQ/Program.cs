using System.Linq;
class Program
{

    public static void Main(string[] args)
    {
        List<Product> L1 = new List<Product>
        {
            new Product(101,"Laptop","Electronics",55000,10),
            new Product(102,"Mouse","Accessories",800,20),
            new Product(103, "Keyboard", "Accessories", 1500, 15),
            new Product(104, "Monitor", "Electronics", 12000, 5),
            new Product(105, "Webcam", "Accessories", 3000, 3),
            new Product(106, "Tablet", "Electronics", 25000, 8)
        };

        Above5000(L1);
        DisplayProducts(L1);
        SortByPriceDescending(L1);
        DisplayTop3Expensive(L1);
        GroupingByCategory(L1);
        DisplayAveragePrice(L1);
        TotalInventoryValue(L1);
        QuantityLT5(L1);

    }


    // 1.Product Inventory Using LINQ--Methods

    /*   NormalMethod
    public static void Above5000(List<Product>L1)
    {
        foreach(Product p in L1)
        {
            if (p.Price>5000)
            {
                Console.WriteLine($"Product:{p.Name},Price:{p.Price}");
            }
        }
    }*/

    //using LINQ
    public static void Above5000(List<Product>L1)
    {
        var expensiveProducts = L1.Where(p => p.Price > 5000);

        foreach(var p in expensiveProducts)
        {
            Console.WriteLine($"Product:{p.Name},Price:{p.Price}");
        }
    }

    //2.using select display items
    public static void DisplayProducts(List<Product>L1)
    {
        var names = L1.Select(p => p.Name);

        foreach(var name in names)
        {
            Console.WriteLine(name);
        }
    }
    //3.sort
    public static void  SortByPriceDescending(List<Product>L1)
    {
        var sorted = L1.OrderByDescending(p => p.Price);
        foreach(var p in sorted)
        {
            Console.WriteLine($"Name:{p.Name},Price:{p.Price}");
        }
    }
    //4.
    public static void DisplayTop3Expensive(List<Product>L1)
    {
        var top3 = L1.OrderByDescending(p => p.Price).Take(3);
        foreach(var p in top3)
        {
            Console.WriteLine($"Name:{p.Name},Price:{p.Price}");

        }
    }
    //5

    public static void GroupingByCategory(List<Product>L1)
    {
        var groups = L1.GroupBy(p => p.Category);

        foreach (var group in groups)
        {
            Console.WriteLine($"Category: {group.Key}");
            foreach (var product in group)
            {
                Console.WriteLine($"Name:{product.Name},Category:{product.Category}");

            }
        }
    }
    //6

    public static void DisplayAveragePrice(List<Product> L1)
    {
        decimal avgPrice = L1.Average(p => p.Price);
        Console.WriteLine($"Average Price: ₹{avgPrice}");
    }

    //7
    public static void TotalInventoryValue(List<Product>L1)
    {
        decimal totalAmount = L1.Sum(p=>p.Price);
        Console.WriteLine($"TotalInventoryValue:{totalAmount}");
    }

    //8

    public static void QuantityLT5(List<Product>L1)
    {
        var quantityLT5 = L1.Where(p => p.Quantity < 5);
        foreach( var p in quantityLT5)
        {
            Console.WriteLine($"ProductName:{p.Name},Quantity:{p.Quantity}");
        }
    }
}