// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-radio-group-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "display": "[flex]",
    "gap": "[0.5rem]",
    "flexDirection": "[column]",
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]"
    }
  }
})),
"Label": cx("ark-reference-radio-group-Label", css({
  "&": {
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]",
    "userSelect": "[none]",
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]"
    }
  }
})),
"Item": cx("ark-reference-radio-group-Item", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "gap": "[0.5rem]",
    "&[data-disabled]": {
      "opacity": "[0.5]"
    }
  }
})),
"ItemControl": cx("ark-reference-radio-group-ItemControl", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "flexShrink": "[0]",
    "width": "[1.25rem]",
    "height": "[1.25rem]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[9999px]",
    "background": "[transparent]",
    "&[data-state='checked']": {
      "borderColor": "[var(--demo-coral-solid)]",
      "borderWidth": "[5px]"
    },
    "&[data-focus-visible]": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[2px]"
    },
    "&[data-disabled]": {}
  }
})),
"ItemText": cx("ark-reference-radio-group-ItemText", css({
  "&": {
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "color": "[var(--demo-neutral-fg)]",
    "userSelect": "[none]"
  }
})),
"Indicator": cx("ark-reference-radio-group-Indicator", css({
  "&": {
    "position": "[absolute]",
    "width": "[1.25rem]",
    "height": "[1.25rem]",
    "background": "[var(--demo-coral-solid)]",
    "borderRadius": "[9999px]",
    "transition": "[top 0.15s ease, left 0.15s ease]"
  }
})),
} as const;
export default styles;
