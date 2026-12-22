class Program
{
    public static void Main(string[] args)
    {
        Report report1 = new PdfReport();
        report1.Title = "Employee Report";

        report1.DisplayTitle();
        report1.Generate();

        Report report2 = new ExcelReport();
        report2.Title = "Attendance Report";

        report2.DisplayTitle();
        report2.Generate();

        Report report3= new ExcelReport();
        report3.Title = "Inventory Report";

        report3.DisplayTitle();
        report3.Generate();
    }
}