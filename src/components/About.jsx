const features = [
  "Prime location near Gosainganj Market (3 mins)",
  "Close to Purvanchal Expressway",
  "Fully developed roads, drainage & infrastructure",
  "Peaceful green environment with wide roads",
];

export default function About() {
  return (
    <section
      id="about"
      className="w-full bg-white py-14 sm:py-16 lg:py-24 overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">

        <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] items-center gap-10 lg:gap-16">

          {/* LEFT IMAGE */}
          <div
            className="relative w-full max-w-[600px] mx-auto lg:mx-0"
            data-aos="fade-right"
            data-aos-duration="1100"
          >

            <div className="relative h-[280px] sm:h-[400px] lg:h-[490px] overflow-hidden">
              <img
                src="https://apexcity.in/images/img2.jpeg"
                alt="Apex City Entrance"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#102b49]/50 to-transparent"></div>

              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-[10px] sm:text-xs tracking-[3px] uppercase text-[#e3bd7d] mb-2">
                  Discover Apex City
                </p>

                <h3 className="text-2xl sm:text-3xl font-bold">
                  A Better Place to Live
                </h3>
              </div>
            </div>

            {/* IMAGE BADGE */}
            <div className="absolute -bottom-5 right-4 sm:right-8 bg-[#c99a4a] text-white px-5 sm:px-7 py-4 shadow-xl">
              <p className="text-[10px] uppercase tracking-[2px]">
                Location
              </p>

              <p className="text-lg sm:text-xl font-bold mt-1">
                Sultanpur Road
              </p>

              <p className="text-[11px] text-white/90">
                Lucknow, Uttar Pradesh
              </p>
            </div>

          </div>

          {/* RIGHT CONTENT */}
          <div
            className="w-full pt-5 lg:pt-0"
            data-aos="fade-left"
            data-aos-duration="1100"
          >

            {/* SECTION LABEL */}
            <div className="flex items-center gap-3 mb-5">
              <span className="w-10 h-[2px] bg-[#c99a4a]"></span>

              <span className="text-[11px] font-bold tracking-[2px] uppercase text-[#a77b35]">
                About The Project
              </span>
            </div>

            {/* HEADING */}
            <h2
              className="text-[29px] sm:text-[36px] lg:text-[40px] xl:text-[46px] font-bold text-[#17365d] leading-[1.2]"
              data-aos="fade-up"
              data-aos-delay="150"
            >
              A Prime Investment
              <span className="block text-[#c99a4a] mt-1">
                Destination
              </span>

              <span className="block text-[#17365d]">
                on Sultanpur Road
              </span>
            </h2>

            {/* DESCRIPTION */}
            <p
              className="text-gray-600 text-[13px] sm:text-[14px] leading-[1.9] mt-6 text-justify"
              data-aos="fade-up"
              data-aos-delay="250"
            >
              Apex City is a premium plotted development in Lucknow,
              designed for secure investment and modern living.
              Located just 300 meters from Sultanpur Road, it offers
              excellent connectivity, legal assurance, and ready
              infrastructure — making it a perfect choice for both
              home buyers and investors.
            </p>

            {/* FEATURES */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">

              {features.map((feature, index) => (
                <div
                  key={index}
                  data-aos="fade-up"
                  data-aos-delay={300 + index * 100}
                  className="flex items-start gap-3 bg-[#f7f8f6] border border-gray-100 p-4 hover:border-[#c99a4a] hover:shadow-md transition duration-300"
                >
                  <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[#17365d] text-[#e3bd7d] flex items-center justify-center text-sm font-bold">
                    ✓
                  </span>

                  <span className="text-[12px] sm:text-[13px] text-[#34465b] font-medium leading-5">
                    {feature}
                  </span>
                </div>
              ))}

            </div>

            {/* BUTTON */}
            <a
              href="#amenities"
              data-aos="zoom-in"
              data-aos-delay="750"
              className="inline-flex items-center justify-center gap-3 mt-8 bg-[#17365d] text-white px-8 py-4 text-[12px] font-bold tracking-wide hover:bg-[#c99a4a] transition duration-300"
            >
              EXPLORE AMENITIES
              <span>→</span>
            </a>

          </div>

        </div>
      </div>
    </section>
  );
}