using System;

namespace c_Exercise{

	public class Student
	{
		public int StudentId { get; set; }
		public string Name { get; set; } = string.Empty;
		public int Marks1 { get; set; }
		public int Marks2 { get; set; }
		public int Marks3 { get; set; }

		public int CalculateTotal(int Marks1,int Marks2,int Marks3)
		{
			return Marks1 + Marks2 + Marks3;
		}
		public float CalculateAverage(int Marks1, int Marks2, int Marks3)
		{ 
		
			return (Marks1 + Marks2 + Marks3) / 3;
		}
		public void DisplayDetails()
		{
			Console.WriteLine($"Student Id :{StudentId}");
			Console.WriteLine($"Nmae:{Name}");
			Console.WriteLine($"Marks obtained:{Marks1}");
			Console.WriteLine($"Marks obtained:{Marks2}");
			Console.WriteLine($"Marks obtained:{Marks3}");
		}
	}

	public class Rectangle
	{
		public float length { get; set; }
		public float breadth { get; set; }

		public float CalculateArea(float length, float breadth) {
			return length * breadth;
		}
		public float CalculatePerimeter(float length, float breadth) {
			return (2*(length+breadth));
		}
	}

	public class Vehicle
	{
		public string RegistrationNumber { get; set; } = string.Empty;
		public string Brand { get; set; } = string.Empty;

		public string Model { get; set; }= string.Empty;
		public int Speed { get; set; }

		public int Accelerate(int value)
		{
			if (value > 0)
			{
				Speed = Speed + value;
			}
			return Speed;
		}

		public int Brake(int value)
		{
			if (Speed > 0)
			{
				Speed = Math.Max(0, Speed - value);
			}
		return Speed;
		}
       
		public void DisplayDetails()
		{
			Console.WriteLine($"RegistrationNumber: {RegistrationNumber}");
			Console.WriteLine($"Brand: {Brand}");
			Console.WriteLine($"Model: {Model}");
			Console.WriteLine($"Speed: {Speed}");
		}
	}

	public class Book
	{
		public int BookId {  get; set; }
		public string Title { get; set; } = string.Empty;

		public string Author { get; set; } = string.Empty;

		public bool IsAvailable { get; set; } = true;


		public void borrowBook()
		{	
			if (IsAvailable)
			{
				IsAvailable = false;
				Console.WriteLine($"You have borrowed \"{Title}\".");
			}
			else
			{
				Console.WriteLine($"\"{Title}\" is currently unavailable.");
			}
		}

		public void ReturnBook()
		{
			IsAvailable = true;
			Console.WriteLine($"You have returned \"{Title}\".");
		}

		public void DisplayDetails()
		{
			Console.WriteLine(
				$"BookId: {BookId}, " +
				$"Title: {Title}, " +
				$"Author: {Author}, " +
				$"Available: {(IsAvailable ? "Yes" : "No")}"
			);
		}
	}
	
	public class HotelRoom
	{
		public int RoomNumber {  get; set; }
		public string RoomType { get; set; } = string.Empty;
		public int PricePerNight {  get; set; }
		public bool IsOccupied {  get; set; }

		public void CheckIn()
		{
			if(!IsOccupied)
			{
				IsOccupied = true;
				Console.WriteLine($"RoomNumber:{RoomNumber} checkIn");
			}
            else
            {
                Console.WriteLine($"Room {RoomNumber} is already occupied.");
            }
        }
		
		public void CheckOut()
		{
			if(IsOccupied)
			{
				IsOccupied = false;
				Console.WriteLine($"RoomNumber:{RoomNumber} checkedout");
			}
            else
            {
                Console.WriteLine($"Room {RoomNumber} is already available.");
            }

        }

		public int CalcualteBill(int nights)
		{
			return nights * PricePerNight;
		}
		
		public void DisplayDetails()
		{
			Console.WriteLine($"RoomNumber:{RoomNumber}");
			Console.WriteLine($"RoomType:{RoomType}");
			Console.WriteLine($"PricePerNight:{PricePerNight}");
			Console.WriteLine($"IsOccupied:{IsOccupied}");
		}
	}

}