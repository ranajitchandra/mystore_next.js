"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Loading from "../Loading";

export default function ProductDetailsPage() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`/api/products/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setProduct(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, [id]);

    if (loading) return <Loading />;
    if (!product || product.error)
        return (
            <div className="p-4 text-center text-red-500 font-semibold text-lg">
                {product?.error || "Product not found"}
            </div>
        );

    return (
        <div className="max-w-4xl mx-auto p-6">
            <div className="bg-white shadow-lg rounded-2xl overflow-hidden">
                {product.image && (
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-80 object-cover rounded-t-2xl transition-transform duration-300 hover:scale-105"
                    />
                )}
                <div className="p-6">
                    <h1 className="text-4xl font-extrabold mb-3 text-blue-600">{product.name}</h1>
                    <p className="text-gray-700 mb-4 leading-relaxed">{product.description}</p>

                    <div className="flex items-center justify-between mb-4">
                        <p className="text-2xl font-bold text-green-600">${product.price.toFixed(2)}</p>
                        <p className="text-gray-500 text-sm">
                            Created At: {new Date(product.createdAt).toLocaleDateString()}
                        </p>
                    </div>

                    <p className="text-gray-600 mb-4">
                        <span className="font-semibold">Created By:</span> {product.createdBy}
                    </p>

                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl transition-colors shadow-lg">
                        Buy Now
                    </button>
                </div>
            </div>
        </div>
    );
}
