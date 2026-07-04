/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        pastoral: {
          blue: "#3D7EDB",       // azul principal
          blueDark: "#1F4F97",   // azul escuro institucional
          navy: "#173A6A",       // azul marinho de apoio
          gold: "#F2D34F",       // amarelo destaque
          bg: "#EAF2FB",         // fundo azul claro
          white: "#FFFFFF",
        },
      },
      fontFamily: {
        display: ["Merriweather", "Georgia", "serif"],
        body: ["Nunito Sans", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
