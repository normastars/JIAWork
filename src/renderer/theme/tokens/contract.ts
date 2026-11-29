/**
 * Token Contract — defines all semantic variables a theme must provide.
 *
 * Naming: --gardywork-{category}-{name}
 * Convention: shadcn/ui background/foreground pairing + Radix 12-step gray scale
 *
 * Every theme (ThemeDefinition.tokens) must supply a value for each key.
 */
export const TOKEN_CONTRACT = {
  // ── Brand ──
  'primary':            '--gardywork-primary',
  'primary-foreground': '--gardywork-primary-foreground',
  'primary-hover':      '--gardywork-primary-hover',
  'primary-muted':      '--gardywork-primary-muted',

  // ── Accent ──
  'accent':             '--gardywork-accent',
  'accent-foreground':  '--gardywork-accent-foreground',

  // ── Surface / Background ──
  'background':         '--gardywork-background',
  'foreground':         '--gardywork-foreground',
  'surface':            '--gardywork-surface',
  'surface-foreground': '--gardywork-surface-foreground',
  'surface-raised':     '--gardywork-surface-raised',
  'surface-overlay':    '--gardywork-surface-overlay',

  // ── Chat bubbles ──
  'chat-user':              '--gardywork-chat-user',
  'chat-user-foreground':   '--gardywork-chat-user-foreground',
  'chat-bot':               '--gardywork-chat-bot',
  'chat-bot-foreground':    '--gardywork-chat-bot-foreground',

  // ── Text hierarchy ──
  'text-primary':       '--gardywork-text-primary',
  'text-secondary':     '--gardywork-text-secondary',
  'text-muted':         '--gardywork-text-muted',

  // ── Borders ──
  'border':             '--gardywork-border',
  'border-subtle':      '--gardywork-border-subtle',
  'input-border':       '--gardywork-input-border',

  // ── Scrollbar ──
  'scroll-thumb':       '--gardywork-scroll-thumb',
  'scroll-thumb-hover': '--gardywork-scroll-thumb-hover',

  // ── Decorative gradients ──
  'gradient-1':         '--gardywork-gradient-1',
  'gradient-2':         '--gardywork-gradient-2',

  // ── Status ──
  'destructive':            '--gardywork-destructive',
  'destructive-foreground': '--gardywork-destructive-foreground',
  'success':                '--gardywork-success',
  'warning':                '--gardywork-warning',

  // ── Gray scale 11 steps (gray-1=lightest → gray-11=darkest, all themes) ──
  'gray-1':  '--gardywork-gray-1',
  'gray-2':  '--gardywork-gray-2',
  'gray-3':  '--gardywork-gray-3',
  'gray-4':  '--gardywork-gray-4',
  'gray-5':  '--gardywork-gray-5',
  'gray-6':  '--gardywork-gray-6',
  'gray-7':  '--gardywork-gray-7',
  'gray-8':  '--gardywork-gray-8',
  'gray-9':  '--gardywork-gray-9',
  'gray-10': '--gardywork-gray-10',
  'gray-11': '--gardywork-gray-11',

  // ── Radius ──
  'radius':  '--gardywork-radius',
} as const;

export type TokenName = keyof typeof TOKEN_CONTRACT;
export type CSSVarName = (typeof TOKEN_CONTRACT)[TokenName];

/** All token keys as an array */
export const TOKEN_NAMES = Object.keys(TOKEN_CONTRACT) as TokenName[];
