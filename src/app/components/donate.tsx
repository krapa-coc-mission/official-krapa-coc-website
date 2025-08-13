"use client";
import { FaDonate, FaQrcode } from "react-icons/fa";

export default function Donate() {
  return (
    <section className="pt-[5px] pb-6"> {/* Only 5px gap from navbar */}
      <main className="container mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-4">
          <h1 className="flex items-center justify-center gap-2 text-3xl md:text-4xl font-extrabold text-yellow-700 drop-shadow">
            <FaDonate className="text-yellow-600" />
            Donate
          </h1>
          <p className="text-sm md:text-base text-gray-600 max-w-xl mx-auto mt-1">
            Your generosity fuels our mission — helping us build the church,
            serve the community, and spread the gospel.
          </p>
        </div>

        {/* Donation Card */}
        <div className="max-w-md mx-auto bg-white/80 backdrop-blur-lg rounded-xl shadow-lg p-5 space-y-4 border border-yellow-200 hover:shadow-xl transition-shadow duration-300">
          {/* Bank Details */}
          <div className="text-blue-900 text-sm leading-relaxed">
            <p>
              <span className="font-semibold">Bank Name:</span> State Bank of India
            </p>
            <p>
              <span className="font-semibold">Account Name:</span> Church of Christ Krupa
            </p>
            <p>
              <span className="font-semibold">Account Number:</span> 1234567890
            </p>
            <p>
              <span className="font-semibold">IFSC Code:</span> SBIN0001234
            </p>
          </div>

          {/* QR Code Section */}
          <div className="flex flex-col items-center">
            <span className="flex items-center gap-1 text-sm font-semibold text-blue-900 mb-1">
              <FaQrcode className="text-blue-700 text-base" />
              Scan & Donate
            </span>
            <img
              src="/donate-qr.png"
              alt="Donate QR Code"
              className="w-32 h-32 rounded-lg shadow-md border border-blue-100 hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Bible Verse */}
          <p className="mt-2 text-xs italic text-yellow-700 text-center leading-relaxed">
            "Each one must give as he has decided in his heart, not reluctantly
            or under compulsion, for God loves a cheerful giver."
            <br />
            <span className="font-bold">- 2 Corinthians 9:7</span>
          </p>
        </div>
      </main>
    </section>
  );
}
