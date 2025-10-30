import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  content: ["./index.html",'./src/**/*.{js,jsx,ts,tsx,html}'],
  theme: {
    extend: {
      // Colors used in the project
      colors: {
        primary: "#2B85FF",
        secondary: "#Ef863E",
      },
    },
  },
  plugins: [react(),tailwindcss(),],
})
