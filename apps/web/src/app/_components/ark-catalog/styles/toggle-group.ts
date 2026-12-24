// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-toggle-group-Root", css({
  "&": {
    "display": "[inline-flex]",
    "gap": "[1px]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "backgroundColor": "[var(--demo-border-default)]",
    "borderRadius": "[0.375rem]",
    "padding": "[0.125rem]",
    "&[data-orientation='vertical']": {
      "flexDirection": "[column]"
    }
  }
})),
"Item": cx("ark-reference-toggle-group-Item", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "gap": "[0.5rem]",
    "width": "[2.5rem]",
    "height": "[2.5rem]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "fontFamily": "[inherit]",
    "lineHeight": "[1.25rem]",
    "borderRadius": "[0.25rem]",
    "userSelect": "[none]",
    "whiteSpace": "[nowrap]",
    "border": "[none]",
    "background": "[transparent]",
    "color": "[var(--demo-neutral-fg)]",
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]"
    },
    "&:hover:not(:disabled, [data-disabled])": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&[data-state='on']": {
      "background": "[var(--demo-neutral-subtle)]",
      "color": "[var(--demo-neutral-fg)]",
      "boxShadow": "[var(--demo-shadow-xs)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[-1px]",
      "zIndex": "[1]"
    },
    "&:is(:disabled, [data-disabled])": {
      "opacity": "[0.5]",
      "cursor": "[not-allowed]"
    }
  }
})),
} as const;
export default styles;
