"use client";

import { motion } from "framer-motion";
import { Building2 } from "lucide-react";
import Image from "next/image";

export function TrustedBy() {
  const companies = [
    { name: "Wipro", rating: 4.9, image: "/Wipro.png" },
    { name: "TCS", rating: 4.8, image: "/tcs.png" },
    { name: "Capgemini", rating: 4.9, image: "/capgemini.png" },
    { name: "Cognizant", rating: 4.7, image: "/cognizant.png" },
    { name: "CitiusTech ", rating: 4.8, image: "/citius.png" },
    { name: "TransUnion ", rating: 4.6, image: "/TransUnion.png" },
    { name: "The Coding Cult", rating: 4.6, image: "/ThecodingCult.png" },
    {
      name: "Ventura Securities ",
      rating: 4.6,
      image: "/venturasecurities.png",
    },
    { name: "Electrolab ", rating: 4.6, image: "/Electrolab.png" },
    { name: "Acpl  ", rating: 4.6, image: "/Acpl.png" },
    { name: "Selec controls  ", rating: 4.6, image: "/Seleccontrols.png" },
    { name: "Enhanced sofware solution ", rating: 4.6, image: "/Ess.png" },
    { name: "Tax-O-Smart ", rating: 4.6, image: "/tos.png" },
    { name: "NPAV ", rating: 4.6, image: "/NPAV.png" },
    { name: "FynTune ", rating: 4.6, image: "/FynTune.png" },
    { name: "Xircls ", rating: 4.6, image: "/xircls.png" },
  ];

  // Duplicate companies for seamless infinite scroll
  const duplicatedCompanies = [...companies, ...companies, ...companies];

  return (
    <section className="section-padding bg-white py-14">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-3 rounded-full mb-6">
            <Building2 size={20} />
            <span className="font-semibold">Trusted by Industry Leaders</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Empowering Future Talent
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Inspiring students and professionals across India to level up their
            careers with our skill-first, AI-powered learning approach.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden"
        >
          <motion.div
            className="flex space-x-6"
            animate={{
              x: [0, -1200], // Adjust based on card width
            }}
            transition={{
              x: {
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "loop",
                duration: 20,
                ease: "linear",
              },
            }}
            whileHover={{ animationPlayState: "paused" }}
          >
            {duplicatedCompanies.map((company, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: (index % companies.length) * 0.1,
                }}
                viewport={{ once: true }}
                className="group flex-shrink-0"
              >
                <div className="w-48 h-64 flex flex-col justify-between items-center bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 text-center border border-gray-100 group-hover:border-primary-200 group-hover:-translate-y-2 group-hover:scale-105">
                  <div className="w-30 h-30 p-2 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Image
                      src={company.image || "/placeholder.svg"}
                      alt={company.name}
                      width={100}
                      height={100}
                      className="object-contain w-full h-full"
                    />
                  </div>
                  <div className="text-lg font-bold text-gray-900">
                    {company.name}
                  </div>
                  <div className="flex items-center justify-center space-x-1"></div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Gradient overlays for smooth fade effect */}
          <div className="absolute top-0 left-0 w-20 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
          <div className="absolute top-0 right-0 w-20 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
        </motion.div>
      </div>
    </section>
  );
}
