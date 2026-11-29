/**
 * Tailwind CSS v3 plugin — bridges --gardywork-* CSS variables into Tailwind utility classes.
 *
 * Usage in tailwind.config.js:
 *   plugins: [require('./src/renderer/theme/tailwind/plugin.cjs')]
 *
 * Provides: bg-background, text-foreground, bg-primary, border-border, etc.
 * Also provides legacy claude.* aliases for backward compatibility.
 *
 * Colors are wrapped in color-mix() with the <alpha-value> placeholder so that
 * Tailwind opacity modifiers (e.g. text-foreground/90, bg-surface-raised/30)
 * generate working CSS. Without this, var()-based colors silently drop any
 * class that uses an opacity modifier.
 */
const plugin = require('tailwindcss/plugin');

const withAlpha = (variable) =>
  `color-mix(in srgb, var(${variable}) calc(<alpha-value> * 100%), transparent)`;

module.exports = plugin(function () {
  // The plugin itself is a no-op; we only extend the theme below.
}, {
  theme: {
    extend: {
      colors: {
        // === Semantic theme colors (driven by CSS variables) ===
        background:    withAlpha('--gardywork-background'),
        foreground:    withAlpha('--gardywork-foreground'),
        primary: {
          DEFAULT:     withAlpha('--gardywork-primary'),
          foreground:  withAlpha('--gardywork-primary-foreground'),
          hover:       withAlpha('--gardywork-primary-hover'),
          muted:       withAlpha('--gardywork-primary-muted'),
          dark:        withAlpha('--gardywork-primary-hover'),  // backward compat alias
        },
        accent: {
          DEFAULT:     withAlpha('--gardywork-accent'),
          foreground:  withAlpha('--gardywork-accent-foreground'),
        },
        surface: {
          DEFAULT:     withAlpha('--gardywork-surface'),
          foreground:  withAlpha('--gardywork-surface-foreground'),
          raised:      withAlpha('--gardywork-surface-raised'),
          overlay:     withAlpha('--gardywork-surface-overlay'),
          inset:       withAlpha('--gardywork-surface-raised'),  // alias
        },
        'chat-user': {
          DEFAULT:     withAlpha('--gardywork-chat-user'),
          foreground:  withAlpha('--gardywork-chat-user-foreground'),
        },
        border: {
          DEFAULT:     withAlpha('--gardywork-border'),
          subtle:      withAlpha('--gardywork-border-subtle'),
          input:       withAlpha('--gardywork-input-border'),
        },
        muted:         withAlpha('--gardywork-text-muted'),
        destructive: {
          DEFAULT:     withAlpha('--gardywork-destructive'),
          foreground:  withAlpha('--gardywork-destructive-foreground'),
        },
        success:       withAlpha('--gardywork-success'),
        warning:       withAlpha('--gardywork-warning'),

        // === Legacy claude.* aliases (map to --gardywork-* for backward compat) ===
        claude: {
          bg:                withAlpha('--gardywork-background'),
          surface:           withAlpha('--gardywork-surface'),
          surfaceHover:      withAlpha('--gardywork-surface-raised'),
          surfaceMuted:      withAlpha('--gardywork-surface-raised'),
          surfaceInset:      withAlpha('--gardywork-surface-raised'),
          border:            withAlpha('--gardywork-border'),
          borderLight:       withAlpha('--gardywork-border-subtle'),
          text:              withAlpha('--gardywork-text-primary'),
          textSecondary:     withAlpha('--gardywork-text-secondary'),
          // dark.* aliases point to the same vars — theme handles light/dark
          darkBg:            withAlpha('--gardywork-background'),
          darkSurface:       withAlpha('--gardywork-surface'),
          darkSurfaceHover:  withAlpha('--gardywork-surface-raised'),
          darkSurfaceMuted:  withAlpha('--gardywork-surface-raised'),
          darkSurfaceInset:  withAlpha('--gardywork-surface-raised'),
          darkBorder:        withAlpha('--gardywork-border'),
          darkBorderLight:   withAlpha('--gardywork-border-subtle'),
          darkText:          withAlpha('--gardywork-text-primary'),
          darkTextSecondary: withAlpha('--gardywork-text-secondary'),
          // Accent
          accent:            withAlpha('--gardywork-primary'),
          accentHover:       withAlpha('--gardywork-primary-hover'),
          accentLight:       withAlpha('--gardywork-primary'),
          accentMuted:       withAlpha('--gardywork-primary-muted'),
        },
        secondary: {
          DEFAULT: withAlpha('--gardywork-text-secondary'),
          dark:    withAlpha('--gardywork-border'),
        },
      },
      borderRadius: {
        theme: 'var(--gardywork-radius)',
      },
    },
  },
});
