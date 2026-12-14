/**
 * Kairo Tailwind config snippet.
 * Merge into theme.extend of the project's existing tailwind.config.js.
 * Every value here mirrors a CSS custom property in tokens/*.css, so the
 * utility and the variable can never drift apart.
 */

/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
        green: {
          900: 'var(--kairo-green-900)',
          800: 'var(--kairo-green-800)',
          700: 'var(--kairo-green-700)',
          600: 'var(--kairo-green-600)',
          500: 'var(--kairo-green-500)',
          100: 'var(--kairo-green-100)',
          50: 'var(--kairo-green-050)',
        },
        ink: 'var(--kairo-ink)',
        'ink-muted': 'var(--kairo-ink-muted)',
        line: 'var(--kairo-line)',
        surface: 'var(--kairo-surface)',
        'surface-tint': 'var(--kairo-surface-tint)',
        'offwhite': 'var(--kairo-offwhite)',
      },
      fontFamily: {
        display: ['var(--kairo-font-display)'],
        text: ['var(--kairo-font-text)'],
      },
      fontSize: {
        'display-xl': ['var(--kairo-text-display-xl)', { lineHeight: 'var(--kairo-leading-display)', letterSpacing: 'var(--kairo-tracking-display)', fontWeight: '800' }],
        'display-l': ['var(--kairo-text-display-l)', { lineHeight: 'var(--kairo-leading-display-l)', letterSpacing: 'var(--kairo-tracking-display-l)', fontWeight: '800' }],
        h2: ['var(--kairo-text-h2)', { lineHeight: 'var(--kairo-leading-heading)', letterSpacing: 'var(--kairo-tracking-heading)', fontWeight: '200' }],
        h3: ['var(--kairo-text-h3)', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '600' }],
        h4: ['var(--kairo-text-h4)', { lineHeight: '1.35', fontWeight: '600' }],
        stat: ['var(--kairo-text-stat)', { lineHeight: '1', letterSpacing: '-0.03em', fontWeight: '800' }],
        lead: ['var(--kairo-text-lead)', { lineHeight: '1.55', fontWeight: '300' }],
        body: ['var(--kairo-text-body)', { lineHeight: '1.65' }],
        'body-lg': ['var(--kairo-text-body-lg)', { lineHeight: '1.6' }],
        small: ['var(--kairo-text-small)', { lineHeight: '1.55' }],
        caption: ['var(--kairo-text-caption)', { lineHeight: '1.45', letterSpacing: '0.01em' }],
        eyebrow: ['var(--kairo-text-eyebrow)', { lineHeight: '1', letterSpacing: '0.14em' }],
        button: ['var(--kairo-text-button)', { lineHeight: '1', letterSpacing: '0.02em' }],
      },
      spacing: {
        1: 'var(--kairo-space-1)',
        2: 'var(--kairo-space-2)',
        3: 'var(--kairo-space-3)',
        4: 'var(--kairo-space-4)',
        5: 'var(--kairo-space-5)',
        6: 'var(--kairo-space-6)',
        7: 'var(--kairo-space-7)',
        8: 'var(--kairo-space-8)',
        9: 'var(--kairo-space-9)',
        10: 'var(--kairo-space-10)',
        11: 'var(--kairo-space-11)',
        gutter: 'var(--kairo-gutter)',
        section: 'var(--kairo-section-y)',
        'section-tight': 'var(--kairo-section-y-tight)',
        header: 'var(--kairo-header-height)',
      },
      borderRadius: {
        xs: 'var(--kairo-radius-xs)',
        sm: 'var(--kairo-radius-sm)',
        DEFAULT: 'var(--kairo-radius-md)',
        md: 'var(--kairo-radius-md)',
        lg: 'var(--kairo-radius-lg)',
        xl: 'var(--kairo-radius-xl)',
        full: 'var(--kairo-radius-full)',
      },
      boxShadow: {
        xs: 'var(--kairo-shadow-xs)',
        sm: 'var(--kairo-shadow-sm)',
        md: 'var(--kairo-shadow-md)',
        lg: 'var(--kairo-shadow-lg)',
      },
      maxWidth: {
        content: 'var(--kairo-max-width)',
        wide: 'var(--kairo-max-width-wide)',
        measure: 'var(--kairo-measure-body)',
      },
      transitionDuration: {
        fast: 'var(--kairo-dur-fast)',
        quick: 'var(--kairo-dur-quick)',
        base: 'var(--kairo-dur-base)',
        slow: 'var(--kairo-dur-slow)',
        slower: 'var(--kairo-dur-slower)',
        reveal: 'var(--kairo-dur-reveal)',
      },
      transitionTimingFunction: {
        standard: 'var(--kairo-ease-standard)',
        'out-expo': 'var(--kairo-ease-out-expo)',
        'out-quart': 'var(--kairo-ease-out-quart)',
        'in-out-expo': 'var(--kairo-ease-in-out-expo)',
      },
      zIndex: {
        sticky: '100',
        header: '200',
        overlay: '300',
        modal: '400',
        toast: '500',
      },
    },
  },
};
