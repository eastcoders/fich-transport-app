/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                primary: "#0D9488", // Teal color
                secondary: "#F59E0B", // Amber/Orange accent
                "background-light": "#FAFAFA",
                "background-dark": "#111827",
                "surface-light": "#FFFFFF",
                "surface-dark": "#1F2937",
            },
            fontFamily: {
                sans: ["Inter", "sans-serif"],
            },
            borderRadius: {
                DEFAULT: "0.5rem",
                "xl": "1rem",
                "2xl": "1.5rem",
            },
        },
    },
    plugins: [],
}
