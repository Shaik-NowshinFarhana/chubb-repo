using Microsoft.AspNetCore.Mvc;
using WebApplication1.Models;
//namespace WebApplication1.Controllers
//{
    public class StudentController : Controller
    {
        public IActionResult Index()
        {

        /*
         * Adding data in backend=======

        ViewData["Name"] = "Ashu";
        ViewData["Age"] = 4;
        ViewData["Course"] = "Nursery";
        ViewData["Marks"] = 85;

        */

        /*
                collection creation

        List<string> students = new List<string>()
        {
            "Rahul","Priya","Amit","Anil","Ashuu"
        };
        ViewData["Students"] = students;

        */

        /*  
         *  ViewBag--Dynamic Type ============

        ViewBag.Nmae = "Ashuu";
        ViewBag.Age = 4;
        ViewBag.Course = "Nursery";
        ViewBag.Marks = 90;

        /*  Advantage of ViewBag  */
        /*
        List<string> students = new List<string>()
        {
            "Rahul","Priya","Amit","Anil","Ashuu"
        };
        ViewBag.Students = students;
        return View();
        */

        /*

         TempData

        ViewData["Name"] = "Rahul";
        ViewBag.Course = "C#";
        TempData["Message"] = "student registered successfully";
        return RedirectToAction("Details");

        /*keep this outside  
          public IActionResult Details()
            {
                return View();
            }
            */



        /*Model ==>for models comment down the namespace above line */
        /*
        Student student = new Student
        {
            Id = 101,
            Name = "Rahul",
            Course = "C#",
            Marks = 85
        };
        */

        Student student = new Student
        {
            Id = 101,
            Name = "Rahul",
            Course = "C#",
            Marks = 85
        };


        return View(student);
        }

    /*ASP.NET controller actions and HTTP methods with GET and POST*/

    [HttpGet]
    public IActionResult Create()
    {
        return View();
    }
    [HttpPost]


    [ValidateAntiForgeryToken]
    public IActionResult Create(Student student)
    {
        return View("Details", student);
    }

            
    }

//}