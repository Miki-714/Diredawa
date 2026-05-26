import { Navbar } from "./components/layout/Navbar";
import { Hero } from "./components/home/Hero";
import { BookingBar } from "./components/home/BookingWidget";
import { Features } from "./components/home/Features";
import { RoomSlider } from "./components/home/RoomSlider"; // Changed from RoomCard to RoomSlider
import { Footer } from "./components/layout/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main>
        {/* Hero Section */}
        <Hero />

        {/* Booking Bar */}
        <div className="relative z-20">
          <BookingBar />
        </div>

        {/* Features Section */}
        <div className="mt-8 md:mt-12">
          <Features />
        </div>

        <RoomSlider />
      </main>

      <Footer />
    </div>
  );
}
