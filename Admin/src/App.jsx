import { BrowserRouter,Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import ManageRooms from "./ManageRooms";
import AllBookings from "./AllBookings";

export default function App() {
  return (
    <>
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<ManageRooms />} />
        <Route path="/bookings" element={<AllBookings />} />
      </Routes>
      </BrowserRouter>
    </>
  );
}
