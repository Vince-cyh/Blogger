import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        serif: [
          'Fraunces',
          'ui-serif',
          'Georgia',
          'Cambria',
          '"Times New Roman"',
          'Times',
          'serif',
        ],
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          '"PingFang SC"',
          '"Microsoft YaHei"',
          'sans-serif',
        ],
        mono: [
          '"JetBrains Mono"',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Consolas',
          'monospace',
        ],
      },
      colors: {
        ink: {
          50: '#FAFAF9',
          100: '#F5F5F4',
          200: '#E7E5E4',
          300: '#D6D3D1',
          400: '#A8A29E',
          500: '#78716C',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0A0A0A',
        },
        accent: {
          DEFAULT: '#2563EB',
          dark: '#60A5FA',
        },
      },
      maxWidth: {
        prose: '680px',
        page: '1100px',
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            '--tw-prose-body': theme('colors.ink.800'),
            '--tw-prose-headings': theme('colors.ink.950'),
            '--tw-prose-links': theme('colors.accent.DEFAULT'),
            '--tw-prose-bold': theme('colors.ink.950'),
            '--tw-prose-quotes': theme('colors.ink.700'),
            '--tw-prose-code': theme('colors.ink.900'),
            '--tw-prose-hr': theme('colors.ink.200'),
            '--tw-prose-invert-body': theme('colors.ink.200'),
            '--tw-prose-invert-headings': theme('colors.ink.50'),
            '--tw-prose-invert-links': theme('colors.accent.dark'),
            '--tw-prose-invert-bold': theme('colors.ink.50'),
            '--tw-prose-invert-quotes': theme('colors.ink.300'),
            '--tw-prose-invert-code': theme('colors.ink.100'),
            '--tw-prose-invert-hr': theme('colors.ink.800'),
            maxWidth: '680px',
            fontFamily: theme('fontFamily.sans').join(', '),
            'h1, h2, h3, h4': {
              fontFamily: theme('fontFamily.serif').join(', '),
              fontWeight: '500',
              letterSpacing: '-0.01em',
            },
            a: {
              textDecoration: 'underline',
              textUnderlineOffset: '3px',
              textDecorationThickness: '1px',
              fontWeight: '400',
            },
            'a:hover': { textDecorationThickness: '2px' },
            code: {
              fontWeight: '400',
              fontFamily: theme('fontFamily.mono').join(', '),
              fontSize: '0.92em',
            },
            'code::before': { content: '""' },
            'code::after': { content: '""' },
            blockquote: {
              fontStyle: 'normal',
              borderLeftWidth: '2px',
              quotes: 'none',
            },
          },
        },
      }),
    },
  },
  plugins: [typography],
};
