"use client";
import { Mail, Phone } from "lucide-react";

export default function Contact() {
  return (
    <section className="mt-24 mb-16">
      <main className="container mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-900 tracking-tight">
            Contact Us
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mt-3">
            We’d love to hear from you. Feel free to reach out via email or
            phone for any questions or prayer requests.
          </p>
        </div>

        {/* Contact Card */}
        <div className="max-w-lg mx-auto bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-8 space-y-6 border border-white/40 hover:shadow-xl transition-shadow duration-300">
          {/* Email */}
          <div className="flex items-center gap-4 group">
            <div className="bg-blue-100 p-3 rounded-full group-hover:bg-blue-200 transition-colors">
              <Mail className="text-blue-700" size={22} />
            </div>
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <a
                href="mailto:contact@churchofchristkrupa.org"
                className="text-lg font-medium text-blue-800 hover:underline"
              >
                contact@churchofchristkrupa.org
              </a>
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-4 group">
            <div className="bg-blue-100 p-3 rounded-full group-hover:bg-blue-200 transition-colors">
              <Phone className="text-blue-700" size={22} />
            </div>
            <div>
              <p className="text-sm text-gray-500">Phone</p>
              <a
                href="tel:+919876543210"
                className="text-lg font-medium text-blue-800 hover:underline"
              >
                +91 9876543210
              </a>
            </div>
          </div>
        </div>
      </main>
    </section>
  );
}
