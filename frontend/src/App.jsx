import { BrowserRouter, Routes, Route } from "react-router-dom";
import BookingForm from "./components/BookingForm";
import ViewBookings from "./components/ViewBookings";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BookingForm />} />
        <Route path="/bookings" element={<ViewBookings />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;