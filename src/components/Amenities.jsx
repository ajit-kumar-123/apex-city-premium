const amenities = [
  {
    title: "Gated Society with 24/7 Security",
    description:
      "A secure gated community with round-the-clock security for complete peace of mind.",
    image: "https://apexcity.in/images/img10.png",
  },
  {
    title: "Park & Temple inside Society",
    description:
      "Dedicated spaces for recreation, relaxation, and spiritual well-being.",
    image: "https://apexcity.in/images/img11.png",
  },
  {
    title: "Developed Roads, Sewer & Drainage",
    description:
      "Well-planned infrastructure with wide roads and proper drainage.",
    image: "https://apexcity.in/images/img12.png",
  },
  {
    title: "Electricity & Water Tank Facility",
    description:
      "Reliable electricity and water facilities for comfortable living.",
    image: "https://apexcity.in/images/img13.png",
  },
  {
    title: "Future Growth Investment Location",
    description:
      "Strategically located in a fast-developing area.",
    image: "https://apexcity.in/images/img14.png",
  },
  {
    title: "Green & Peaceful Environment",
    description:
      "Enjoy a peaceful environment surrounded by greenery.",
    image: "https://apexcity.in/images/img15.png",
  },
];

export default function Amenities() {
  return (
    <section
      id="amenities"
      className="w-full bg-[#f4f8f5] py-12 sm:py-16 lg:py-20 overflow-hidden"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">

        {/* SECTION HEADING */}
        <div className="mb-9 lg:mb-12">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-10 h-[2px] bg-[#c99a45]"></span>
            <span className="text-xs font-bold tracking-[3px] text-[#b38335] uppercase">
              Premium Lifestyle
            </span>
          </div>

          <h2
            data-aos="fade-up"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#123253]"
          >
            Amenities & Facilities
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="150"
            className="text-gray-600 mt-4 max-w-3xl text-sm sm:text-base leading-7"
          >
            Apex City offers thoughtfully planned amenities that combine
            modern infrastructure, safety, and a green environment for
            better living.
          </p>
        </div>

        {/* FULL WIDTH AMENITIES GRID */}
        <div className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-7">

          {amenities.map((item, index) => (
            <article
              key={index}
              data-aos="fade-up"
              data-aos-duration="900"
              data-aos-delay={(index % 3) * 100}
              className="group w-full bg-white overflow-hidden rounded-sm border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              {/* IMAGE */}
              <div className="relative w-full h-[220px] sm:h-[230px] lg:h-[260px] xl:h-[290px] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#102c49]/35 to-transparent"></div>

                <span className="absolute top-4 left-4 bg-white/95 text-[#123253] text-xs font-bold px-3 py-2">
                  0{index + 1}
                </span>
              </div>

              {/* CARD CONTENT */}
              <div className="p-5 sm:p-6 min-h-[145px]">
                <h3 className="text-lg lg:text-xl font-bold text-[#123253] leading-7 group-hover:text-[#bd8c3c] transition-colors">
                  {item.title}
                </h3>

                <p className="text-gray-600 mt-3 text-sm leading-6">
                  {item.description}
                </p>

                <div className="w-10 h-[2px] bg-[#c99a45] mt-5 group-hover:w-16 transition-all duration-300"></div>
              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
}