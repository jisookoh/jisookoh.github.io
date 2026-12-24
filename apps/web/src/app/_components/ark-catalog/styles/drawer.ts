// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Backdrop": cx("ark-reference-drawer-Backdrop", css({
  "&": {
    "position": "[fixed]",
    "inset": "[0]",
    "backgroundColor": "[var(--demo-backdrop)]",
    "zIndex": "[var(--demo-popover-z-index)]",
    "&[data-state='open']": {
      "animation": "[ark-reference-drawer-fade-in 0.5s cubic-bezier(0.32, 0.72, 0, 1)]"
    },
    "&[data-state='closed']": {
      "animation": "[ark-reference-drawer-fade-out 0.3s cubic-bezier(0.4, 0, 0.2, 1)]"
    }
  }
})),
"Positioner": cx("ark-reference-drawer-Positioner", css({
  "&": {
    "position": "[fixed]",
    "inset": "[0]",
    "display": "[flex]",
    "alignItems": "[flex-end]",
    "justifyContent": "[center]",
    "zIndex": "[var(--demo-popover-z-index)]",
    "&[data-swipe-direction='up']": {
      "alignItems": "[flex-start]"
    },
    "&[data-swipe-direction='left']": {
      "justifyContent": "[flex-start]",
      "alignItems": "[stretch]"
    },
    "&[data-swipe-direction='right']": {
      "justifyContent": "[flex-end]",
      "alignItems": "[stretch]"
    }
  }
})),
"Content": cx("ark-reference-drawer-Content", css({
  "&": {
    "--bleed": "3rem",
    "display": "[flex]",
    "flexDirection": "[column]",
    "position": "[relative]",
    "width": "[100%]",
    "height": "[100%]",
    "maxHeight": "[96svh]",
    "padding": "[0 1.25rem]",
    "borderTopLeftRadius": "[16px]",
    "borderTopRightRadius": "[16px]",
    "background": "[var(--demo-bg-popover)]",
    "boxShadow": "[var(--demo-shadow-xl)]",
    "outline": "[none]",
    "transition": "[transform 0.5s cubic-bezier(0.32, 0.72, 0, 1)]",
    "animationDuration": "[0.5s]",
    "animationTimingFunction": "[cubic-bezier(0.32, 0.72, 0, 1)]",
    "&::after": {
      "content": "['']",
      "position": "[absolute]",
      "insetInline": "[0]",
      "top": "[100%]",
      "height": "[var(--bleed)]",
      "backgroundColor": "[inherit]",
      "pointerEvents": "[none]"
    },
    "&[data-state='open']": {
      "animationName": "[ark-reference-drawer-slide-in-bottom]"
    },
    "&[data-state='closed']": {
      "animation": "[ark-reference-drawer-slide-out-bottom 0.3s cubic-bezier(0.4, 0, 0.2, 1)]"
    },
    "&[data-swipe-direction='up']": {
      "borderRadius": "[0 0 16px 16px]",
      "&::after": {
        "top": "[auto]",
        "bottom": "[100%]"
      },
      "&[data-state='open']": {
        "animationName": "[ark-reference-drawer-slide-in-top]"
      },
      "&[data-state='closed']": {
        "animation": "[ark-reference-drawer-slide-out-top 0.3s cubic-bezier(0.4, 0, 0.2, 1)]"
      }
    },
    "&[data-swipe-direction='left']": {
      "maxHeight": "[none]",
      "maxWidth": "[400px]",
      "borderRadius": "[0 16px 16px 0]",
      "&::after": {
        "insetInline": "[auto]",
        "insetBlock": "[0]",
        "top": "[0]",
        "width": "[var(--bleed)]",
        "height": "[auto]",
        "right": "[100%]"
      },
      "&[data-state='open']": {
        "animationName": "[ark-reference-drawer-slide-in-left]"
      },
      "&[data-state='closed']": {
        "animation": "[ark-reference-drawer-slide-out-left 0.3s cubic-bezier(0.4, 0, 0.2, 1)]"
      }
    },
    "&[data-swipe-direction='right']": {
      "maxHeight": "[none]",
      "maxWidth": "[400px]",
      "borderRadius": "[16px 0 0 16px]",
      "&::after": {
        "insetInline": "[auto]",
        "insetBlock": "[0]",
        "top": "[0]",
        "width": "[var(--bleed)]",
        "height": "[auto]",
        "left": "[100%]"
      },
      "&[data-state='open']": {
        "animationName": "[ark-reference-drawer-slide-in-right]"
      },
      "&[data-state='closed']": {
        "animation": "[ark-reference-drawer-slide-out-right 0.3s cubic-bezier(0.4, 0, 0.2, 1)]"
      }
    }
  }
})),
"Grabber": cx("ark-reference-drawer-Grabber", css({
  "&": {
    "display": "[flex]",
    "justifyContent": "[center]",
    "alignItems": "[center]",
    "flexShrink": "[0]",
    "width": "[100%]",
    "padding": "[20px 0]",
    "cursor": "[grab]",
    "touchAction": "[none]",
    "userSelect": "[none]",
    "&:active": {
      "cursor": "[grabbing]"
    }
  }
})),
"GrabberIndicator": cx("ark-reference-drawer-GrabberIndicator", css({
  "&": {
    "width": "[40px]",
    "height": "[4px]",
    "backgroundColor": "[var(--demo-neutral-muted)]",
    "borderRadius": "[1000px]",
    ".ark-reference-drawer-Grabber:hover &": {
      "backgroundColor": "[var(--demo-neutral-emphasized)]"
    }
  }
})),
"Title": cx("ark-reference-drawer-Title", css({
  "&": {
    "margin": "[0]",
    "fontSize": "[1.125rem]",
    "fontWeight": "[500]",
    "lineHeight": "[1.75rem]",
    "marginBottom": "[0.5rem]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"Description": cx("ark-reference-drawer-Description", css({
  "&": {
    "margin": "[0.25rem 0 0]",
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.5]",
    "color": "[var(--demo-neutral-fg-muted)]"
  }
})),
"Body": cx("ark-reference-drawer-Body", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "flex": "[1]",
    "minHeight": "[0]",
    "gap": "[1rem]",
    "maxWidth": "[28rem]",
    "width": "[100%]",
    "margin": "[0 auto]"
  }
})),
"CloseTrigger": cx("ark-reference-drawer-CloseTrigger", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "position": "[absolute]",
    "top": "[3rem]",
    "right": "[1rem]",
    "width": "[1.75rem]",
    "height": "[1.75rem]",
    "padding": "[0]",
    "border": "[none]",
    "borderRadius": "[4px]",
    "background": "[transparent]",
    "color": "[var(--demo-neutral-emphasized)]",
    "cursor": "[pointer]",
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
"Trigger": cx("ark-reference-drawer-Trigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "height": "[2.5rem]",
    "padding": "[0 1rem]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "borderRadius": "[6px]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "background": "[var(--demo-bg-popover)]",
    "color": "[var(--demo-neutral-fg)]",
    "cursor": "[pointer]",
    "&:hover": {
      "background": "[var(--demo-neutral-subtle)]",
      "borderColor": "[var(--demo-neutral-muted)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[2px]"
    }
  }
})),
"Scrollable": cx("ark-reference-drawer-Scrollable", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.5rem]",
    "flex": "[1]",
    "minHeight": "[0]",
    "overflowY": "[auto]",
    "overscrollBehaviorY": "[contain]",
    "padding": "[0.5rem 0]",
    "&::-webkit-scrollbar": {
      "width": "[6px]"
    },
    "&::-webkit-scrollbar-track": {
      "background": "[transparent]"
    },
    "&::-webkit-scrollbar-thumb": {
      "backgroundColor": "[var(--demo-neutral-muted)]",
      "borderRadius": "[3px]"
    },
    "&::-webkit-scrollbar-thumb:hover": {
      "backgroundColor": "[var(--demo-neutral-emphasized)]"
    }
  }
})),
"ScrollableItem": cx("ark-reference-drawer-ScrollableItem", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "flexShrink": "[0]",
    "height": "[3rem]",
    "padding": "[0 1rem]",
    "background": "[var(--demo-neutral-subtle)]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[8px]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]",
    "&:hover": {
      "background": "[var(--demo-neutral-muted)]"
    }
  }
})),
} as const;
export default styles;
