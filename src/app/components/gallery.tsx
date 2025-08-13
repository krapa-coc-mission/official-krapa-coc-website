"use client";

export default function Gallery() {
  const images = [
    { src: "/gallery1.jpg", alt: "Church Event 1" },
    { src: "/gallery2.jpg", alt: "Church Event 2" },
    { src: "/gallery3.jpg", alt: "Church Event 3" },
    { src: "/gallery4.jpg", alt: "Church Event 4" },
    { src: "/gallery5.jpg", alt: "Church Event 5" },
    { src: "/gallery6.jpg", alt: "Church Event 6" },
  ];

  return (
    <section className="mt-24 mb-16">
      <main className="container mx-auto px-6">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-4 tracking-tight">
            Gallery
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            A glimpse of our latest church activities, events, and cherished
            moments with our community.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, idx) => (
            <div
              key={idx}
              className="group relative rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                <span className="text-white text-sm font-medium drop-shadow">
                  {img.alt}
                </span>
              </div>
            </div>
          ))}
        </div>
      </main>
    </section>
  );
}
