// postcss.config.mjs — Tailwind CSS v4 (Next.js ka documented setup).
// app/globals.css ka `@import "tailwindcss";` yahin se process hota hai.
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
