// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-toggle-Root", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "gap": "[0.5rem]",
    "padding": "[0.5rem]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "fontFamily": "[inherit]",
    "lineHeight": "[1.25rem]",
    "borderRadius": "[0.375rem]",
    "userSelect": "[none]",
    "& svg": {
      "width": "[1.25rem]",
      "height": "[1.25rem]"
    },
    "background": "[transparent]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "color": "[var(--demo-neutral-fg)]",
    "&:hover:not(:disabled, [data-disabled])": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&[data-state='on']": {
      "background": "[var(--demo-coral-subtle) !important]",
      "borderColor": "[var(--demo-coral-muted)]",
      "color": "[var(--demo-coral-fg)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[2px]"
    },
    "&:is(:disabled, [data-disabled])": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]"
    }
  }
})),
"Indicator": cx("ark-reference-toggle-Indicator", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]"
  }
})),
} as const;
export default styles;
