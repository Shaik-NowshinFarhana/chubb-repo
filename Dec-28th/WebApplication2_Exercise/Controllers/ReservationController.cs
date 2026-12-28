using Microsoft.AspNetCore.Mvc;

namespace WebApplication2_Exercise.Controllers
{
    public class ReservationController : Controller
    {
        public IActionResult Index()
        {
            return RedirectToAction("Book");
        }

        public IActionResult Book()
        {
            TempData["Message"] = "Your room reservation has been confirmed";
            ViewData["HotelName"] = "Grand Horizon Hotel";
            ViewBag.RoomType = "Deluxe Suite";

            return RedirectToAction("Confirmation");
        }

        public IActionResult Confirmation()
        {

            return View();
        }


    }
}
