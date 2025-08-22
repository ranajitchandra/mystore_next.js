// "use client";

export default function loading() {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
            <div className="flex flex-col items-center">
                <div className="w-16 h-16 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin mb-4"></div>
                <p className="text-white text-lg font-medium">Loading...</p>
            </div>
        </div>
    );
}
