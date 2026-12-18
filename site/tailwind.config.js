/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './lib/**/*.js'],
  theme: {
    extend: {
      // Cool near-black instrument palette. Deliberately blue-cast rather than
      // neutral grey, and chroma is reserved for meaning: `accent` only ever
      // marks something interactive, `live` only ever marks something running.
      colors: {
        canvas: '#05070C',
        surface: '#0A0D14',
        raise: '#111623',
        line: '#1B2130',
        'line-hi': '#2B3547',
        ink: '#EDF1F7',
        'ink-mute': '#8A94A9',
        accent: '#7FE7FF',
        live: '#34D399',
        violet: '#7C5CFF',
      },
      fontFamily: {
        // One family for display and body, one for structure. IBM Plex was
        // drawn for technical documentation, so it reads as engineering
        // rather than as a marketing grotesque.
        display: ['"IBM Plex Sans"', '"Noto Sans SC"', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans"', '"Noto Sans SC"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', '"Noto Sans Mono SC"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'display-xxl': ['clamp(40px, 8.5vw, 100px)', { lineHeight: '0.92', letterSpacing: '-0.035em' }],
        'display-xl': ['clamp(34px, 6vw, 72px)', { lineHeight: '1.0', letterSpacing: '-0.032em' }],
        'display-lg': ['clamp(30px, 4.6vw, 54px)', { lineHeight: '1.06', letterSpacing: '-0.03em' }],
        'display-md': ['clamp(24px, 3vw, 34px)', { lineHeight: '1.18', letterSpacing: '-0.025em' }],
        headline: ['21px', { lineHeight: '1.3', letterSpacing: '-0.02em' }],
        subhead: ['19px', { lineHeight: '1.55', letterSpacing: '-0.008em' }],
        'body-lg': ['18px', { lineHeight: '1.62', letterSpacing: '-0.008em' }],
        body: ['16px', { lineHeight: '1.65', letterSpacing: '-0.005em' }],
        'body-sm': ['16px', { lineHeight: '1.7', letterSpacing: '-0.005em' }],
        caption: ['14px', { lineHeight: '1.5', letterSpacing: '0em' }],
        micro: ['12px', { lineHeight: '1.5', letterSpacing: '0.01em' }],
        nano: ['11px', { lineHeight: '1.45', letterSpacing: '0.03em' }],
        button: ['13px', { lineHeight: '1.0', letterSpacing: '0.005em' }],
      },
      spacing: {
        xxs: '4px',
        xs: '8px',
        sm: '12px',
        md: '15px',
        lg: '20px',
        xl: '30px',
        xxl: '40px',
        section: '96px',
        rail: '248px',
        status: '28px',
      },
      maxWidth: {
        prose: '66ch',
      },
      borderRadius: {
        xs: '4px',
        sm: '6px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        xxl: '22px',
        pill: '100px',
        full: '9999px',
      },
      backgroundImage: {
        'panel-violet': 'linear-gradient(155deg, #2E2566 0%, #150F35 55%, #0B0C1E 100%)',
        'panel-teal': 'linear-gradient(155deg, #0B4F52 0%, #082E3A 55%, #07131F 100%)',
      },
      boxShadow: {
        // A hairline of light on the top edge is what separates a premium dark
        // surface from a flat grey box.
        raised: 'inset 0 1px 0 rgba(255,255,255,0.055), 0 1px 2px rgba(0,0,0,0.5)',
        glass: 'inset 0 1px 0 rgba(255,255,255,0.07), 0 24px 60px -24px rgba(0,0,0,0.9)',
        emit: 'inset 0 1px 0 rgba(255,255,255,0.09), 0 30px 80px -30px rgba(124,92,255,0.45)',
      },
    },
  },
  plugins: [],
};
