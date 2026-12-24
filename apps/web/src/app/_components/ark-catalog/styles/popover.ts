// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Indicator": cx("ark-reference-popover-Indicator", css({
  "&": {
    "display": "[inline-flex]",
    "marginInlineStart": "[4px]",
    "transition": "[rotate 200ms ease]",
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]"
    }
  }
})),
"Anchor": cx("ark-reference-popover-Anchor", css({
  "&": {
    "display": "[inline-flex]"
  }
})),
"Content": cx("ark-reference-popover-Content", css({
  "&": {
    "--arrow-background": "var(--demo-bg-popover)",
    "--arrow-size": "10px",
    "display": "[flex]",
    "flexDirection": "[column]",
    "alignItems": "[flex-start]",
    "gap": "[4px]",
    "outline": "[0]",
    "padding": "[20px]",
    "width": "[max(var(--reference-width), 320px)]",
    "background": "[var(--demo-bg-popover)]",
    "border": "[1px solid var(--demo-border)]",
    "borderRadius": "[4px]",
    "position": "[relative]",
    "filter": "[drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1))]",
    "transformOrigin": "[var(--transform-origin)]",
    "zIndex": "[calc(var(--demo-popover-z-index) + var(--layer-index, 0))]",
    "&[data-state='open']": {
      "animation": "[ark-reference-popover-scale-fade-in 0.15s ease-in-out]"
    },
    "&[data-state='closed']": {
      "animation": "[ark-reference-popover-scale-fade-out 0.1s ease-in-out]"
    }
  }
})),
"Arrow": cx("ark-reference-popover-Arrow", css({
  "&": {
    "--arrow-background": "var(--demo-bg-popover)",
    "--arrow-shadow-color": "var(--demo-border)"
  }
})),
"ArrowTip": cx("ark-reference-popover-ArrowTip", css({
  "&": {
    "borderTop": "[1px solid var(--demo-border)]",
    "borderLeft": "[1px solid var(--demo-border)]"
  }
})),
"Title": cx("ark-reference-popover-Title", css({
  "&": {
    "margin": "[0]",
    "fontSize": "[15px]",
    "fontWeight": "[600]",
    "lineHeight": "[19px]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"Description": cx("ark-reference-popover-Description", css({
  "&": {
    "margin": "[0]",
    "fontSize": "[14px]",
    "lineHeight": "[1.5]",
    "color": "[var(--demo-neutral-fg-muted)]"
  }
})),
"Body": cx("ark-reference-popover-Body", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[12px]",
    "paddingTop": "[12px]",
    "fontSize": "[14px]"
  }
})),
"CloseTrigger": cx("ark-reference-popover-CloseTrigger", css({
  "&": {
    "position": "[absolute]",
    "top": "[4px]",
    "right": "[4px]",
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "border": "[none]",
    "color": "[var(--demo-neutral-emphasized)]",
    "background": "[transparent]",
    "width": "[1.5rem]",
    "height": "[1.5rem]",
    "& svg": {
      "width": "[1.25rem]",
      "height": "[1.25rem]",
      "flexShrink": "[0]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[-1px]"
    }
  }
})),
"Positioner": cx("ark-reference-popover-Positioner", css({
  "&": {}
})),
} as const;
export default styles;
