// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-collapsible-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.5rem]",
    "width": "[22rem]",
    "maxWidth": "[calc(100vw - 8rem)]"
  }
})),
"Trigger": cx("ark-reference-collapsible-Trigger", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[space-between]",
    "gap": "[0.75rem]",
    "width": "[100%]",
    "padding": "[0.625rem 0.75rem]",
    "margin": "[0]",
    "border": "[1px solid var(--demo-border)]",
    "borderRadius": "[0.5rem]",
    "background": "[transparent]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "lineHeight": "[1.5]",
    "textAlign": "[start]",
    "cursor": "[pointer]",
    "color": "[var(--demo-neutral-fg)]",
    "outline": "[none]",
    "&:hover:not([data-disabled], :disabled)": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[2px]"
    },
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]",
      "cursor": "[not-allowed]"
    }
  }
})),
"Indicator": cx("ark-reference-collapsible-Indicator", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "color": "[var(--demo-neutral-emphasized)]",
    "transition": "[transform 120ms ease]",
    "transformOrigin": "[center]",
    "&[data-state='open']": {
      "transform": "[rotate(90deg)]"
    },
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]"
    }
  }
})),
"Content": cx("ark-reference-collapsible-Content", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.5rem]",
    "overflow": "[hidden]",
    "&[data-state='open']": {
      "animation": "[ark-reference-collapsible-expand-height 120ms ease-out, ark-reference-collapsible-fade-in 120ms ease-out]",
      "&[data-has-collapsed-size]": {
        "animationName": "[ark-reference-collapsible-expand-height]"
      }
    },
    "&[data-state='closed']": {
      "animation": "[ark-reference-collapsible-collapse-height 120ms ease-out, ark-reference-collapsible-fade-out 120ms ease-out]",
      "&[data-has-collapsed-size]": {
        "animationName": "[ark-reference-collapsible-collapse-height]",
        "boxShadow": "[inset 0 -12px 12px -12px rgba(0, 0, 0, 0.5)]"
      }
    }
  }
})),
"Body": cx("ark-reference-collapsible-Body", css({
  "&": {
    "paddingInline": "[0.75rem]",
    "paddingBlock": "[0.625rem]",
    "color": "[var(--demo-neutral-fg)]",
    "lineHeight": "[1.5]",
    "fontSize": "[0.875rem]",
    "& p + p": {
      "marginTop": "[0.5rem]"
    },
    "& code": {
      "fontFamily": "[ui-monospace, monospace]",
      "fontSize": "[0.875rem]",
      "color": "[var(--demo-neutral-fg)]",
      "backgroundColor": "[var(--demo-neutral-subtle)]",
      "padding": "[0.25rem 0.5rem]",
      "borderRadius": "[0.375rem]"
    }
  }
})),
"Nested": cx("ark-reference-collapsible-Nested", css({
  "&": {
    "marginTop": "[0.5rem]",
    "width": "[100%]"
  }
})),
} as const;
export default styles;
