import type { Config } from "tailwindcss";

const config: Config = {
	content: [
		"./src/app/**/*.{ts,tsx}",
		"./src/components/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}"
	],
	theme: {
		extend: {
			colors: {
				background: "hsl(0 0% 100% / 0.6)",
				foreground: "#0f172a",
				primary: {
					DEFAULT: "#2563eb",
					foreground: "#ffffff"
				}
			},
			backdropBlur: {
				xs: "2px"
			},
			boxShadow: {
				glass: "0 8px 32px 0 rgba(31, 38, 135, 0.15)"
			}
		}
	},
	plugins: [require("tailwindcss-animate")]
};

export default config;

