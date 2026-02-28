/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./public/**/*.{html,js}"],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                primary: "#8B5E3C",
                secondary: "#A98467",
                accent: "#B3E5FC",
                "background-light": "#E6DCCA",
                "background-dark": "#2D2420",
                "card-light": "#F2EBE0",
                "card-dark": "#3E322C",
            },
            fontFamily: {
                display: ["'Playfair Display'", "serif"],
                body: ["'Lato'", "sans-serif"],
            },
            borderRadius: {
                DEFAULT: "0.5rem",
                'xl': '1rem',
                '2xl': '1.5rem',
            },
        },
    },
    plugins: [
        require('@tailwindcss/forms'),
        require('@tailwindcss/typography'),
    ],
}
