
"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, Sparkles } from "lucide-react";

const categories = [
  {
    name: "Construction Equipment",
    description: "Heavy machinery & tools",
    image:
      "https://images.unsplash.com/photo-1580901368919-7738efb0f87e?w=800&q=85",
  },
  {
    name: "Photography Equipment",
    description: "Capture every moment",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=85",
  },
  {
    name: "Vehicles & Transportation",
    description: "Vehicles for every journey",
    image:
      "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=800&q=85",
  },
  {
    name: "Agriculture Equipment",
    description: "Tools for modern farming",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=85",
  },
  {
    name: "Electronics",
    description: "Modern gadgets & devices",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&q=85",
  },
  {
    name: "Event Equipment",
    description: "Make every event special",
    image:
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=800&q=85",
  },
];

const HomeCategoriesPage = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 text-green-700 border border-green-100 text-sm font-semibold mb-5">
            <Sparkles size={16} />
            Explore Categories
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
            Browse By{" "}
            <span className="text-green-600">Categories</span>
          </h2>

          <p className="text-gray-500 mt-4 text-sm sm:text-base leading-relaxed">
            Explore a wide range of equipment categories and find
            everything you need for your next project or event.
          </p>

          <div className="w-20 h-1 bg-green-500 rounded-full mx-auto mt-6" />
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              whileHover={{ y: -8 }}
              className="group relative h-64 sm:h-72 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-shadow duration-300"
            >
              {/* Category Image */}
              <Image
                src={category.image}
                alt={category.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

              {/* Category Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <div className="flex items-end justify-between gap-3">

                  <div>
                    <h3 className="text-white text-xl md:text-2xl font-bold mb-2">
                      {category.name}
                    </h3>

                    <p className="text-gray-200 text-sm">
                      {category.description}
                    </p>
                  </div>

                  <motion.div
                    whileHover={{ rotate: 45, scale: 1.1 }}
                    className="shrink-0 w-11 h-11 rounded-full bg-green-500 text-white flex items-center justify-center group-hover:bg-green-600 transition-colors"
                  >
                    <ArrowUpRight size={22} />
                  </motion.div>

                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HomeCategoriesPage;