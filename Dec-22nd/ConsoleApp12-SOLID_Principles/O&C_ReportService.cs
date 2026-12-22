using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp19
{

    class ReportService1
    {
        public void GenerateReport(IReport report)
        {
            report.Generate();
        }
    }
}
