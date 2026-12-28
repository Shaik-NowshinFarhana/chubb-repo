using Microsoft.AspNetCore.Mvc;
using WebApplication2_Exercise.Models;

namespace WebApplication2_Exercise.Controllers
{
    public class EmployeeController : Controller
    {
        [HttpGet]
        public IActionResult Register()
        {
            return View(new Employee());
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult Register(Employee employee)
        {
            if (!ModelState.IsValid)
            {
                return View(employee);
            }

            return View("Details", employee);
        }
    }
}