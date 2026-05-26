import { Button } from "../common/Button";

export const Hero = () => {
  return (
    <header className="relative w-full h-[45vh] md:h-[70vh] flex flex-col justify-center px-6 md:px-16 text-white overflow-hidden text-left">
      {/* Background Container */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero.png"
          alt="Diredawa Ras Hotel"
          className="w-full h-full object-cover  md:object-center [object-position:23%_center]"
        />
        <div className="absolute inset-0 z-10 bg-black/40" />
      </div>

      {/* Hero Content - 50% width on mobile, full width (or auto) on desktop */}
      <div className="relative z-20 flex flex-col items-start w-1/2 md:w-1/3">
        <p className="text-hotel-gold font-medium tracking-[0.2em] mb-2 uppercase text-xs md:text-sm">
          Welcome to
        </p>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 md:mb-6 leading-tight">
          Diredawa Ras Hotel
        </h1>
        <p className="text-sm md:text-base mb-4  md:mb-4 text-gray-300">
          Experience comfort, elegance and exceptional hospitality in the heart
          of Dire Dawa.
        </p>

        <div className="flex flex-col w-full gap-3 md:flex-row md:w-auto">
          <Button variant="primary" className="py-2.5 px-8 text-xs md:text-sm">
            BOOK NOW
          </Button>
          <Button variant="outline" className="py-2.5 px-8 text-xs md:text-sm">
            WATCH VIDEO
          </Button>
        </div>
      </div>
    </header>
  );
};
