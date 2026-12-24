// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-pin-input-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.375rem]"
  }
})),
"Label": cx("ark-reference-pin-input-Label", css({
  "&": {
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"Control": cx("ark-reference-pin-input-Control", css({
  "&": {
    "display": "[inline-flex]",
    "gap": "[0.5rem]"
  }
})),
"Input": cx("ark-reference-pin-input-Input", css({
  "&": {
    "width": "[2.5rem]",
    "height": "[2.5rem]",
    "textAlign": "[center]",
    "fontSize": "[1rem]",
    "fontWeight": "[500]",
    "borderRadius": "[0.375rem]",
    "border": "[1px solid var(--demo-border)]",
    "backgroundColor": "[transparent]",
    "color": "[var(--demo-neutral-fg)]",
    "outline": "[none]",
    "&::placeholder": {
      "color": "[var(--demo-neutral-solid)]"
    },
    "&:focus-visible": {
      "borderColor": "[var(--demo-coral-solid)]",
      "boxShadow": "[0 0 0 1px var(--demo-coral-solid)]"
    },
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "cursor": "[not-allowed]"
    },
    "&[data-invalid]": {
      "borderColor": "[var(--demo-error)]",
      "&:focus-visible": {
        "borderColor": "[var(--demo-error)]",
        "boxShadow": "[0 0 0 1px var(--demo-error)]"
      }
    }
  }
})),
} as const;
export default styles;
