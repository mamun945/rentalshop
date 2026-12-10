import { getAllEquipmentsSix } from '@/app/lib/action/home';
import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import ApprovedEquipmentGrid from '../allequipments/ApprovedEquipmentGrid';
import HomeProductAnimation from './HomeProductAnimation';

const HomesixproductPage = async () => {
    const products = await getAllEquipmentsSix();

    return (
        <section className="py-16 md:py-20 bg-gray-50/70">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14">

                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 border border-green-100 text-green-700 text-sm font-semibold mb-5">
                        <Sparkles size={16} />
                        Featured Equipment
                    </div>

                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
                        Explore Our <span className="text-green-600">Equipment</span>
                    </h2>

                    <p className="text-gray-500 mt-4 text-sm sm:text-base leading-relaxed">
                        Discover quality equipment available for rent.
                        Find the right tools and machinery for your next project
                        at affordable prices.
                    </p>

                    <div className="w-20 h-1 bg-green-500 rounded-full mx-auto mt-6"></div>
                </div>

                {/* Equipment Grid Animation */}
                <HomeProductAnimation>
                    <ApprovedEquipmentGrid equipments={products} />
                </HomeProductAnimation>

                {/* View All Button */}
                <div className="flex justify-center mt-10 md:mt-14">
                    <Link
                        href="/allequipments"
                        className="group inline-flex items-center gap-2 px-7 py-3.5 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
                    >
                        View All Equipment
                        <ArrowRight
                            size={18}
                            className="group-hover:translate-x-1 transition-transform"
                        />
                    </Link>
                </div>

            </div>
        </section>
    );
};

export default HomesixproductPage;