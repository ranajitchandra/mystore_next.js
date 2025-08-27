"use client";

import Loading from "@/app/products/Loading";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";

export default function AddProductPage() {
    const { data: session, status } = useSession();
    const a = useSession();
    const router = useRouter();
    const [form, setForm] = useState({ name: "", description: "", price: "", image: "" });
    const [loading, setLoading] = useState(false);
    
    useEffect(() => {
        if (status === "unauthenticated") router.push("/login");
    }, [status, router]);

    if (status === "loading") return <Loading />;

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    // Handle file input and convert to base64
    // inside handleImageChange
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onloadend = () => {
            setForm({ ...form, image: reader.result }); // send base64 to API
        };
        reader.readAsDataURL(file);
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const res = await fetch("/api/products", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
        });

        const data = await res.json();
        setLoading(false);

        if (!res.ok) {
            Swal.fire("Error", data.error || "Failed to add product", "error");
            return;
        }

        Swal.fire("Success", "Product added successfully!", "success");
        setForm({ name: "", description: "", price: "", image: "" });
        router.push("/products")
    };

    return (
        <div className="flex justify-center items-center min-h-screen p-4">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md bg-white p-6 rounded shadow space-y-4"
            >
                <h1 className="text-xl font-bold">Add Product</h1>

                <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Product Name"
                    className="w-full border p-2 rounded"
                    required
                />

                <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Product Description"
                    className="w-full border p-2 rounded"
                    required
                />

                <input
                    name="price"
                    type="number"
                    step="0.01"
                    value={form.price}
                    onChange={handleChange}
                    placeholder="Price"
                    className="w-full border p-2 rounded"
                    required
                />

                <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="w-full border p-2 rounded"
                    required
                />

                {form.image && (
                    <img src={form.image} alt="Preview" className="w-32 h-32 object-cover rounded" />
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
                >
                    {loading ? "Adding..." : "Add Product"}
                </button>
            </form>
        </div>
    );
}
