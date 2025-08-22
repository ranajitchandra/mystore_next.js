"use client";

import Link from "next/link";

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="max-w-7xl mx-auto bg-gray-800 text-gray-200 py-6 mt-12">
            <div className="px-4 flex flex-col md:flex-row justify-between items-center">
                {/* Logo / Brand */}
                <div className="mb-4 md:mb-0">
                    <Link href="/" className="text-xl font-bold hover:text-white">
                        MyStore
                    </Link>
                </div>

                {/* Navigation */}
                

                {/* Copyright */}
                <div className="text-sm text-gray-400">
                    &copy; {year} MyStore. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
