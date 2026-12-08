const quickLinks = [
  ["Home", "#home"],
  ["About Us", "#about"],
  ["Amenities", "#amenities"],
  ["Approvals", "#approvals"],
  ["Contact Us", "#contact"],
];

export default function Footer() {
  return (
    <footer className="w-full bg-gradient-to-b from-[#101416] to-[#292929] text-white overflow-hidden">

      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 py-9 sm:py-10">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-8">

          {/* ABOUT US */}
          <div data-aos="fade-right" data-aos-delay="100">
            <h3 className="text-base font-bold mb-5 uppercase">
              About Us
            </h3>

            <p className="text-sm text-gray-200 mb-2">
              Zila Panchayat Approved
            </p>

            <p className="text-sm text-gray-200">
              RERA Registered
            </p>

            <h3 className="text-base font-bold mt-7 mb-5 uppercase">
              Follow Us
            </h3>

            <div className="flex items-center gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-[#4267B2] flex items-center justify-center font-bold text-xl hover:scale-110 transition"
              >
                f
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-[#e84b65] flex items-center justify-center text-xl hover:scale-110 transition"
              >
                ◎
              </a>

              <a
                href="#"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-[#e62117] flex items-center justify-center text-sm hover:scale-110 transition"
              >
                ▶
              </a>

              <a
                href="#"
                aria-label="X"
                className="w-9 h-9 rounded-full bg-black border border-gray-600 flex items-center justify-center text-lg hover:scale-110 transition"
              >
                X
              </a>
            </div>
          </div>

          {/* USEFUL LINKS */}
          <div data-aos="fade-up" data-aos-delay="200">
            <h3 className="text-base font-bold mb-5 uppercase">
              Useful Links
            </h3>

            <div className="flex flex-col gap-3">
              {quickLinks.map(([name, link]) => (
                <a
                  key={name}
                  href={link}
                  className="text-sm text-gray-200 hover:text-yellow-400 transition flex items-center gap-2"
                >
                  <span className="text-yellow-400 text-xl">›</span>
                  {name}
                </a>
              ))}
            </div>
          </div>

          {/* OUR VISITORS */}
          <div data-aos="fade-up" data-aos-delay="300">
            <h3 className="text-base font-bold mb-5 uppercase">
              Our Visitors
            </h3>

            <p className="text-sm text-gray-400">
              Welcome to Apex City
            </p>
          </div>

          {/* CONTACT US */}
          <div data-aos="fade-left" data-aos-delay="400">
            <h3 className="text-base font-bold mb-5 uppercase">
              Contact Us
            </h3>

            <div className="space-y-5">

              {/* ADDRESS */}
              <div className="flex gap-3 items-start">
                <span className="w-9 h-9 shrink-0 rounded-full bg-[#2027b5] flex items-center justify-center">
                  📍
                </span>

                <div className="min-w-0">
                  <h4 className="font-bold mb-1">
                    Address
                  </h4>

                  <p className="text-sm text-gray-200 leading-5">
                    Sultanpur Road, Lucknow
                  </p>
                </div>
              </div>

              {/* PHONE */}
              <div className="flex gap-3 items-start">
                <span className="w-9 h-9 shrink-0 rounded-full bg-[#2027b5] flex items-center justify-center">
                  ☎
                </span>

                <div className="min-w-0">
                  <h4 className="font-bold mb-1">
                    Number
                  </h4>

                  <a
                    href="tel:7800340223"
                    className="text-sm text-gray-200 hover:text-yellow-400"
                  >
                    +91 7800340223
                  </a>
                </div>
              </div>

              {/* EMAIL */}
              <div className="flex gap-3 items-start">
                <span className="w-9 h-9 shrink-0 rounded-full bg-[#2027b5] flex items-center justify-center">
                  ✉
                </span>

                <div className="min-w-0">
                  <h4 className="font-bold mb-1">
                    Email ID
                  </h4>

                  <a
                    href="mailto:apexcityoffice@gmail.com"
                    className="text-sm text-gray-200 break-all hover:text-yellow-400"
                  >
                    apexcityoffice@gmail.com
                  </a>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* COPYRIGHT BAR */}
      <div
        data-aos="fade-up"
        className="bg-black border-t border-gray-700 py-4 px-4 text-center"
      >
        <p className="text-[12px] sm:text-sm text-white">
          © {new Date().getFullYear()} Apex City. All Rights Reserved.
        </p>

        <p className="text-[11px] sm:text-xs text-gray-400 mt-2 leading-5">
          This Website is Developed by PropertyDoctor | Developer: Ajeet Mourya
        </p>
      </div>

    </footer>
  );
}