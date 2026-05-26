export const BookingBar = () => {
  return (
    <div className="relative z-10 max-w-5xl mx-4 md:mx-auto -mt-5 md:-mt-10 bg-white shadow-xl rounded-xl p-5 md:p-6 border border-gray-100">
      <div className="flex flex-col md:grid md:grid-cols-4 gap-4 md:gap-6 md:items-center">
        {/* Check-in: Fixed border classes here */}
        <div className="flex items-center justify-between border-b border-gray-500 md:border-b-0 md:border-r border-gray-100 pb-4 md:pb-0">
          <div className="flex items-center gap-3">
            <div className="text-gray-400">📅</div>
            <div className="flex flex-col">
              <label className="text-[10px] font-bold text-gray-400 uppercase">
                Check-in
              </label>
              <input
                type="date"
                className="text-sm font-semibold text-gray-800 outline-none w-full"
              />
            </div>
          </div>
          <span className="md:hidden text-gray-400 text-xs">▼</span>
        </div>

        {/* Check-out */}
        <div className="flex items-center justify-between border-b  border-gray-500 md:border-b-0 md:border-r border-gray-100 pb-4 md:pb-0">
          <div className="flex items-center gap-3">
            <div className="text-gray-400">📅</div>
            <div className="flex flex-col">
              <label className="text-[10px] font-bold text-gray-400 uppercase">
                Check-out
              </label>
              <input
                type="date"
                className="text-sm font-semibold text-gray-800 outline-none w-full"
              />
            </div>
          </div>
          <span className="md:hidden text-gray-400 text-xs">▼</span>
        </div>

        {/* Guests */}
        <div className="flex items-center justify-between border-b md:border-b-0 md:border-r border-gray-500 pb-4 md:pb-0">
          <div className="flex items-center gap-3">
            <div className="text-gray-400">👤</div>
            <div className="flex flex-col">
              <label className="text-[10px] font-bold text-gray-400 uppercase">
                Guests
              </label>
              <div className="text-sm font-semibold text-gray-800">
                2 Adults, 0 Children
              </div>
            </div>
          </div>
          <span className="md:hidden text-gray-400 text-xs">▼</span>
        </div>

        {/* Button */}
        <button className="w-full bg-hotel-green text-white font-bold py-4 md:py-3.5 rounded-lg hover:bg-emerald-950 transition-colors text-xs tracking-wider uppercase shadow-md">
          CHECK AVAILABILITY
        </button>
      </div>
    </div>
  );
};
