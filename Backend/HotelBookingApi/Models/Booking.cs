namespace HotelBookingApi.Models
{
    public class Booking
    {
        public string GuestName { get; set; }
        public string Email { get; set; }
        public string PhoneNumber { get; set; }
        public string Gender { get; set; }
        public string RoomType { get; set; }
        public string MealPlan { get; set; }
        public string Country { get; set; }
        public string CheckIn { get; set; }
        public string CheckOut { get; set; }
        public int Guests { get; set; }
        public int Rooms { get; set; }
        public string ImageUrl { get; set; }
        public string PaymentMethod { get; set; }
        public string SpecialRequests { get; set; }
        public string Status { get; set; }
    }
}