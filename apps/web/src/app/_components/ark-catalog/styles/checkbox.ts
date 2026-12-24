// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-checkbox-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "verticalAlign": "[top]",
    "gap": "[0.5rem]",
    "position": "[relative]",
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]"
    }
  }
})),
"Label": cx("ark-reference-checkbox-Label", css({
  "&": {
    "fontSize": "[1rem]",
    "lineHeight": "[1.25rem]",
    "userSelect": "[none]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"Control": cx("ark-reference-checkbox-Control", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "flexShrink": "[0]",
    "width": "[1.25rem]",
    "height": "[1.25rem]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[0.25rem]",
    "background": "[transparent]",
    "color": "[var(--demo-coral-contrast)]",
    "&[data-state='checked'], &[data-state='indeterminate']": {
      "background": "[var(--demo-coral-solid)]",
      "borderColor": "[var(--demo-coral-solid)]"
    },
    "&[data-focus-visible]": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[2px]"
    },
    "&[data-invalid]": {
      "borderColor": "[var(--demo-error)]"
    },
    "&[data-invalid][data-focus-visible]": {
      "borderColor": "[var(--demo-error)]",
      "boxShadow": "[0 0 0 1px var(--demo-error)]"
    },
    "& svg": {
      "width": "[0.875rem]",
      "height": "[0.875rem]"
    }
  }
})),
"Indicator": cx("ark-reference-checkbox-Indicator", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]"
  }
})),
"Group": cx("ark-reference-checkbox-Group", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.5rem]"
  }
})),
} as const;
export default styles;
