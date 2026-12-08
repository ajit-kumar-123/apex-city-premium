import { useRef } from "react";

export default function Contact() {
  const dialogRef = useRef(null);

  const handleBooking = (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    const message = `Apex City Site Visit Booking

Name: ${data.get("name")}
Mobile: ${data.get("phone")}
Date: ${data.get("date")}
Time: ${data.get("time")}`;

    window.open(
      `https://wa.me/917800340223?text=${encodeURIComponent(message)}`,
      "_blank"
    );

    dialogRef.current?.close();
    form.reset();
  };

  return (
    <>
      <section
        id="contact"
        className="w-full bg-[#effcf5] overflow-hidden"
      >
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 md:grid-cols-[40%_60%] items-center">

          {/* LEFT IMAGE */}
          <div
            className="w-full h-[230px] sm:h-[320px] md:h-[360px] overflow-hidden"
            data-aos="fade-right"
            data-aos-duration="1200"
          >
            <img
              src="https://apexcity.in/images/img16.png"
              alt="Apex City Property"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
          </div>

          {/* RIGHT CONTENT */}
          <div
            className="w-full px-5 sm:px-8 md:px-10 lg:px-12 py-8 sm:py-10 md:py-8"
            data-aos="fade-left"
            data-aos-duration="1200"
          >
            <h2
              className="text-[24px] sm:text-[28px] md:text-[30px] font-bold text-[#123253] leading-tight"
              data-aos="fade-up"
            >
              Connect With Our Property Experts
            </h2>

            <p
              className="text-gray-600 mt-3 text-[13px] sm:text-[14px] leading-6"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              Looking for your dream plot in Lucknow? Connect with our
              property experts today. We are here to help you find the
              right investment.
            </p>

            {/* CONTACT BUTTONS */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 mt-6">

              <a
                href="tel:7800340223"
                data-aos="zoom-in"
                data-aos-delay="300"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#00b995] text-white px-5 py-3 sm:py-2.5 rounded-sm text-[13px] font-semibold hover:bg-[#009d7e] transition"
              >
                <span>☎</span>
                Make A Call
              </a>

              <a
                href="https://wa.me/917800340223"
                target="_blank"
                rel="noreferrer"
                data-aos="zoom-in"
                data-aos-delay="450"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#00b995] text-white px-5 py-3 sm:py-2.5 rounded-sm text-[13px] font-semibold hover:bg-[#009d7e] transition"
              >
                <span>◉</span>
                WhatsApp
              </a>

              <button
                type="button"
                onClick={() => dialogRef.current?.showModal()}
                data-aos="zoom-in"
                data-aos-delay="600"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#123253] text-white px-5 py-3 sm:py-2.5 rounded-sm text-[13px] font-semibold hover:bg-[#0b263f] transition"
              >
                <span>▦</span>
                Get Appointment
              </button>

            </div>
          </div>
        </div>
      </section>

      {/* APPOINTMENT FORM */}
      <dialog
        ref={dialogRef}
        className="w-[92%] max-w-[430px] max-h-[90vh] overflow-y-auto rounded-lg p-0 m-auto backdrop:bg-black/60 shadow-2xl"
      >
        <div className="bg-[#123253] text-white px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between sticky top-0">
          <h3 className="text-lg sm:text-xl font-bold">
            Book Your Site Visit
          </h3>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="text-3xl leading-none"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleBooking} className="p-5 sm:p-6 space-y-4">

          <input
            name="name"
            required
            placeholder="Your Name"
            className="w-full border border-gray-300 p-3 rounded outline-none focus:border-[#00b995] text-sm"
          />

          <input
            name="phone"
            required
            type="tel"
            pattern="[0-9]{10}"
            maxLength="10"
            placeholder="Mobile Number"
            className="w-full border border-gray-300 p-3 rounded outline-none focus:border-[#00b995] text-sm"
          />

          <input
            name="date"
            required
            type="date"
            min={new Date().toISOString().split("T")[0]}
            className="w-full border border-gray-300 p-3 rounded outline-none focus:border-[#00b995] text-sm"
          />

          <input
            name="time"
            required
            type="time"
            className="w-full border border-gray-300 p-3 rounded outline-none focus:border-[#00b995] text-sm"
          />

          <button
            type="submit"
            className="w-full bg-[#00b995] text-white p-3 rounded font-semibold hover:bg-[#009d7e] transition"
          >
            Submit Booking
          </button>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="w-full border border-gray-300 p-3 rounded text-gray-600 hover:bg-gray-100 transition"
          >
            Cancel
          </button>

        </form>
      </dialog>
    </>
  );
}