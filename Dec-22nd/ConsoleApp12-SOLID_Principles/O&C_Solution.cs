interface IReport
{
    void Generate();
}

class PdfReport : IReport
{
    public void Generate()
    {
        Console.WriteLine("Generating PDF Report");
    }
}
class ExcelReport : IReport
{
    public void Generate()
    {
        Console.WriteLine("Generating Excel Report");
    }
}

class CsvReport : IReport
{
    public void Generate()
    {
        Console.WriteLine("Generating CSV Report");
    }
}