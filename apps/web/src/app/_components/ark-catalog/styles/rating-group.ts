// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-rating-group-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.375rem]",
    "&[data-readonly]": {
      "pointerEvents": "[none]"
    }
  }
})),
"Label": cx("ark-reference-rating-group-Label", css({
  "&": {
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]",
    "userSelect": "[none]",
    "&[data-disabled]": {
      "opacity": "[0.5]"
    }
  }
})),
"Control": cx("ark-reference-rating-group-Control", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "gap": "[0.125rem]"
  }
})),
"Item": cx("ark-reference-rating-group-Item", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "cursor": "[pointer]",
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[2px]",
      "borderRadius": "[0.125rem]"
    }
  }
})),
"ItemIndicator": cx("ark-reference-rating-group-ItemIndicator", css({
  "&": {
    "position": "[relative]",
    "display": "[inline-flex]",
    "width": "[1.25rem]",
    "height": "[1.25rem]",
    "& svg": {
      "position": "[absolute]",
      "inset": "[0]",
      "width": "[100%]",
      "height": "[100%]"
    },
    "& [data-bg]": {
      "color": "[var(--demo-neutral-muted)]"
    },
    "& [data-fg]": {
      "color": "[var(--demo-coral-solid)]",
      "clipPath": "[inset(0 0 0 0)]"
    },
    "&[data-half] [data-fg]": {
      "clipPath": "[inset(0 50% 0 0)]"
    },
    "&:not([data-highlighted]) [data-fg]": {
      "clipPath": "[inset(0 100% 0 0)]"
    }
  }
})),
} as const;
export default styles;
