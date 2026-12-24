// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-switch-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "gap": "[0.5rem]",
    "position": "[relative]",
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]"
    }
  }
})),
"Label": cx("ark-reference-switch-Label", css({
  "&": {
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]",
    "userSelect": "[none]"
  }
})),
"Control": cx("ark-reference-switch-Control", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "flexShrink": "[0]",
    "width": "[2.5rem]",
    "height": "[1.5rem]",
    "padding": "[0.125rem]",
    "background": "[var(--demo-neutral-muted)]",
    "borderRadius": "[9999px]",
    "transition": "[background-color 0.15s ease, box-shadow 0.15s ease]",
    "&[data-state='checked']": {
      "background": "[var(--demo-coral-solid)]"
    },
    "&[data-focus-visible]": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[2px]"
    }
  }
})),
"Thumb": cx("ark-reference-switch-Thumb", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "width": "[1.25rem]",
    "height": "[1.25rem]",
    "background": "[var(--demo-bg-thumb)]",
    "borderRadius": "[9999px]",
    "boxShadow": "[var(--demo-shadow-sm)]",
    "transition": "[transform 0.15s ease]",
    "&[data-state='checked']": {
      "transform": "[translateX(1rem)]"
    }
  }
})),
} as const;
export default styles;
