using Microsoft.AspNetCore.Mvc;

namespace WebApplication1.Models
{
    public class Student : Controller
    {
      public int Id { get; set; }
        public string Name { get; set; } = "";
        public string Course { get; set; } = "";

        public int Marks { get; set; }
    }
}
