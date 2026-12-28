using Microsoft.AspNetCore.Mvc;

namespace Web_API_Exercise.Models
{
    public class Employee
    {
        public int ID { get; set; }
        public string Name { get; set; }
        public string Dept { get; set; }
        public int Salary { get; set; }
    }
}
