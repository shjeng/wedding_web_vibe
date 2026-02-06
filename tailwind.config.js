/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'wedding-pink': {
                    50: '#fff0f3',
                    100: '#ffe0e8',
                    200: '#ffc2d1',
                    300: '#ffa3ba',
                    400: '#ff85a3',
                    500: '#ff668c',
                    600: '#eb4d75',
                    700: '#c73359',
                    800: '#a62b4b',
                    900: '#8c2844',
                    950: '#4d1021',
                },
                'wedding-gold': '#d4af37',
            },
            fontFamily: {
                sans: ['"Gowun Dodum"', 'sans-serif'],
                serif: ['"Noto Serif KR"', 'serif'],
            },
        },
    },
    plugins: [],
}
