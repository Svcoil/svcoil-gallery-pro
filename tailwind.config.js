/** @type {import('tailwindcss').Config} */
export default {
  // Arquivos que o Tailwind deve escanear para gerar classes utilizadas.
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    // Espaço para customizações de tema (cores, fontes, espaçamentos etc.).
    extend: {},
  },
  // Lista de plugins Tailwind extras (vazio por enquanto).
  plugins: [],
}