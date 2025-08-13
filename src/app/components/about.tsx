"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative mt-28 mb-20 scroll-mt-40"
    >
      <main className="container mx-auto px-6 lg:px-12">
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight text-center"
        >
          About <span className="text-yellow-500">Us</span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-lg md:text-xl text-gray-700 leading-relaxed text-center"
        >
          We are the one and only <span className="font-semibold">Church of Christ</span>, established by Jesus Himself in the 1st century (33 AD), as He said,
          <span className="italic text-gray-800"> “I will build My church”</span> (Matthew 16:18).  
          As the Bible declares, <span className="italic text-gray-800">“The churches of Christ greet you”</span> (Romans 16:16).  
          Krapa Church of Christ has been serving since 2004 — devoted to Christ and the spreading of the gospel.  
          We conduct monthly preachers’ Bible classes and hold weekly gospel meetings to strengthen faith, encourage fellowship, and share God’s Word with our community.
        </motion.p>
      </main>

      {/* Support Box */}
      <motion.section
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        viewport={{ once: true }}
        className="flex justify-center mt-14"
      >
        <div className="bg-gradient-to-br from-yellow-50 via-white to-blue-50 rounded-2xl shadow-xl p-8 max-w-xl w-full border border-yellow-100 hover:shadow-2xl transition-shadow duration-300">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
            Support Our Mission
          </h2>
          <p className="text-lg text-gray-700 mb-4 text-center">
            We are currently looking for donors to help us build a new church for God’s praise.
          </p>
          <blockquote className="italic text-gray-800 border-l-4 border-yellow-400 pl-4 text-center md:text-left">
            “Each one must give as he has decided in his heart, not reluctantly or under compulsion, for God loves a cheerful giver.”
            <span className="block font-semibold mt-2 text-gray-900">
              – 2 Corinthians 9:7
            </span>
          </blockquote>
        </div>
      </motion.section>
    </section>
  );
}
