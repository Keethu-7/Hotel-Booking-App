using Microsoft.AspNetCore.Mvc;
using HotelBookingApi.Models;

namespace HotelBookingApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BookingController : ControllerBase
    {
        // Static data
        private static List<Booking> bookings = new()
        {
            new Booking
            {
                GuestName="John",
                Email="john@gmail.com",
                PhoneNumber="+1-555-0123",
                Gender="Male",
                RoomType="Deluxe",
                MealPlan="Breakfast Included",
                Country="USA",
                CheckIn="2026-07-20",
                CheckOut="2026-07-22",
                Guests=2,
                Rooms=1,
                ImageUrl="https://img.magnific.com/free-photo/small-hotel-room-interior-with-double-bed-bathroom_1262-12489.jpg?semt=ais_hybrid&w=740&q=80",
                PaymentMethod="Credit Card",
                SpecialRequests="High floor preferred",
                Status="Confirmed"
            },
            new Booking
            {
                GuestName="Alice",
                Email="alice@gmail.com",
                PhoneNumber="+44-789-0456",
                Gender="Female",
                RoomType="Suite",
                MealPlan="Full Board",
                Country="UK",
                CheckIn="2026-07-25",
                CheckOut="2026-07-27",
                Guests=3,
                Rooms=2,
                ImageUrl="https://media.cnn.com/api/v1/images/stellar/prod/140127103345-peninsula-shanghai-deluxe-mock-up.jpg?q=w_2226,h_1449,x_0,y_0,c_fill",
                PaymentMethod="Debit Card",
                SpecialRequests="Vegetarian meals needed",
                Status="Pending"
            }
        };

        // GET api/booking
        [HttpGet]
        public IActionResult GetBookings()
        {
            return Ok(bookings);
        }

        // POST api/booking
        [HttpPost]
        public IActionResult AddBooking(Booking booking)
        {
            booking.Status = "Confirmed";
            bookings.Add(booking);
            return Ok(new { message = "Booking Added" });
        }
    }
}