"use client";

import React from "react";
import Link from "next/link";
import {
    Wrench,
    Mail,
    Phone,
    MapPin,
    ArrowRight,
    Heart,
    Send,
} from "lucide-react";
import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaXTwitter,
} from "react-icons/fa6";

const FooterPage = () => {
    const [year, setYear] = React.useState(2026);
    React.useEffect(() => {
        setYear(new Date().getFullYear());
    }, []);
    return (
        <footer className="bg-gray-950 text-gray-300">

            {/* Newsletter Section */}
            <div className="border-b border-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="bg-green-600 rounded-2xl p-7 md:p-10 flex flex-col lg:flex-row items-center justify-between gap-7">

                        <div className="text-center lg:text-left">
                            <h2 className="text-2xl md:text-3xl font-bold text-white">
                                Stay Updated with ShopRent
                            </h2>
                            <p className="text-green-50 mt-2 text-sm md:text-base">
                                Get the latest equipment updates and rental offers.
                            </p>
                        </div>

                        <form
                            onSubmit={(e) => e.preventDefault()}
                            className="flex w-full lg:w-auto max-w-md bg-white rounded-xl p-1.5"
                        >
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full min-w-0 px-3 py-2 text-gray-800 outline-none text-sm"
                            />
                            <button
                                type="submit"
                                className="shrink-0 flex items-center gap-2 bg-gray-950 hover:bg-gray-800 text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition"
                            >
                                Subscribe
                                <Send size={16} />
                            </button>
                        </form>

                    </div>
                </div>
            </div>

            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

                    {/* Brand Information */}
                    <div>
                        <Link href="/" className="inline-flex items-center gap-2 mb-5">
                            <div className="w-11 h-11 bg-green-600 rounded-xl flex items-center justify-center">
                                <Wrench size={25} className="text-white" />
                            </div>

                            <span className="text-2xl font-extrabold text-white">
                                Shop<span className="text-green-500">Rent</span>
                            </span>
                        </Link>

                        <p className="text-gray-400 text-sm leading-7 mb-6">
                            ShopRent is your trusted equipment rental
                            marketplace. Discover, book and rent quality
                            equipment for your projects at affordable prices.
                        </p>

                        {/* Social Links */}
                        <div className="flex items-center gap-3">
                            {[
                                { icon: FaFacebookF, href: "https://facebook.com" },
                                { icon: FaInstagram, href: "https://instagram.com" },
                                { icon: FaXTwitter, href: "https://x.com" },
                                { icon: FaLinkedinIn, href: "https://linkedin.com" },
                            ].map((social, index) => {
                                const Icon = social.icon;

                                return (
                                    <a
                                        key={index}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="Social media"
                                        className="w-10 h-10 rounded-lg bg-gray-900 border border-gray-800 flex items-center justify-center text-gray-400 hover:bg-green-600 hover:text-white hover:border-green-600 transition-all duration-300"
                                    >
                                        <Icon size={18} />
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white text-lg font-bold mb-6">
                            Quick Links
                        </h3>

                        <ul className="space-y-4 text-sm">
                            {[
                                { name: "Home", href: "/" },
                                { name: "All Equipment", href: "/allequipments" },
                                { name: "Login", href: "/login" },
                                { name: "Register", href: "/register" },
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="flex items-center gap-2 hover:text-green-500 transition-colors group"
                                    >
                                        <ArrowRight
                                            size={14}
                                            className="text-green-500 group-hover:translate-x-1 transition-transform"
                                        />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h3 className="text-white text-lg font-bold mb-6">
                            Categories
                        </h3>

                        <ul className="space-y-4 text-sm">
                            {[
                                "Construction Equipment",
                                "Photography Equipment",
                                "Vehicles & Transportation",
                                "Agriculture Equipment",
                                "Electronics",
                                "Event Equipment",
                            ].map((category) => (
                                <li key={category}>
                                    <Link
                                        href="/allequipments"
                                        className="hover:text-green-500 transition-colors"
                                    >
                                        {category}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Information */}
                    <div>
                        <h3 className="text-white text-lg font-bold mb-6">
                            Contact Us
                        </h3>

                        <ul className="space-y-5 text-sm">
                            <li className="flex items-start gap-3">
                                <MapPin size={19} className="text-green-500 shrink-0 mt-0.5" />
                                <span className="text-gray-400 leading-6">
                                    Bangladesh
                                </span>
                            </li>

                            <li className="flex items-center gap-3">
                                <Phone size={18} className="text-green-500 shrink-0" />
                                <a
                                    href="tel:+8801000000000"
                                    className="text-gray-400 hover:text-green-500 transition"
                                >
                                    +880 1000-000000
                                </a>
                            </li>

                            <li className="flex items-center gap-3">
                                <Mail size={18} className="text-green-500 shrink-0" />
                                <a
                                    href="mailto:support@shoprent.com"
                                    className="text-gray-400 hover:text-green-500 transition break-all"
                                >
                                    support@shoprent.com
                                </a>
                            </li>
                        </ul>
                    </div>

                </div>
            </div>

            {/* Bottom Footer */}
            <div className="border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">

                    <p className="text-gray-500 text-sm text-center">
                        © {year} ShopRent. All rights reserved.
                    </p>

                    <div className="flex items-center gap-1 text-gray-500 text-sm">
                        Made with
                        <Heart size={15} className="text-red-500 fill-red-500 mx-1" />
                        for a better rental experience.
                    </div>

                </div>
            </div>

        </footer>
    );
};

export default FooterPage;