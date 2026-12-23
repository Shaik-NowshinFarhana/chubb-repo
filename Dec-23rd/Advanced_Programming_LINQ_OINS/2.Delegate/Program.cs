using System;
using System.Security.Cryptography;
public delegate decimal DeliveryCharge(double distanceKm);

class Program
{
    public static decimal StandardDelivery(double distanceKm) { return (decimal)distanceKm * 10; }
    public static decimal ExpressDelivery(double distanceKm) { return (decimal)distanceKm * 20; }

    public static decimal PremiumDelivery(double distanceKm) { return (decimal)distanceKm * 30; }

    public static decimal CalculateDelivery(double distanceKm,DeliveryCharge chargeStrategy)
    {
        if(distanceKm<0)
        {
            throw new ArgumentOutOfRangeException(nameof(distanceKm), "Distance cannot be negative");
        }

        return chargeStrategy(distanceKm);
    }
    public static void Main()

    {
        double distance = 25;
        Console.WriteLine($"Standard:₹{CalculateDelivery(distance, StandardDelivery)}");
        Console.WriteLine($"Express:₹{CalculateDelivery(distance, ExpressDelivery)}");
        Console.WriteLine($"Premium:₹{CalculateDelivery(distance, PremiumDelivery)}");

        //3&4 using Lambda expressoins
        DeliveryCharge StandardLambda = Km => (decimal)Km * 10m;
        DeliveryCharge expressLambda = Km => (decimal)Km * 20m;
        DeliveryCharge premiumLambda = Km => (decimal)Km * 30m;

        Console.WriteLine($"Standard (Lambda): ₹{CalculateDelivery(distance, StandardLambda)}");
        Console.WriteLine($"Express  (Lambda): ₹{CalculateDelivery(distance, expressLambda)}");
        Console.WriteLine($"Premium  (Lambda): ₹{CalculateDelivery(distance, km => (decimal)km * 30m)}");


    }
}