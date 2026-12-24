// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Backdrop": cx("ark-reference-dialog-Backdrop", css({
  "&": {
    "position": "[fixed]",
    "inset": "[0]",
    "backgroundColor": "[var(--demo-backdrop)]",
    "zIndex": "[calc(var(--demo-popover-z-index) + var(--layer-index, 0))]",
    "&[data-state='open']": {
      "animation": "[ark-reference-dialog-fade-in 0.15s ease-out]"
    },
    "&[data-state='closed']": {
      "animation": "[ark-reference-dialog-fade-out 0.1s ease-in]"
    }
  }
})),
"Positioner": cx("ark-reference-dialog-Positioner", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "position": "[fixed]",
    "inset": "[0]",
    "zIndex": "[calc(var(--demo-popover-z-index) + var(--layer-index, 0))]",
    "overscrollBehaviorY": "[none]",
    "scrollbarGutter": "[stable both-edges]"
  }
})),
"Content": cx("ark-reference-dialog-Content", css({
  "&": {
    "--px": "1.5rem",
    "display": "[flex]",
    "flexDirection": "[column]",
    "alignItems": "[flex-start]",
    "position": "[relative]",
    "width": "[24rem]",
    "maxWidth": "[calc(100vw - 2rem)]",
    "maxHeight": "[calc(100vh - 2rem)]",
    "padding": "[var(--px)]",
    "borderRadius": "[8px]",
    "border": "[1px solid var(--demo-border)]",
    "background": "[var(--demo-bg-popover)]",
    "boxShadow": "[var(--demo-shadow-xl)]",
    "zIndex": "[calc(var(--demo-popover-z-index) + var(--layer-index, 0))]",
    "outline": "[0]",
    "transition": "[transform 0.1s ease-in-out]",
    "translate": "[calc(-1 * var(--scrollbar-width, 0px) / 2) 0]",
    "&[data-has-nested]": {
      "transform": "[scale(calc(1 - var(--nested-layer-count) * 0.05))]"
    },
    "&[data-state='open']": {
      "animation": "[ark-reference-dialog-scale-fade-in 0.15s ease-out]"
    },
    "&[data-state='closed']": {
      "animation": "[ark-reference-dialog-scale-fade-out 0.1s ease-in]"
    }
  }
})),
"Title": cx("ark-reference-dialog-Title", css({
  "&": {
    "margin": "[0]",
    "fontSize": "[1.125rem]",
    "fontWeight": "[600]",
    "lineHeight": "[1.75rem]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"Description": cx("ark-reference-dialog-Description", css({
  "&": {
    "margin": "[0.25rem 0 0]",
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.5]",
    "color": "[var(--demo-neutral-fg-muted)]"
  }
})),
"Body": cx("ark-reference-dialog-Body", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "alignItems": "[flex-start]",
    "width": "[100%]",
    "gap": "[0.75rem]",
    "marginTop": "[1.25rem]"
  }
})),
"CloseTrigger": cx("ark-reference-dialog-CloseTrigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "position": "[absolute]",
    "top": "[0.75rem]",
    "right": "[0.75rem]",
    "width": "[1.75rem]",
    "height": "[1.75rem]",
    "padding": "[0]",
    "border": "[none]",
    "borderRadius": "[4px]",
    "background": "[transparent]",
    "color": "[var(--demo-neutral-emphasized)]",
    "transition": "[background-color 0.15s ease]",
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]"
    },
    "&:hover": {
      "background": "[var(--demo-neutral-muted)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[-1px]"
    }
  }
})),
"Actions": cx("ark-reference-dialog-Actions", css({
  "&": {
    "display": "[flex]",
    "justifyContent": "[flex-end]",
    "gap": "[0.75rem]",
    "marginTop": "[1.5rem]"
  }
})),
"ScrollContainer": cx("ark-reference-dialog-ScrollContainer", css({
  "&": {
    "flex": "[1]",
    "minHeight": "[0]",
    "margin": "[1rem calc(-1 * var(--px)) 0]",
    "padding": "[0 var(--px)]",
    "overflowY": "[auto]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[1rem]",
    "scrollbarWidth": "[thin]",
    "scrollbarColor": "[var(--demo-neutral-solid) transparent]",
    "&::-webkit-scrollbar": {
      "width": "[8px]",
      "height": "[8px]"
    },
    "&::-webkit-scrollbar-track": {
      "background": "[transparent]"
    },
    "&::-webkit-scrollbar-thumb": {
      "backgroundColor": "[var(--demo-neutral-solid)]",
      "borderRadius": "[4px]",
      "&:hover": {
        "backgroundColor": "[var(--demo-neutral-emphasized)]"
      }
    }
  }
})),
"ScrollSection": cx("ark-reference-dialog-ScrollSection", css({
  "&": {
    "& h3": {
      "margin": "[0 0 0.25rem]",
      "fontSize": "[0.875rem]",
      "fontWeight": "[600]",
      "color": "[var(--demo-neutral-fg)]"
    },
    "& p": {
      "margin": "[0]",
      "fontSize": "[0.875rem]",
      "lineHeight": "[1.5]",
      "color": "[var(--demo-neutral-fg-muted)]"
    }
  }
})),
"OutsideScrollPositioner": cx("ark-reference-dialog-OutsideScrollPositioner", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[flex-start]",
    "justifyContent": "[center]",
    "position": "[fixed]",
    "inset": "[0]",
    "zIndex": "[calc(var(--demo-popover-z-index) + var(--layer-index, 0))]",
    "overflowY": "[auto]",
    "overscrollBehaviorY": "[contain]",
    "pointerEvents": "[auto]"
  }
})),
} as const;
export default styles;
