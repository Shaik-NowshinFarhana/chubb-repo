public class TemperatureSensor
{
    public double Temperature { get; private set; }
    public event EventHandler<TemperatureExceededEventArgs>? TemperatureExceeded;

    public void UpdateTemperature(double newTemperature)
    {
        Temperature = newTemperature;
        if(Temperature>40)
        {
            TemperatureExceeded?.Invoke(this, new TemperatureExceededEventArgs(Temperature));
        }
    }
}
public class TemperatureExceededEventArgs : EventArgs
{
    public double Temperature { get; }

    public TemperatureExceededEventArgs(double temperature)
    {
        Temperature = temperature;
    }
}


class Program
{
    public static void SendAlert(object? sender, TemperatureExceededEventArgs e)
    {
        Console.WriteLine($"ALERT: Temperature reached {e.Temperature}°C (exceeds 40°C)!");
    }

    public static void LogTemperature(object? sender, TemperatureExceededEventArgs e)
    {
        Console.WriteLine($"LOG: {DateTime.Now:HH:mm:ss} - High temperature recorded: {e.Temperature}°C");
    }

    public static void Main() { 

        var sensor = new TemperatureSensor();

        //  1–3: Create and subscribe both handlers
        sensor.TemperatureExceeded += SendAlert;
        sensor.TemperatureExceeded += LogTemperature;

        // 4: Test temperatures 30, 38, 42, and 45
        foreach (double temp in new[] { 30, 38, 42, 45 })
        {
            Console.WriteLine($"Setting temperature to {temp}°C...");
            sensor.UpdateTemperature(temp);
        }

        // 5: Unsubscribe SendAlert()
        sensor.TemperatureExceeded -= SendAlert;

        //  6: Update to 50 and observe the difference
        Console.WriteLine("Setting temperature to 50°C...");
        sensor.UpdateTemperature(50);
    }
}