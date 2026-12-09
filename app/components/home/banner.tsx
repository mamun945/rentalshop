
"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";

interface Slide {
  title: string;
  description: string;
  image: string;
}

const slides: Slide[] = [
  {
    title: "Rent the Right Equipment for Every Job",
    description:
      "Find and rent high-quality equipment at affordable prices. Connect with trusted equipment owners and make your projects easier.",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1600&q=85",
  },
  {
    title: "Power Your Projects with the Right Tools",
    description:
      "Explore a wide range of professional tools and machinery. Get the equipment you need without the cost of buying.",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=85",
  },
  {
    title: "Your Equipment, Your Earning Opportunity",
    description:
      "List your unused equipment and earn extra income. Manage your rentals easily with our trusted platform.",
    image:
      "https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?w=1600&q=85",
  },
];

const BannerPage = () => {
  const [active, setActive] = useState<number>(0);
  const sliderRef = useRef<HTMLDivElement | null>(null);

  // Scroll to selected slide
  const scrollToSlide = (index: number): void => {
    if (!sliderRef.current) return;

    sliderRef.current.scrollTo({
      left: sliderRef.current.clientWidth * index,
      behavior: "smooth",
    });

    setActive(index);
  };

  // Detect manual swipe
  const handleScroll = (): void => {
    if (!sliderRef.current) return;

    const index = Math.round(
      sliderRef.current.scrollLeft / sliderRef.current.clientWidth
    );

    setActive(index);
  };

  // Automatic slider
  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => {
        const next = (prev + 1) % slides.length;

        sliderRef.current?.scrollTo({
          left: sliderRef.current.clientWidth * next,
          behavior: "smooth",
        });

        return next;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const currentSlide = slides[active];

  return (
    <section className="w-full bg-white px-4 pt-6 pb-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Banner Slider */}
        <div className="relative overflow-hidden rounded-3xl shadow-lg">

          <div
            ref={sliderRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {slides.map((slide, index) => (
              <div
                key={index}
                className="relative min-w-full snap-center"
              >
                {/* Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${slide.image})`,
                  }}
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-slate-950/65" />

                {/* Content */}
                <div className="relative z-10 flex min-h-[420px] items-center px-6 py-16 sm:min-h-[500px] sm:px-12 lg:px-20">

                  <AnimatePresence mode="wait">
                    {active === index && (
                      <motion.div
                        key={index}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        variants={{
                          hidden: {},
                          visible: {
                            transition: {
                              staggerChildren: 0.18,
                            },
                          },
                          exit: {},
                        }}
                        className="max-w-2xl text-white"
                      >
                        {/* Badge */}
                        <motion.span
                          variants={{
                            hidden: { opacity: 0, y: 25 },
                            visible: {
                              opacity: 1,
                              y: 0,
                              transition: { duration: 0.6 },
                            },
                            exit: { opacity: 0, y: -15 },
                          }}
                          className="mb-5 inline-block rounded-full bg-indigo-500/20 px-4 py-2 text-sm font-semibold text-indigo-200 ring-1 ring-indigo-400/30"
                        >
                          Your Trusted Equipment Rental Partner
                        </motion.span>

                        {/* Title */}
                        <motion.h1
                          variants={{
                            hidden: { opacity: 0, y: 40 },
                            visible: {
                              opacity: 1,
                              y: 0,
                              transition: {
                                duration: 0.7,
                                ease: "easeOut",
                              },
                            },
                            exit: { opacity: 0, y: -20 },
                          }}
                          className="text-3xl font-extrabold leading-tight sm:text-5xl lg:text-6xl"
                        >
                          {slide.title}
                        </motion.h1>

                        {/* Description */}
                        <motion.p
                          variants={{
                            hidden: { opacity: 0, y: 30 },
                            visible: {
                              opacity: 1,
                              y: 0,
                              transition: { duration: 0.7 },
                            },
                            exit: { opacity: 0 },
                          }}
                          className="mt-5 max-w-xl text-sm leading-7 text-gray-200 sm:text-base"
                        >
                          {slide.description}
                        </motion.p>

                        {/* Buttons */}
                        <motion.div
                          variants={{
                            hidden: { opacity: 0, y: 30 },
                            visible: {
                              opacity: 1,
                              y: 0,
                              transition: { duration: 0.7 },
                            },
                            exit: { opacity: 0 },
                          }}
                          className="mt-8 flex flex-wrap gap-4"
                        >
                          <Link
                            href="/all-equipment"
                            className="rounded-xl bg-indigo-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700"
                          >
                            Explore Equipment
                          </Link>

                          <Link
                            href="/register"
                            className="rounded-xl border border-white/70 px-7 py-3.5 font-semibold text-white transition hover:border-white hover:bg-white hover:text-indigo-700"
                          >
                            Get Started
                          </Link>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              </div>
            ))}
          </div>

          {/* Animated Background Zoom */}
          <motion.div
            key={active}
            initial={{ scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 5, ease: "linear" }}
            className="pointer-events-none absolute inset-0 -z-0"
          />
        </div>

        {/* Circular Indicators */}
        <div className="mt-6 flex items-center justify-center gap-2.5">
          {slides.map((_, index) => (
            <button
              type="button"
              key={index}
              onClick={() => scrollToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2.5 rounded-full transition-all duration-500 ${
                active === index
                  ? "w-8 bg-indigo-600"
                  : "w-2.5 bg-slate-300 hover:bg-indigo-400"
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default BannerPage;
