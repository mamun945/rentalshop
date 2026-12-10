"use client";

import { motion } from "motion/react";
import { Star, Quote, MessageCircle } from "lucide-react";

const reviews = [
    {
        name: "John Smith",
        role: "Verified Customer",
        image: "https://i.pravatar.cc/150?img=12",
        rating: 5,
        review:
            "ShopRent made renting construction equipment incredibly easy. The booking process was smooth, and the equipment quality was excellent. Highly recommended!",
    },
    {
        name: "Sarah Johnson",
        role: "Verified Customer",
        image: "https://i.pravatar.cc/150?img=47",
        rating: 5,
        review:
            "Amazing platform! I found the photography equipment I needed at an affordable price. The owner was friendly, and everything went perfectly.",
    },
    {
        name: "Michael Brown",
        role: "Verified Customer",
        image: "https://i.pravatar.cc/150?img=11",
        rating: 4,
        review:
            "Very convenient rental service. I rented a vehicle for my business project, and the entire experience was simple and hassle-free.",
    },
    {
        name: "Emily Wilson",
        role: "Verified Customer",
        image: "https://i.pravatar.cc/150?img=44",
        rating: 5,
        review:
            "I love how easy it is to find different types of equipment here. Great prices, reliable service, and a user-friendly website!",
    },
];

const CustomerReviewPage = () => {
    return (
        <section className="py-16 md:py-24 bg-gray-50/70">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Section Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-2xl mx-auto mb-12"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 border border-green-100 text-green-700 text-sm font-semibold mb-5">
                        <MessageCircle size={16} />
                        Customer Feedback
                    </div>

                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
                        What Our <span className="text-green-600">Customers</span> Say
                    </h2>

                    <p className="text-gray-500 mt-4 text-sm sm:text-base leading-relaxed">
                        Discover what our customers think about their
                        experience with ShopRent. Your satisfaction
                        is our biggest achievement.
                    </p>

                    <div className="w-20 h-1 bg-green-500 rounded-full mx-auto mt-6" />
                </motion.div>

                {/* Reviews Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {reviews.map((review, index) => (
                        <motion.div
                            key={review.name}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.12,
                            }}
                            whileHover={{ y: -8 }}
                            className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col"
                        >
                            {/* Quote Icon */}
                            <div className="flex justify-between items-center mb-5">
                                <div className="w-11 h-11 rounded-xl bg-green-50 flex items-center justify-center">
                                    <Quote size={22} className="text-green-600" />
                                </div>

                                <div className="flex items-center gap-1">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <Star
                                            key={i}
                                            size={15}
                                            className={
                                                i < review.rating
                                                    ? "fill-yellow-400 text-yellow-400"
                                                    : "text-gray-200"
                                            }
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Review Text */}
                            <p className="text-gray-600 text-sm leading-7 flex-1">
                                {review.review}
                            </p>

                            {/* Divider */}
                            <div className="border-t border-gray-100 my-5" />

                            {/* Customer Info */}
                            <div className="flex items-center gap-3">
                                <img
                                    src={review.image}
                                    alt={review.name}
                                    className="w-12 h-12 rounded-full object-cover border-2 border-green-100"
                                />

                                <div>
                                    <h3 className="font-bold text-gray-900 text-sm">
                                        {review.name}
                                    </h3>
                                    <p className="text-xs text-green-600 font-medium mt-1">
                                        {review.role}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom Rating */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mt-12"
                >
                    <div className="inline-flex flex-wrap justify-center items-center gap-3 bg-white border border-gray-100 shadow-sm rounded-2xl px-6 py-4">
                        <div className="flex items-center gap-1">
                            <Star className="fill-yellow-400 text-yellow-400" size={20} />
                            <span className="font-bold text-gray-900 text-xl">4.8/5</span>
                        </div>
                        <div className="w-px h-7 bg-gray-200" />
                        <p className="text-gray-500 text-sm">
                            Trusted rental experience with ShopRent
                        </p>
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default CustomerReviewPage;