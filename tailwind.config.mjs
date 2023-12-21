/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
            colors:{
                primaryDark: "#142D45",
                primaryLight:  "#2A5677",
                secondaryDark: '#00D396',
                secondaryLight:'A1F7DB',
                fog: "#EDEDF0"
            },
            fontFamily:{
                sans: ['"Cabin"', 'sans-serif']
            },
        },
	},
	plugins: [],
}
