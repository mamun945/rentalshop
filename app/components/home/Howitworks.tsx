
"use client";

import React from "react";
import { motion } from "motion/react";
import {
    Search,
    CalendarCheck,
    CreditCard,
    PackageCheck,
    ArrowRight,
    Sparkles,
} from "lucide-react";

const steps = [
    {
        number: "01",
        title: "Find Equipment",
        description:
            "Explore our wide range of equipment and find the perfect tools for your project.",
        icon: Search,
    },
    {
        number: "02",
        title: "Book Equipment",
        description:
            "Choose your rental dates, enter your details and submit your booking request.",
        icon: CalendarCheck,
    },
    {
        number: "03",
        title: "Make Payment",
        description:
            "Complete your booking with our secure and convenient online payment system.",
        icon: CreditCard,
    },
    {
        number: "04",
        title: "Get Equipment",
        description:
            "Receive your booked equipment and start working on your project with confidence.",
        icon: PackageCheck,
    },
];

const HomeHowitworksPage = () => {
    return (
        <section className="py-16 md:py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-2xl mx-auto mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 border border-green-100 text-green-700 text-sm font-semibold mb-5">
                        <Sparkles size={16} />
                        Simple & Easy Process
                    </div>

                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
                        How It <span className="text-green-600">Works</span>
                    </h2>

                    <p className="text-gray-500 mt-4 text-sm sm:text-base leading-relaxed">
                        Renting equipment has never been easier.
                        Follow these four simple steps and get the
                        equipment you need for your next project.
                    </p>

                    <div className="w-20 h-1 bg-green-500 rounded-full mx-auto mt-6" />
                </motion.div>

                {/* Steps */}
                <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

                    {/* Connecting Line */}
                    <div className="hidden lg:block absolute top-12 left-[12%] right-[12%] border-t-2 border-dashed border-green-200" />

                    {steps.map((step, index) => {
                        const Icon = step.icon;

                        return (
                            <motion.div
                                key={step.number}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.5,
                                    delay: index * 0.15,
                                }}
                                whileHover={{ y: -8 }}
                                className="relative group text-center"
                            >
                                {/* Icon */}
                                <div className="relative z-10 w-24 h-24 mx-auto mb-7 rounded-2xl bg-green-50 border border-green-100 flex items-center justify-center group-hover:bg-green-600 group-hover:border-green-600 transition-all duration-300 shadow-sm">
                                    <Icon
                                        size={38}
                                        strokeWidth={1.7}
                                        className="text-green-600 group-hover:text-white transition-colors duration-300"
                                    />

                                    <span className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-green-600 text-white text-sm font-bold flex items-center justify-center border-4 border-white">
                                        {step.number}
                                    </span>
                                </div>

                                {/* Content */}
                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors">
                                    {step.title}
                                </h3>

                                <p className="text-gray-500 text-sm leading-7 max-w-xs mx-auto">
                                    {step.description}
                                </p>

                                {/* Arrow */}
                                {index !== steps.length - 1 && (
                                    <div className="hidden lg:flex absolute top-9 -right-5 z-20 w-7 h-7 bg-white border border-green-100 rounded-full items-center justify-center">
                                        <ArrowRight
                                            size={15}
                                            className="text-green-600"
                                        />
                                    </div>
                                )}
                            </motion.div>
                        );
                    })}
                </div>

                {/* Bottom Message */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mt-16 text-center"
                >
                    <p className="text-gray-600 text-sm md:text-base">
                        Ready to get started?{" "}
                        <span className="text-green-600 font-semibold">
                            Find your equipment and rent with confidence!
                        </span>
                    </p>
                </motion.div>

            </div>
        </section>
    );
};

export default HomeHowitworksPage;