import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { RoomCard } from "./RoomCard";

const rooms = [
  { title: "Deluxe Room", price: "3,200 ETB", image: "/hero.png" },
  { title: "Executive Suite", price: "5,500 ETB", image: "/hero.png" },
  { title: "Standard Room", price: "2,800 ETB", image: "/hero.png" },
];

export const RoomSlider = () => {
  return (
    <section className="py-10 relative">
      <div className="flex flex-col items-center text-center px-6 mb-8">
        <h2 className="text-hotel-gold text-xs font-bold uppercase tracking-widest mb-2">
          Our Rooms
        </h2>
        <h2 className="text-2xl font-bold text-hotel-green">
          Find Your Perfect Stay
        </h2>
      </div>

      {/* Added max-w and mx-auto to center the entire slider block on desktop */}
      <div className="max-w-6xl mx-auto">
        <Swiper
          modules={[Pagination]}
          pagination={{ clickable: true }}
          spaceBetween={15}
          slidesPerView={1.2}
          centeredSlides={true}
          className="px-6 pb-12"
          breakpoints={{
            640: {
              slidesPerView: 2.5,
              centeredSlides: false,
            },
            1024: {
              slidesPerView: 3, // Changed to 3 for better centering
              centeredSlides: false,
            },
          }}
        >
          {rooms.map((room, index) => (
            <SwiperSlide key={index}>
              <RoomCard {...room} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style>{`
        .swiper-pagination-bullet {
          background: #C5A059 !important;
          opacity: 0.5;
        }
        .swiper-pagination-bullet-active {
          background: #C5A059 !important;
          opacity: 1;
          width: 20px;
          border-radius: 5px;
        }
      `}</style>
    </section>
  );
};
