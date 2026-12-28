using Microsoft.AspNetCore.Mvc;
using WebApplication2_Exercise.Models;

namespace WebApplication2_Exercise.Controllers
{
    public class VehicleController : Controller
    {


        private static readonly List<Vehicle> Vehicles = new()
        {
            new Vehicle { Id = 101, Brand = "Yamaha", ModelName = "R15", ManufacturingYear = 2026, Price = 190000 },
            new Vehicle { Id = 102, Brand = "Royal Enfield", ModelName = "Classic 350", ManufacturingYear = 2025, Price = 210000 },
            new Vehicle { Id = 103, Brand = "TVS", ModelName = "Apache RR310", ManufacturingYear = 2026, Price = 275000 },
            new Vehicle { Id = 104, Brand = "Honda", ModelName = "CB350", ManufacturingYear = 2025, Price = 215000 },
            new Vehicle { Id = 105, Brand = "Suzuki", ModelName = "Gixxer", ManufacturingYear = 2026, Price = 140000 }
        };

        public IActionResult Index()
        {
            return View(Vehicles);
        }

        public  IActionResult ExpensiveVehicles()
        {
            var expensive = Vehicles.Where(v => v.Price > 200000).ToList();

            return View(expensive);
        }
    }
}
