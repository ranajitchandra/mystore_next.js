"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Loading from "./Loading";

export default function ProductsPage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/products")
            .then((res) => res.json())
            .then((data) => {
                setProducts(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    if (loading) return <Loading />;

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <h1 className="text-2xl font-bold mb-6">Products</h1>

            {products.length === 0 && <p>No products found.</p>}
        
            <div className="grid gap-6 md:grid-cols-3">
                {products.map((product) => (
                    <div key={product._id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1 hover:scale-102">
                        {product.image && (
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
                            />
                        )}
                        <div className="p-6 flex flex-col justify-between">
                            <div>
                                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                                    {product.name}
                                </h2>
                                <p className="text-gray-600 mb-4 line-clamp-3">
                                    {product.description}
                                </p>
                            </div>
                            <div className="flex items-center justify-between mt-auto">
                                <span className="text-green-600 font-bold text-lg">
                                    ${product.price.toFixed(2)}
                                </span>
                                <Link
                                    href={`/products/${product._id}`}
                                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-xl shadow-md transition"
                                >
                                    Details
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
