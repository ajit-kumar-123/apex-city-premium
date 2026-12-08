const approvalFeatures = [
  "Jila Panchayat Approved",
  "Government Approved Layout Plan",
  "Clearly Defined Plot Layout & Road Structure",
  "Transparent Land Records & Documentation",
];

export default function Approvals() {
  return (
    <section
      id="approvals"
      className="w-full bg-[#effcf5] py-8 sm:py-10 md:py-12 overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-[40%_60%] items-center">

          {/* LEFT PROJECT IMAGE */}
          <div
            className="w-full h-[230px] sm:h-[320px] md:h-[360px] overflow-hidden"
            data-aos="fade-right"
            data-aos-duration="1200"
          >
            <img
              src="https://apexcity.in/images/img16.png"
              alt="Apex City Approved Project Layout"
              loading="lazy"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* RIGHT CONTENT */}
          <div
            className="w-full px-1 sm:px-5 md:px-8 lg:px-10 py-7 sm:py-8 md:py-5"
            data-aos="fade-left"
            data-aos-duration="1200"
          >
            <h2
              className="text-[24px] sm:text-[28px] md:text-[30px] font-bold text-[#123253] leading-tight"
              data-aos="fade-up"
            >
              Legal Approvals & Project Layout
            </h2>

            <p
              className="text-gray-600 mt-3 text-[13px] sm:text-[14px] leading-6"
              data-aos="fade-up"
              data-aos-delay="150"
            >
              Apex City is a fully approved and legally verified project
              with transparent documentation and planned layout,
              ensuring a safe and secure investment.
            </p>

            {/* APPROVAL FEATURES */}
            <div className="mt-5 space-y-3">
              {approvalFeatures.map((item, index) => (
                <div
                  key={index}
                  data-aos="fade-up"
                  data-aos-delay={250 + index * 150}
                  className="flex items-start gap-3 text-[12px] sm:text-[13px] text-gray-700 leading-5"
                >
                  <span className="flex-shrink-0 text-[#00b995] font-bold text-base">
                    ✓
                  </span>

                  <span>{item}</span>
                </div>
              ))}
            </div>

            <p
              className="text-[#00b995] font-semibold text-[13px] sm:text-[14px] mt-5 leading-6"
              data-aos="fade-up"
              data-aos-delay="850"
            >
              👉 “Pehle Boundary, Phir Registry – Safe Investment”
            </p>

            {/* DOCUMENT BUTTONS */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-5">
              <a
                href="tel:7800340223"
                data-aos="zoom-in"
                data-aos-delay="950"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#00b995] text-white px-4 py-3 sm:py-2 rounded-sm text-[12px] sm:text-[13px] font-semibold hover:bg-[#009d7e] transition"
              >
                ▣ View Approved Naksha
              </a>

              <a
                href="tel:7800340223"
                data-aos="zoom-in"
                data-aos-delay="1100"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#00b995] text-white px-4 py-3 sm:py-2 rounded-sm text-[12px] sm:text-[13px] font-semibold hover:bg-[#009d7e] transition"
              >
                ▣ View Approval Documents
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}