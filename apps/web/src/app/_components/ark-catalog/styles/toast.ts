// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-toast-Root", css({
  "&": {
    "width": "[100%]",
    "minWidth": "[20rem]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.25rem]",
    "alignItems": "[flex-start]",
    "position": "[relative]",
    "paddingBlock": "[1rem]",
    "paddingInlineStart": "[1rem]",
    "paddingInlineEnd": "[2.5rem]",
    "borderRadius": "[0.5rem]",
    "translate": "[var(--x) var(--y)]",
    "scale": "[var(--scale)]",
    "zIndex": "[var(--z-index)]",
    "height": "[var(--height)]",
    "opacity": "[var(--opacity)]",
    "willChange": "[translate, opacity, scale]",
    "transition": "[translate 400ms, scale 400ms, opacity 400ms, height 400ms, box-shadow 200ms]",
    "transitionTimingFunction": "[cubic-bezier(0.21, 1.02, 0.73, 1)]",
    "background": "[var(--demo-bg-popover)]",
    "color": "[var(--demo-neutral-fg)]",
    "--toast-trigger-bg": "var(--demo-neutral-muted)",
    "--toast-accent": "var(--demo-neutral-fg)",
    "&[data-placement^='top']": {
      "boxShadow": "[0 -4px 12px rgba(0, 0, 0, 0.1), 0 0 1px rgba(0, 0, 0, 0.2)]"
    },
    "&[data-placement^='bottom']": {
      "boxShadow": "[0 4px 12px rgba(0, 0, 0, 0.1), 0 0 1px rgba(0, 0, 0, 0.2)]"
    },
    "&[data-state='closed']": {
      "transition": "[translate 400ms, scale 400ms, opacity 200ms]",
      "transitionTimingFunction": "[cubic-bezier(0.06, 0.71, 0.55, 1)]"
    },
    "&[data-type='info']": {
      "--toast-accent": "#2563eb"
    },
    "&[data-type='loading']": {
      "--toast-accent": "var(--demo-neutral-emphasized, #6b7280)"
    },
    "&[data-type='success']": {
      "background": "[#16a34a]",
      "color": "[white]",
      "--toast-accent": "white",
      "--toast-trigger-bg": "rgba(255, 255, 255, 0.15)"
    },
    "&[data-type='error']": {
      "background": "[#dc2626]",
      "color": "[white]",
      "--toast-accent": "white",
      "--toast-trigger-bg": "rgba(255, 255, 255, 0.15)"
    },
    "&[data-type='warning']": {
      "background": "[#ea580c]",
      "color": "[white]",
      "--toast-accent": "white",
      "--toast-trigger-bg": "rgba(255, 255, 255, 0.15)"
    }
  }
})),
"Title": cx("ark-reference-toast-Title", css({
  "&": {
    "fontWeight": "[500]",
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "margin": "[0]",
    "display": "[flex]",
    "alignItems": "[center]",
    "gap": "[0.5rem]"
  }
})),
"Description": cx("ark-reference-toast-Description", css({
  "&": {
    "display": "[inline]",
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "margin": "[0]",
    "opacity": "[0.8]"
  }
})),
"Indicator": cx("ark-reference-toast-Indicator", css({
  "&": {
    "flexShrink": "[0]",
    "width": "[1.25rem]",
    "height": "[1.25rem]",
    "color": "[var(--toast-accent)]",
    "& svg": {
      "width": "[100%]",
      "height": "[100%]"
    },
    "&[data-type='loading']": {
      "animation": "[ark-reference-toast-spin 1s linear infinite]"
    }
  }
})),
"ActionTrigger": cx("ark-reference-toast-ActionTrigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "gap": "[0.375rem]",
    "paddingInline": "[0.625rem]",
    "paddingBlock": "[0.25rem]",
    "marginTop": "[0.5rem]",
    "fontSize": "[0.75rem]",
    "fontWeight": "[500]",
    "fontFamily": "[inherit]",
    "lineHeight": "[1rem]",
    "borderRadius": "[0.25rem]",
    "userSelect": "[none]",
    "whiteSpace": "[nowrap]",
    "cursor": "[pointer]",
    "transition": "[background 150ms, border-color 150ms, color 150ms]",
    "background": "[transparent]",
    "border": "[1px solid var(--demo-border-emphasized, currentColor)]",
    "color": "[inherit]",
    "&:hover": {
      "background": "[var(--toast-trigger-bg)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid currentColor]",
      "outlineOffset": "[2px]"
    }
  }
})),
"CloseTrigger": cx("ark-reference-toast-CloseTrigger", css({
  "&": {
    "position": "[absolute]",
    "top": "[0.25rem]",
    "insetInlineEnd": "[0.25rem]",
    "padding": "[0.25rem]",
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "color": "[inherit]",
    "opacity": "[0.6]",
    "borderRadius": "[0.25rem]",
    "border": "[none]",
    "background": "[transparent]",
    "cursor": "[pointer]",
    "transition": "[background 200ms]",
    "& svg": {
      "width": "[1.25rem]",
      "height": "[1.25rem]",
      "flexShrink": "[0]"
    },
    "&:hover": {
      "opacity": "[1]",
      "background": "[var(--toast-trigger-bg)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid currentColor]",
      "outlineOffset": "[-1px]"
    }
  }
})),
} as const;
export default styles;
