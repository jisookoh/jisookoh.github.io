// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Trigger": cx("ark-reference-tooltip-Trigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "gap": "[0.5rem]",
    "paddingInline": "[1rem]",
    "paddingBlock": "[0.5rem]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "fontFamily": "[inherit]",
    "lineHeight": "[1.25rem]",
    "borderRadius": "[0.375rem]",
    "userSelect": "[none]",
    "whiteSpace": "[nowrap]",
    "transition": "[background 150ms, border-color 150ms, color 150ms]",
    "background": "[transparent]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "color": "[var(--demo-neutral-fg)]",
    "&:is(:hover, [aria-expanded='true']):not(:disabled, [data-disabled])": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[-1px]"
    },
    "&:is(:disabled, [data-disabled])": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]"
    }
  }
})),
"Content": cx("ark-reference-tooltip-Content", css({
  "&": {
    "--arrow-background": "var(--demo-bg-popover)",
    "--arrow-size": "10px",
    "position": "[relative]",
    "background": "[var(--demo-bg-popover)]",
    "color": "[var(--fg-inverted)]",
    "paddingInline": "[0.625rem]",
    "paddingBlock": "[0.25rem]",
    "borderRadius": "[0.25rem]",
    "border": "[1px solid var(--demo-border-muted)]",
    "fontWeight": "[500]",
    "fontSize": "[0.75rem]",
    "lineHeight": "[1.25rem]",
    "boxShadow": "[var(--demo-shadow-md)]",
    "maxWidth": "[20rem]",
    "zIndex": "[calc(var(--demo-popover-z-index) + var(--layer-index, 0))]",
    "transformOrigin": "[var(--transform-origin)]",
    "&[data-state='open']": {
      "animation": "[ark-reference-tooltip-scale-fade-in 0.15s ease-out]"
    },
    "&[data-state='closed']": {
      "animation": "[ark-reference-tooltip-scale-fade-out 0.1s ease-in]"
    }
  }
})),
"ArrowTip": cx("ark-reference-tooltip-ArrowTip", css({
  "&": {
    "borderTop": "[1px solid var(--demo-border-muted)]",
    "borderLeft": "[1px solid var(--demo-border-muted)]"
  }
})),
"Toolbar": cx("ark-reference-tooltip-Toolbar", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "gap": "[0.25rem]",
    "padding": "[0.25rem]",
    "border": "[1px solid var(--demo-border)]",
    "borderRadius": "[0.5rem]",
    "background": "[var(--demo-bg-popover)]"
  }
})),
"ToolbarButton": cx("ark-reference-tooltip-ToolbarButton", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "width": "[2.25rem]",
    "height": "[2.25rem]",
    "border": "[none]",
    "borderRadius": "[0.375rem]",
    "background": "[transparent]",
    "color": "[var(--demo-neutral-fg)]",
    "cursor": "[pointer]",
    "transition": "[background 150ms]",
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]"
    },
    "&:hover": {
      "background": "[var(--demo-neutral-subtle)]"
    }
  }
})),
"Shortcut": cx("ark-reference-tooltip-Shortcut", css({
  "&": {
    "color": "[var(--demo-neutral-emphasized)]",
    "fontSize": "[0.6875rem]"
  }
})),
"Arrow": cx("ark-reference-tooltip-Arrow", css({
  "&": {}
})),
} as const;
export default styles;
