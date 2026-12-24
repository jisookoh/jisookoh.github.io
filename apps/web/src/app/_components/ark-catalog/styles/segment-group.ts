// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-segment-group-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "position": "[relative]",
    "isolation": "[isolate]",
    "background": "[var(--demo-neutral-subtle)]",
    "borderRadius": "[0.5rem]",
    "padding": "[0.25rem]",
    "boxShadow": "[inset 0 0 0 1px var(--demo-border)]",
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]"
    }
  }
})),
"Label": cx("ark-reference-segment-group-Label", css({
  "&": {
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]",
    "userSelect": "[none]"
  }
})),
"Item": cx("ark-reference-segment-group-Item", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "gap": "[0.5rem]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "paddingInline": "[0.875rem]",
    "height": "[2rem]",
    "borderRadius": "[0.375rem]",
    "userSelect": "[none]",
    "color": "[var(--demo-neutral-fg)]",
    "position": "[relative]",
    "&[data-orientation='vertical']": {
      "width": "[100%]",
      "justifyContent": "[flex-start]"
    },
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "cursor": "[not-allowed]"
    },
    "&[data-state='checked']": {
      "color": "[var(--demo-coral-fg)]"
    },
    "&[data-focus-visible]": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[2px]"
    }
  }
})),
"ItemText": cx("ark-reference-segment-group-ItemText", css({
  "&": {
    "position": "[relative]",
    "zIndex": "[1]"
  }
})),
"ItemControl": cx("ark-reference-segment-group-ItemControl", css({
  "&": {
    "display": "[none]"
  }
})),
"Indicator": cx("ark-reference-segment-group-Indicator", css({
  "&": {
    "position": "[absolute]",
    "zIndex": "[0]",
    "background": "[var(--demo-bg-popover)]",
    "borderRadius": "[0.375rem]",
    "boxShadow": "[var(--demo-shadow-sm)]",
    "width": "[var(--width)]",
    "height": "[var(--height)]",
    "top": "[var(--top)]",
    "left": "[var(--left)]",
    "transitionProperty": "[width, height, left, top]",
    "transitionDuration": "[150ms]",
    "transitionTimingFunction": "[ease-out]"
  }
})),
} as const;
export default styles;
