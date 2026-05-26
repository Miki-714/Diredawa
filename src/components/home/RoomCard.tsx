interface RoomProps {
  title: string;
  price: string;
  image: string;
}

export const RoomCard = ({ title, price, image }: RoomProps) => (
  <div className="group bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100 flex-shrink-0 w-full">
    {/* Compact Image container */}
    <div className="overflow-hidden h-40">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>

    {/* Compact Content */}
    <div className="p-3 flex justify-between items-center">
      <div className="flex flex-col gap-0.5">
        <h3 className="font-bold text-sm text-hotel-green">{title}</h3>
        <p className="text-[10px] text-gray-500">
          From <span className="font-semibold text-hotel-green">{price}</span> /
          Night
        </p>
      </div>

      <button className="bg-hotel-green text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-green-900 transition-colors">
        <span className="text-lg">→</span>
      </button>
    </div>
  </div>
);
