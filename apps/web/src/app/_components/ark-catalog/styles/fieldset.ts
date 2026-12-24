// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-fieldset-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.75rem]",
    "border": "[none]",
    "padding": "[0]",
    "margin": "[0]",
    "minWidth": "[0]"
  }
})),
"Legend": cx("ark-reference-fieldset-Legend", css({
  "&": {
    "fontSize": "[1rem]",
    "lineHeight": "[1.5rem]",
    "fontWeight": "[600]",
    "color": "[var(--demo-neutral-fg)]",
    "padding": "[0]",
    "marginBottom": "[0.25rem]",
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]"
    }
  }
})),
"HelperText": cx("ark-reference-fieldset-HelperText", css({
  "&": {
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "color": "[var(--demo-neutral-fg-muted)]",
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]"
    }
  }
})),
"ErrorText": cx("ark-reference-fieldset-ErrorText", css({
  "&": {
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "color": "[var(--demo-coral-fg)]",
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]"
    }
  }
})),
} as const;
export default styles;
