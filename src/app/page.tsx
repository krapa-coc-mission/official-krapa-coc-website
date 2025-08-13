"use client";

import Navbar from "./components/Navbar";
import About from "./components/about";
import Services from "./components/services";
import Gallery from "./components/gallery";
import Contact from "./components/contact";
import Donate from "./components/donate";
import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-gradient-to-b from-white via-blue-50 to-gray-100 min-h-screen text-gray-900">
      {/* Navbar */}
      <Navbar />

      {/* Live Alert Marquee */}
      <div className="fixed top-20 left-0 w-full z-40">
        <div className="bg-gradient-to-r from-red-500 via-pink-500 to-yellow-500 text-white text-sm md:text-base font-medium py-2 overflow-hidden">
          <div className="whitespace-nowrap animate-marquee px-6">
            We are currently looking for donors to help us build a new church
            for God's praise. "Each one must give as he has decided in his
            heart, not reluctantly or under compulsion, for God loves a
            cheerful giver."
            <span className="font-bold"> - 2 Corinthians 9:7</span>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes marquee {
          0% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(-100%);
          }
        }
        .animate-marquee {
          display: inline-block;
          animation: marquee 18s linear infinite;
        }
      `}</style>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex flex-col justify-center items-center text-center px-4"
      >
        {/* Decorative Background */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-gradient-to-r from-yellow-200 via-yellow-400 to-orange-500 rounded-full blur-3xl opacity-30" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[700px] h-[700px] bg-gradient-to-br from-blue-400 via-blue-600 to-purple-500 rounded-full blur-3xl opacity-20" />
        </div>

        {/* Title */}
        <div className="mt-32 md:mt-40" />
        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight drop-shadow-sm">
          Welcome to{" "}
          <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            Krapa Church of Christ
          </span>
        </h1>

        {/* Hero Image - Full Center */}
        <div className="relative mt-10 w-full max-w-7xl aspect-[21/9] rounded-3xl overflow-hidden shadow-lg transform hover:scale-[1.02] transition duration-500">
          <Image
            src="/church-main-photo.png"
            alt="Church of Christ Krapa"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1600px) 100vw, 1600px"
          />
        </div>

        {/* Tagline */}
        <p className="mt-8 max-w-2xl text-lg md:text-2xl text-gray-700 font-medium">
          A place of worship, faith, and fellowship — where hearts unite in
          praise and community.
        </p>
      </section>

      {/* Content Sections - Minimal, Clean, Full Width */}
      <main className="w-full">
        <section
          id="about"
          className="pt-4 pb-10 bg-white scroll-mt-10 border-t border-gray-100"
        >
          <div className="max-w-6xl mx-auto px-6">
            <About />
          </div>
        </section>

        <section
          id="services"
          className="pt-4 pb-10 bg-gradient-to-b from-white to-blue-50 scroll-mt-20"
        >
          <div className="max-w-6xl mx-auto px-6">
            <Services />
          </div>
        </section>

        <section
          id="gallery"
          className="pt-4 pb-10 bg-white scroll-mt-20 border-t border-gray-100"
        >
          <div className="max-w-6xl mx-auto px-6">
            <Gallery />
          </div>
        </section>

        <section
          id="contact"
          className="pt-4 pb-10 bg-gradient-to-b from-white to-yellow-50 scroll-mt-20"
        >
          <div className="max-w-6xl mx-auto px-6">
            <Contact />
          </div>
        </section>

        <section
          id="donate"
          className="py-6 bg-white scroll-mt-24 border-t border-gray-100"
        >
          <div className="max-w-6xl mx-auto px-6">
            <Donate />
          </div>
        </section>
      </main>

      {/* Smooth Fade Animations */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
