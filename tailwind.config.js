/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: "class",
    content: [
        "./src/app/**/*.{js,ts,jsx,tsx}",
        "./src/components/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                "light-bg": "#f8fafc",
                "light-text": "#0f172a",
                "light-primary": "#2563eb",
                "dark-bg": "#0f172a",
                "dark-text": "#f8fafc",
                "dark-primary": "#7dd3fc",
            },
        },
    },
    plugins: [],
};
