class ReportService
{
    public void Generate(string reportType)
    {
        if(reportType=="PDF")
        {
            Console.WriteLine("Generating PDF report");
        }
        else if(reportType=="Excel")
        {
            Console.WriteLine("Generating Excel report");

        }
        //for adding new funtionality you change the code--brraks the OCP
        else if (reportType == "CSV")
        {
            Console.WriteLine("Generating CSV report");

        }
    }
}

