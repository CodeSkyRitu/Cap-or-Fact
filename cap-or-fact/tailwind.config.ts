import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}','./components/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { navy: '#132b49', blue: '#2786d1', paper: '#f5f7fa' }, fontFamily: { sans: ['Arial','Noto Sans Bengali','sans-serif'] } } }, plugins: [] };
export default config;
