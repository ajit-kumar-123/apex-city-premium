import { useState, useEffect } from "react";

const images = [
  "https://apexcity.in/images/img1.jpeg",
  "https://apexcity.in/images/img2.jpeg",
  "https://apexcity.in/images/img10.png",
  "https://apexcity.in/images/img11.png",
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const previousImage = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  const nextImage = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  return (
    <section
      id="home"
      className="w-full max-w-none bg-[#f7f8f6] overflow-hidden"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-[45%_55%] min-h-[auto] lg:min-h-[650px] xl:min-h-[720px]">

        {/* LEFT CONTENT */}
        <div className="w-full flex items-center justify-center px-6 sm:px-10 lg:px-10 xl:px-16 2xl:px-20 py-12 sm:py-16 lg:py-14">

          <div
            className="w-full max-w-[760px]"
            data-aos="fade-right"
            data-aos-duration="1100"
          >

            {/* TOP LABEL */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-12 h-[2px] bg-[#c99a4a]"></span>
              <span className="text-[11px] sm:text-xs font-bold tracking-[2px] text-[#a77b35] uppercase">
                Premium Plotted Development
              </span>
            </div>

            {/* HEADING */}
            <h1
              className="text-[34px] sm:text-[42px] lg:text-[42px] xl:text-[52px] 2xl:text-[60px] font-bold text-[#17365d] leading-[1.15] tracking-tight"
              data-aos="fade-up"
              data-aos-delay="150"
            >
              Your Dream Plot,
              <span className="block mt-1">
                Your <span className="text-[#c99a4a]">Secure</span>
              </span>
              <span className="block">
                Tomorrow.
              </span>
            </h1>

            {/* DESCRIPTION */}
            <p
              className="text-gray-600 mt-6 text-[14px] sm:text-[15px] xl:text-base leading-7 max-w-[580px]"
              data-aos="fade-up"
              data-aos-delay="250"
            >
              Discover premium plotted development on Sultanpur Road,
              Lucknow. A thoughtfully planned destination for your
              dream home and future investment.
            </p>

            {/* TRUST LINE */}
            <div
              className="flex flex-wrap items-center gap-x-5 gap-y-3 mt-6 text-[12px] sm:text-[13px] font-semibold text-[#34465b]"
              data-aos="fade-up"
              data-aos-delay="350"
            >
              <span className="flex items-center gap-2">
                <span className="text-[#c99a4a] text-base">✓</span>
                Planned Layout
              </span>

              <span className="flex items-center gap-2">
                <span className="text-[#c99a4a] text-base">✓</span>
                Prime Location
              </span>

              <span className="flex items-center gap-2">
                <span className="text-[#c99a4a] text-base">✓</span>
                Secure Investment
              </span>
            </div>

            {/* PRICE CARD */}
            <div
              className="mt-8 inline-flex items-center gap-4 bg-white border-l-[3px] border-[#c99a4a] shadow-md px-6 py-4"
              data-aos="fade-up"
              data-aos-delay="450"
            >
              <div>
                <p className="text-[10px] uppercase tracking-[1.5px] text-gray-500 font-semibold">
                  Starting Price
                </p>

                <p className="text-[25px] sm:text-[29px] font-bold text-[#17365d] mt-1">
                  ₹2,799
                  <span className="text-[13px] text-gray-500 font-medium">
                    {" "}/ Sq.ft*
                  </span>
                </p>
              </div>
            </div>

            {/* BUTTONS */}
            <div
              className="flex flex-col sm:flex-row gap-3 mt-8"
              data-aos="fade-up"
              data-aos-delay="550"
            >
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-3 bg-[#17365d] text-white px-8 py-4 text-[13px] font-bold tracking-wide hover:bg-[#c99a4a] transition duration-300"
              >
                BOOK A SITE VISIT
                <span>→</span>
              </a>

              <a
                href="https://wa.me/917800340223"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[#17365d] text-[#17365d] px-8 py-4 text-[13px] font-bold hover:bg-[#17365d] hover:text-white transition duration-300"
              >
                WhatsApp Us
              </a>
            </div>

            <p className="text-[10px] text-gray-400 mt-4">
              *Price and availability subject to confirmation.
            </p>

          </div>
        </div>

        {/* RIGHT IMAGE SLIDER */}
        <div
          className="relative w-full h-[280px] sm:h-[420px] lg:h-auto min-h-[280px] lg:min-h-[650px] xl:min-h-[720px] overflow-hidden bg-[#17365d]"
          data-aos="fade-left"
          data-aos-duration="1100"
        >

          {images.map((image, index) => (
            <img
              key={image}
              src={image}
              alt={`Apex City Property ${index + 1}`}
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ${
                current === index
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-105"
              }`}
            />
          ))}

          {/* IMAGE OVERLAY */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#102b49]/65 via-transparent to-black/10 pointer-events-none"></div>

          {/* IMAGE LABEL */}
          <div className="absolute bottom-12 left-6 sm:left-10 xl:left-14 z-10 text-white">
            <p className="text-[10px] sm:text-xs tracking-[3px] uppercase text-[#e3bd7d] mb-2">
              Welcome to Apex City
            </p>

            <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold">
              A Place to Build Your Future
            </h2>
          </div>

          {/* PREVIOUS BUTTON */}
          <button
            type="button"
            onClick={previousImage}
            aria-label="Previous image"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/90 text-[#17365d] text-2xl flex items-center justify-center hover:bg-[#c99a4a] hover:text-white transition"
          >
            ‹
          </button>

          {/* NEXT BUTTON */}
          <button
            type="button"
            onClick={nextImage}
            aria-label="Next image"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/90 text-[#17365d] text-2xl flex items-center justify-center hover:bg-[#c99a4a] hover:text-white transition"
          >
            ›
          </button>

          {/* SLIDER DOTS */}
          <div className="absolute bottom-5 right-5 sm:right-10 z-20 flex items-center gap-2">
            {images.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrent(index)}
                aria-label={`Go to image ${index + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  current === index
                    ? "bg-[#e3bd7d] w-7"
                    : "bg-white/70 w-2"
                }`}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}