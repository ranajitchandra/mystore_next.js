"use client";

import Link from "next/link";

export default function Hero() {
    return (
        <section className="max-w-7xl mx-auto  relative bgblue-100 text-white">
            <div className="flex flex-col gap-4 md:flex-row items-center justify-between px-6 py-20">
                {/* Left Content */}
                <div className="md:w-1/2 text-center md:text-left">
                    <h1 className="text-4xl text-indigo-600 md:text-6xl font-bold leading-tight mb-6">
                        Discover Amazing Products
                    </h1>
                    <p className="text-lg md:text-xl mb-8 text-indigo-600">
                        Shop the best deals with high quality and fast delivery. Upgrade your lifestyle today.
                    </p>
                    <Link
                        href="/products"
                        className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg shadow hover:bg-indigo-600 hover:text-white transition"
                    >
                        Shop Now
                    </Link>
                </div>

                {/* Right Image */}
                <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
                    <img
                        src="https://i.ibb.co.com/FqnHb2N6/gaming-laptop.jpg"
                        alt="Hero Banner"
                        className="rounded-lg shadow-lg"
                    />
                </div>
            </div>
        </section>
    );
}
