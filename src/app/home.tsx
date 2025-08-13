"use client";
import Image from "next/image";

export default function Home() {
  return (
    <main className="container mx-auto px-4 pt-44 pb-32 text-center max-w-6xl">
      {/* Hero Section */}
      <section id="home" className="mt-24 mb-16 flex flex-col items-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 drop-shadow-lg">
          Welcome to <span className="text-yellow-500">Krapa Church of Christ</span>
        </h1>
        <div className="relative w-full max-w-4xl h-80 rounded-2xl overflow-hidden shadow-2xl">
          <Image
            src="/church-main-photo.png"
            alt="Church of Christ Krapa"
            fill
            className="object-cover"
            priority
          />
        </div>
        <p className="mt-6 text-lg md:text-xl text-gray-700 font-medium">
          A place of worship, faith, and fellowship.
        </p>
      </section>
    </main>
  );
}