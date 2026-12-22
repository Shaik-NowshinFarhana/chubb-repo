using ConsoleApp19;
partial class Program
{
    public static void Main(string[] args)
    {
        ReportService1 service = new ReportService1();
        service.GenerateReport(new PdfReport());
        service.GenerateReport(new ExcelReport());

        //new addition 

        service.GenerateReport(new CsvReport());

    }
}