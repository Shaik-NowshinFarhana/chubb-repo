using Microsoft.AspNetCore.Mvc;

namespace WebApplication2_Exercise.Controllers
{
    public class MovieController : Controller
    {
        public IActionResult Index()

        {

            ViewData["MovieName"] = "Interstellar";
            ViewData["Director"]= "Cristopher Nolan";
            ViewData["Genre"] = "Science Fiction";
            ViewData["Duration"] = "169 minutes";
            ViewData["ReleaseYear"] = 2014;

            return View();
        }

         public IActionResult Recommendations()
        {
            ViewBag.MovieList = new List<string>
            {
                "Inception","The Dark Knight","Arrival","The Martian","Blade Runner 2049"
            };
            return View();
        }
            
            
     }
}