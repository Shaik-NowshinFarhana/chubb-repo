using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp11-SOLID_Principles
{

    class ReportService
{
    public void GenerateReport(IReport report)

    {
        report.Generate();
    }
}
}
