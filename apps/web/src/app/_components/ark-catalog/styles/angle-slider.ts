// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-angle-slider-Root", css({
  "&": {
    "display": "[inline-flex]",
    "flexDirection": "[column]",
    "alignItems": "[center]",
    "gap": "[1rem]",
    "&[data-disabled]": {
      "opacity": "[0.6]",
      "filter": "[grayscale(100%)]"
    }
  }
})),
"Label": cx("ark-reference-angle-slider-Label", css({
  "&": {
    "fontSize": "[0.8125rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-emphasized)]",
    "textTransform": "[uppercase]",
    "letterSpacing": "[0.05em]",
    "userSelect": "[none]"
  }
})),
"Control": cx("ark-reference-angle-slider-Control", css({
  "&": {
    "--size": "100px",
    "--thumb-size": "36px",
    "--track-width": "4px",
    "position": "[relative]",
    "width": "[var(--size)]",
    "height": "[var(--size)]",
    "borderRadius": "[9999px]",
    "background": "[var(--demo-neutral-subtle)]",
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "userSelect": "[none]",
    "boxShadow": "[inset 0 2px 4px rgba(0, 0, 0, 0.06), 0 4px 12px -4px rgba(0, 0, 0, 0.1)]",
    "&::before": {
      "content": "['']",
      "position": "[absolute]",
      "inset": "[var(--track-width)]",
      "borderRadius": "[9999px]",
      "background": "[var(--demo-bg-popover)]",
      "boxShadow": "[inset 0 1px 3px rgba(0, 0, 0, 0.08)]"
    },
    "&::after": {
      "content": "['']",
      "position": "[absolute]",
      "width": "[6px]",
      "height": "[6px]",
      "background": "[var(--demo-neutral-emphasized)]",
      "borderRadius": "[9999px]",
      "zIndex": "[1]"
    },
    "&[data-focus]": {
      "boxShadow": "[inset 0 2px 4px rgba(0, 0, 0, 0.06), 0 0 0 3px var(--demo-coral-focus-ring)]"
    }
  }
})),
"Thumb": cx("ark-reference-angle-slider-Thumb", css({
  "&": {
    "position": "[absolute]",
    "top": "[0]",
    "bottom": "[0]",
    "--thumb-width": "3px",
    "left": "[calc(50% - var(--thumb-width) / 2)]",
    "height": "[100%]",
    "width": "[var(--thumb-width)]",
    "outline": "[none]",
    "zIndex": "[2]",
    "&::before": {
      "content": "['']",
      "position": "[absolute]",
      "left": "[50%]",
      "top": "[4px]",
      "transform": "[translateX(-50%)]",
      "width": "[10px]",
      "height": "[10px]",
      "background": "[var(--demo-coral-solid)]",
      "border": "[2px solid var(--demo-bg-popover)]",
      "borderRadius": "[9999px]",
      "boxShadow": "[0 1px 4px rgba(0, 0, 0, 0.2)]",
      "transition": "[transform 0.15s ease]"
    },
    "&::after": {
      "content": "['']",
      "position": "[absolute]",
      "left": "[50%]",
      "top": "[14px]",
      "transform": "[translateX(-50%)]",
      "width": "[2px]",
      "height": "[calc(var(--size) / 2 - 18px)]",
      "background": "[linear-gradient(to bottom, var(--demo-coral-solid), transparent)]",
      "borderRadius": "[1px]"
    },
    "&:focus-visible::before": {
      "boxShadow": "[0 0 0 3px var(--demo-coral-focus-ring), 0 2px 6px rgba(0, 0, 0, 0.2)]"
    },
    "&:active::before": {
      "transform": "[translateX(-50%) scale(1.1)]"
    }
  }
})),
"MarkerGroup": cx("ark-reference-angle-slider-MarkerGroup", css({
  "&": {
    "position": "[absolute]",
    "inset": "[0]",
    "borderRadius": "[9999px]",
    "pointerEvents": "[none]",
    "zIndex": "[0]"
  }
})),
"Marker": cx("ark-reference-angle-slider-Marker", css({
  "&": {
    "position": "[absolute]",
    "top": "[0]",
    "bottom": "[0]",
    "width": "[2px]",
    "left": "[calc(50% - 1px)]",
    "&::before": {
      "content": "['']",
      "position": "[absolute]",
      "left": "[50%]",
      "top": "[6px]",
      "transform": "[translateX(-50%)]",
      "width": "[2px]",
      "height": "[6px]",
      "background": "[var(--demo-border-emphasized)]",
      "borderRadius": "[1px]"
    },
    "&[data-state='at-value']::before": {
      "background": "[var(--demo-coral-solid)]"
    },
    "&[data-state='under-value']::before": {
      "background": "[var(--demo-coral-muted)]"
    }
  }
})),
"ValueText": cx("ark-reference-angle-slider-ValueText", css({
  "&": {
    "fontSize": "[1.25rem]",
    "fontWeight": "[600]",
    "lineHeight": "[1]",
    "color": "[var(--demo-neutral-fg)]",
    "fontVariantNumeric": "[tabular-nums]"
  }
})),
} as const;
export default styles;
