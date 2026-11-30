/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)'
      },
      colors: {
        primary: '#EF8354',
        grey: '#6A6A70',
        black: '#301A11',
        grey1: '#374151',
        stroke: '#F6F6F6',
        strokebd: '#E8E8E8'
      },
      backgroundImage: {
        herobgLine: "url('/images/bg-lines.png')",
        heroBg: "url('/images/hero-img-back.png')",
        chatBg: "url('/images/infoBg.svg')",
        reasonbgLine: "url('/images/reason-bg.png')",
        moreRbgLine: "url('/images/moreRbg-line.png')",
        moreImg: "url('/images/moreImg.png')",
        actionBg: "url('/images/actionBg.png')",
      },
      fontFamily: {
        aeonik: 'aeonik'
      },
      keyframes: {
        // Slow, wandering paths for the CTA glow blobs (transform only = GPU-cheap)
        "blob-a": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(35%, 25%) scale(1.15)" },
          "66%": { transform: "translate(-15%, 45%) scale(0.9)" },
        },
        "blob-b": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "30%": { transform: "translate(-40%, -20%) scale(0.9)" },
          "70%": { transform: "translate(-10%, -45%) scale(1.2)" },
        },
        "blob-c": {
          "0%, 100%": { transform: "translate(-50%, -50%) scale(1)" },
          "50%": { transform: "translate(-20%, -70%) scale(1.25)" },
        },
        marquee: {
          from: {
            transform: 'translateX(0)'
          },
          to: {
            transform: 'translateX(calc(-100% - var(--gap)))'
          }
        },
        'marquee-vertical': {
          from: {
            transform: 'translateY(0)'
          },
          to: {
            transform: 'translateY(calc(-100% - var(--gap)))'
          }
        }
      },
      animation: {
        "blob-a": "blob-a 22s ease-in-out infinite",
        "blob-b": "blob-b 27s ease-in-out infinite",
        "blob-c": "blob-c 19s ease-in-out infinite",
        marquee: 'marquee var(--duration) infinite linear',
        'marquee-vertical': 'marquee-vertical var(--duration) linear infinite'
      }
    }
  },
  plugins: [require("tailwindcss-animate"), require('tailwindcss-motion')],
}

