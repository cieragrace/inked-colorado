import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          // True near-black surfaces.
          bg: '#0a0a0b',
          panel: '#121214',
          panel2: '#17161a',
          // Hairline borders.
          line: '#26242a',
          // Bone / ash text.
          text: '#e7e3da',
          muted: '#9a958c',
          // Single blood-red / oxblood accent family.
          // `oxblood` = deep crimson, for solid backgrounds (with bone text) + borders.
          // `blood`   = brighter crimson, AA-safe for small accent TEXT on black.
          oxblood: '#9b1c1c',
          oxbloodHi: '#b01e1e',
          blood: '#d24a4a',
          // Back-compat token names used across pages:
          //  - accent     => border/hover hue (oxblood)
          //  - accentSoft => small accent TEXT (brighter, AA-safe crimson)
          accent: '#b01e1e',
          accentSoft: '#e06666',
        },
      },
      fontFamily: {
        // Blackletter / gothic display — wordmark + major headings ONLY.
        display: ['var(--font-display)', 'Georgia', 'serif'],
        // Clean, highly readable sans for all body / content.
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        content: '72rem',
      },
    },
  },
  plugins: [],
};

export default config;
