export const Footer = () => {
  return (
    <footer className="bg-hotel-green text-white pt-16 pb-8 px-6 border-t border-white/10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        {/* Brand Section */}
        <div className="flex flex-col gap-4">
          <h3 className="font-bold text-xl tracking-wider">
            DIREDAWA RAS HOTEL
          </h3>
          <p className="text-sm text-gray-300 leading-relaxed">
            Experience the perfect blend of comfort and hospitality in the heart
            of Dire Dawa. Your gateway to an unforgettable stay.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-4">
          <h4 className="font-semibold text-hotel-gold">QUICK LINKS</h4>
          <ul className="text-sm text-gray-300 space-y-2">
            <li>
              <a
                href="#about-us"
                className="hover:text-hotel-gold transition-colors"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="#rooms"
                className="hover:text-hotel-gold transition-colors"
              >
                Rooms & Suites
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="hover:text-hotel-gold transition-colors"
              >
                Contact Support
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-4">
          <h4 className="font-semibold text-hotel-gold">CONTACT US</h4>
          <p className="text-sm text-gray-300">
            Dire Dawa, Ethiopia
            <br />
            Phone: +251 251 111 223
            <br />
            Email: info@diredawaras.com
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-6xl mx-auto pt-8 border-t border-white/10 text-center md:text-left text-xs text-gray-400">
        <p>
          &copy; {new Date().getFullYear()} Diredawa Ras Hotel. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
};
