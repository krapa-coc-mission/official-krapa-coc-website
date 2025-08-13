"use client";

import { FaChurch, FaHandsHelping, FaBible, FaUsers } from "react-icons/fa";

export default function Services() {
  const services = [
    {
      icon: <FaChurch className="text-blue-500 text-5xl mb-4 drop-shadow-sm" />,
      title: "Sunday Worship",
      time: "7:30 AM – 9:15 AM",
      gradient: "from-blue-50 via-white to-yellow-50",
      border: "border-blue-100",
    },
    {
      icon: <FaBible className="text-yellow-500 text-5xl mb-4 drop-shadow-sm" />,
      title: "Thursday Gospel Service",
      time: "5:00 PM – 6:20 PM",
      gradient: "from-yellow-50 via-white to-pink-50",
      border: "border-yellow-100",
    },
    {
      icon: <FaHandsHelping className="text-pink-500 text-5xl mb-4 drop-shadow-sm" />,
      title: "Weekly Gospel Meeting",
      time: "6:00 PM – 7:30 PM",
      gradient: "from-pink-50 via-white to-blue-50",
      border: "border-pink-100",
    },
    {
      icon: <FaUsers className="text-blue-400 text-5xl mb-4 drop-shadow-sm" />,
      title: "Monthly Preachers’ Bible Class",
      time: "10:00 AM – 2:00 PM",
      gradient: "from-blue-50 via-white to-yellow-50",
      border: "border-blue-100",
    },
  ];

  return (
    <section className="mt-24 mb-20">
      <div className="mb-12 text-center">
        <h2 className="text-4xl font-extrabold text-blue-900 tracking-tight drop-shadow-sm">
          Our Services
        </h2>
        <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
          Join us for worship, learning, and fellowship throughout the week.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto px-4">
        {services.map((service, index) => (
          <div
            key={index}
            className={`bg-gradient-to-br ${service.gradient} ${service.border} 
              rounded-2xl shadow-lg p-8 flex flex-col items-center text-center 
              hover:shadow-xl hover:-translate-y-1 hover:scale-[1.02] transition-all duration-300`}
          >
            {service.icon}
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              {service.title}
            </h3>
            <p className="text-gray-600">{service.time}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
