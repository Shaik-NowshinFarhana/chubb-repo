//using Microsoft.AspNetCore.Mvc;

//namespace WebApplication1.Models
//{
//    public class Student : Controller
//    {
//      public int Id { get; set; }
//        public string Name { get; set; } = "";
//        public string Course { get; set; } = "";

//        public int Marks { get; set; }
//    }
//}


//validations

using System.ComponentModel.DataAnnotations;

namespace MvcDemo.Models
{
    public class Student
    {
        [Range(1, 9999, ErrorMessage = "Enter a valid student ID")]
        public int Id { get; set; }

        [Required(ErrorMessage = "Name is required")]
        [StringLength(50, MinimumLength = 3,
            ErrorMessage = "Name must contain 3 to 50 characters")]
        public string Name { get; set; } = "";

        [Required(ErrorMessage = "Course is required")]
        public string Course { get; set; } = "";

        [Range(0, 100, ErrorMessage = "Marks must be between 0 and 100")]
        public int Marks { get; set; }
    }
}