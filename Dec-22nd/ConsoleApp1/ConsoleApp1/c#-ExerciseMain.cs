using System;
using c_Exercise;

public class Program1
{
    public static void Main()
    {
        Student std1 = new Student
        {
            StudentId = 1,
            Name = "Anil",
            Marks1 = 20,
            Marks2 = 20,
            Marks3 = 20
        };
        Console.WriteLine($"Student1 details");
        std1.DisplayDetails();
        Console.WriteLine($"CalculateTotal:{std1.CalculateTotal(std1.Marks1, std1.Marks2, std1.Marks3)}");
        Console.WriteLine($"CalculateAverage:{std1.CalculateAverage(std1.Marks1, std1.Marks2, std1.Marks3)}")

        Student std2 = new Student
        {
            StudentId = 2,
            Name = "NaaPandhiii",
            Marks1 = 20,
            Marks2 = 20,
            Marks3 = 19
        };
        Console.WriteLine($"Student2 details");
        std2.DisplayDetails();
        Console.WriteLine($"CalculateTotal:{std2.CalculateTotal(std2.Marks1, std2.Marks2, std2.Marks3)}");
        Console.WriteLine($"CalculateAverage:{std2.CalculateAverage(std2.Marks1, std2.Marks2, std2.Marks3)}");

        //Rectangle--Exercise
        Console.WriteLine("\n=== Exercise 2: Rectangle ===");

        Rectangle rect1 = new Rectangle { length = 10.5f, breadth = 5.0f };
        Console.WriteLine($"Rectangle 1 -> Area: {rect1.CalculateArea(rect1.length, rect1.breadth)}, Perimeter: {rect1.CalculatePerimeter(rect1.length, rect1.breadth)}");

        Rectangle rect2 = new Rectangle { length = 7.2f, breadth = 3.4f };
        Console.WriteLine($"Rectangle 2 -> Area: {rect2.CalculateArea(rect2.length, rect2.breadth)}, Perimeter: {rect2.CalculatePerimeter(rect2.length, rect2.breadth)}");

        //VehicleManagement--Exercise
        Console.WriteLine("\n=== Exercise3: VehicleManagement ===");

        Vehicle v1 = new Vehicle
        {
            RegistrationNumber = "AP39AB1234",
            Brand = "Honda",
            Model = "Civic",
            Speed = 40
        };
        Console.WriteLine("\nVehicle 1 Details:");
        v1.DisplayDetails();
        v1.Accelerate(30);
        v1.Brake(20);


        Vehicle v2 = new Vehicle
        {
            RegistrationNumber = "TS09CD5678",
            Brand = "Yamaha",
            Model = "R15",
            Speed = 20
        };
        Console.WriteLine("\nVehicle 2 Details:");
        v2.DisplayDetails();
        v2.Accelerate(50);
        v2.Brake(100); // Will stop at 0, not go negative


        Console.WriteLine("\n=== Exercise 4: Library Management ===");

        Book book1 = new Book { BookId = 101, Title = "The Alchemist", Author = "Paulo Coelho", IsAvailable = true };
        Book book2 = new Book { BookId = 102, Title = "Clean Code", Author = "Robert C. Martin", IsAvailable = true };
        Book book3 = new Book { BookId = 103, Title = "1984", Author = "George Orwell", IsAvailable = false };

        Console.WriteLine("\nBook Details:");
        book1.DisplayDetails();
        book2.DisplayDetails();
        book3.DisplayDetails();

        book1.borrowBook();
        book3.borrowBook(); // Already unavailable
        book3.ReturnBook();

        Console.WriteLine("\nBook after borrow1,borrow2,return3 Details:");
        book1.DisplayDetails();
        book2.DisplayDetails();
        book3.DisplayDetails();


        Console.WriteLine("\n=== Exercise 5: Hotel Room Management ===");
        HotelRoom room1 = new HotelRoom { RoomNumber = 201, RoomType = "Deluxe", PricePerNight = 2500, IsOccupied = false };
        HotelRoom room2 = new HotelRoom { RoomNumber = 202, RoomType = "Suite", PricePerNight = 5000, IsOccupied = true };

        Console.WriteLine("\nRoom 1 Details:");
        room1.DisplayDetails();
        room1.CheckIn();
        Console.WriteLine($"Room {room1.RoomNumber} Bill for 3 nights: {room1.CalcualteBill(3)}");
        room1.CheckOut();
        Console.WriteLine("\nRoom 1 Details:");
        room1.DisplayDetails();

        Console.WriteLine("\nRoom 2 Details:");
        room2.DisplayDetails();
        room2.CheckIn(); // Already occupied
        Console.WriteLine($"Room {room2.RoomNumber} Bill for 2 nights: {room2.CalcualteBill(2)}");
        room2.CheckOut();
        Console.WriteLine("\nRoom 2 Details:");
        room2.DisplayDetails();

    }
}
