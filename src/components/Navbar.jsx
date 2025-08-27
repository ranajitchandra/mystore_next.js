"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import Swal from "sweetalert2";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
    const { data: session } = useSession();

    const handleLogout = () => {
        Swal.fire({
            title: "Are you sure?",
            text: "You will be logged out!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, logout",
            cancelButtonText: "Cancel",
        }).then((result) => {
            if (result.isConfirmed) {
                signOut({ callbackUrl: "/login" });
            }
        });
    };

    return (
        <div className="bg-indigo-600 text-white sticky top-0 z-50">
            <nav className="max-w-7xl mx-auto shadow-md px-6 py-3 flex justify-between items-center">


                <Link href="/" className="text-xl font-bold">
                    MyStore
                </Link>

                <div className="space-x-4">
                    <Link href="/products" className="hover:text-blue-500">
                        Products
                    </Link>

                    {session ? (
                        <>
                            <Link href="/dashboard/add-product" className="hover:text-blue-500">
                                Add Product
                            </Link>
                            <button
                                onClick={handleLogout}
                                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link href="/login" className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600">
                                Login
                            </Link>
                            <Link href="/register" className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600">
                                Register
                            </Link>
                        </>
                    )}
                </div>
            </nav>
        </div>
    );
}
