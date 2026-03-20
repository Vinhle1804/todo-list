module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx,html}"],
  theme: {
    extend: {},
    container: {
      center: true, 
      screens: {
        sm: '400px',     // mobile full
        md: '650px',     // tablet full
        lg: '1000px',   // desktop giống max-w-6xl
        xl: '1152px',
        '2xl': '1152px',
      },
    },
  },
  plugins: [],
}