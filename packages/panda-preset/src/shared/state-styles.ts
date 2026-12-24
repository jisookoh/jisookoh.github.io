export const disabledSelector =
  "&:is(:disabled, [disabled], [data-disabled], [aria-disabled='true'])";

export const notDisabledSelector =
  ":not(:disabled):not([disabled]):not([data-disabled]):not([aria-disabled='true'])";

export const inactiveHoverSelector =
  "&:is(:hover, [data-hover]):not(:active):not([data-active]):not([data-highlighted]):not([data-selected]):not([data-current]):not([data-pressed]):not([data-state='checked']):not([data-state='on']):not([data-state='open']):not([aria-checked='true']):not([aria-pressed='true']):not([aria-selected='true'])";

export const invalidSelector = "&:is([data-invalid], [aria-invalid='true'])";

export const readOnlySelector = "&:is([readonly], [data-readonly], [aria-readonly='true'])";

export const disabledControlStyles = {
  color: 'disabledText',
  cursor: 'not-allowed',
  opacity: '0.64',
  pointerEvents: 'none',
} as const;

export const invalidSurfaceStyles = {
  outlineColor: 'danger',
  outlineOffset: '-2px',
  outlineStyle: 'solid',
  outlineWidth: '2px',
  _focusVisible: { boxShadow: 'dangerFocus' },
  _focusWithin: { boxShadow: 'dangerFocus' },
} as const;

export const readOnlyControlStyles = {
  borderStyle: 'dashed',
  cursor: 'default',
} as const;
