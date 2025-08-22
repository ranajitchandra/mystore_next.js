"use client";

import { ShoppingBag, Star, Truck } from "lucide-react"; // lucide icons

export default function Highlights() {
    const highlights = [
        {
            id: 1,
            title: "Top Quality",
            desc: "All our products are carefully selected and quality-checked for you.",
            icon: <Star className="w-10 h-10 text-yellow-400" />,
        },
        {
            id: 2,
            title: "Fast Delivery",
            desc: "Get your products delivered at lightning speed with secure packaging.",
            icon: <Truck className="w-10 h-10 text-green-400" />,
        },
        {
            id: 3,
            title: "Best Deals",
            desc: "Enjoy affordable prices and exclusive discounts every day.",
            icon: <ShoppingBag className="w-10 h-10 text-blue-400" />,
        },
    ];

    return (
        <section className="bg-gray-50 py-16">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-3xl font-bold text-center mb-12">
                    Why Shop With Us?
                </h2>

                <div className="grid md:grid-cols-3 gap-8">
                    {highlights.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
                        >
                            <div className="flex justify-center mb-4">{item.icon}</div>
                            <h3 className="text-xl font-semibold text-center mb-2">
                                {item.title}
                            </h3>
                            <p className="text-gray-600 text-center">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
