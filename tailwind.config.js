import animate from "tailwindcss-animate";

export default {
    content: [
        "./app/**/*.{ts,tsx}",
        "./components/**/*.{ts,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#7c3aed',
                secondary: '#f59e0b',
                background: '#f9fafb',
                foreground: '#111827',
                card: '#ffffff',
            },
            fontFamily: {
                inter: ['Inter', 'sans-serif'],
                outfit: ['Outfit', 'sans-serif'],
            },
        },
    },
    plugins: [animate],
};
