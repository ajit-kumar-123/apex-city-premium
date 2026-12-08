import { useEffect, useState } from "react";

export default function SiteVisitPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("apexPopupShown")) return;

    const timer = setTimeout(() => {
      setIsOpen(true);
      sessionStorage.setItem("apexPopupShown", "true");
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = new FormData(e.currentTarget);

    const name = form.get("name");
    const email = form.get("email") || "Not provided";
    const phone = form.get("phone");

    const message = `Hello Apex City!\nName: ${name}\nEmail: ${email}\nPhone: ${phone}`;

    window.open(
      `https://wa.me/917800340223?text=${encodeURIComponent(message)}`,
      "_blank"
    );

    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-black/65 flex items-center justify-center p-4">

      <div className="relative w-full max-w-[520px] bg-white rounded-xl overflow-hidden shadow-2xl">

        {/* CLOSE BUTTON */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-3 right-3 z-20 w-7 h-7 text-gray-600 text-2xl flex items-center justify-center hover:text-black"
          aria-label="Close popup"
        >
          ×
        </button>

        {/* POPUP CONTENT */}
        <div className="grid grid-cols-[38%_62%]">

          {/* LEFT SECTION */}
          <div className="bg-[#f2f2f2] px-4 sm:px-5 py-7">

            <h3 className="text-[#00b995] font-bold text-[19px] mb-7">
              We Promise
            </h3>

            <div className="space-y-6 text-[14px] text-gray-700">

              <p className="flex items-center gap-2">
                <span className="text-pink-500 text-lg">☎</span>
                <span>Instant Call Back</span>
              </p>

              <p className="flex items-center gap-2">
                <span className="text-lg">🚘</span>
                <span>Free Site Visit</span>
              </p>

              <p className="flex items-center gap-2">
                <span className="text-lg">💰</span>
                <span>Unmatched Price</span>
              </p>

            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="px-4 sm:px-6 pt-7 pb-6">

            <h2 className="text-[18px] leading-[23px] font-bold text-[#142b43] mb-4 pr-6">
              Register Here & Avail Best Offers!!
            </h2>

            <form onSubmit={handleSubmit}>

              <input
                type="text"
                name="name"
                required
                placeholder="Name"
                className="w-full h-10 border-b border-gray-300 text-[14px] text-gray-800 outline-none focus:border-[#00b995]"
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address (Optional)"
                className="w-full h-12 border-b border-gray-300 text-[14px] text-gray-800 outline-none focus:border-[#00b995]"
              />

              <div className="flex items-center gap-2 h-12 border-b border-gray-300">

                <span className="text-[13px] text-gray-700 whitespace-nowrap">
                  India (+91)
                </span>

                <input
                  type="tel"
                  name="phone"
                  required
                  pattern="[0-9]{10}"
                  maxLength="10"
                  placeholder="Phone Number"
                  className="w-full h-full min-w-0 text-[14px] text-gray-800 outline-none"
                />

              </div>

              <button
                type="submit"
                className="w-full mt-4 h-11 bg-[#00b995] text-white text-[14px] font-bold rounded-md hover:bg-[#009d7e] transition"
              >
                Get Instant Call Back
              </button>

            </form>
          </div>

        </div>

        {/* BOTTOM CONTACT BAR */}
        <a
          href="tel:7800340223"
          className="h-10 bg-[#00b995] flex items-center justify-center text-white text-[14px] font-semibold"
        >
          ☎ &nbsp; +91 7800340223
        </a>

      </div>
    </div>
  );
}