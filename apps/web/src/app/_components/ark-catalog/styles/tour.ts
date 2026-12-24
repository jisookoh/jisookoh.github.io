// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-tour-Root", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "alignItems": "[flex-start]",
    "gap": "[1rem]",
    "width": "[100%]",
    "maxWidth": "[24rem]"
  }
})),
"Backdrop": cx("ark-reference-tour-Backdrop", css({
  "&": {
    "backgroundColor": "[rgba(0, 0, 0, 0.5)]",
    "zIndex": "[calc(var(--demo-popover-z-index) + var(--tour-layer, 0))]"
  }
})),
"Spotlight": cx("ark-reference-tour-Spotlight", css({
  "&": {
    "borderRadius": "[4px]",
    "zIndex": "[calc(var(--demo-popover-z-index) + var(--tour-layer, 0))]"
  }
})),
"Positioner": cx("ark-reference-tour-Positioner", css({
  "&": {
    "--tour-z-index": "var(--demo-popover-z-index)",
    "zIndex": "[calc(var(--demo-popover-z-index) + var(--tour-layer, 0))]",
    "&[data-type='dialog']": {
      "width": "[100%]",
      "position": "[fixed]",
      "inset": "[0]",
      "margin": "[auto]",
      "display": "[flex]",
      "alignItems": "[center]",
      "justifyContent": "[center]",
      "zIndex": "[calc(var(--demo-popover-z-index) + var(--tour-layer, 0))]"
    },
    "&[data-type='floating']": {
      "position": "[fixed]",
      "zIndex": "[calc(var(--demo-popover-z-index) + var(--tour-layer, 0))]",
      "&[data-placement*='bottom']": {
        "bottom": "[24px]"
      },
      "&[data-placement*='top']": {
        "top": "[24px]"
      },
      "&[data-placement*='end']": {
        "insetInlineEnd": "[24px]"
      },
      "&[data-placement*='start']": {
        "insetInlineStart": "[24px]"
      }
    }
  }
})),
"Content": cx("ark-reference-tour-Content", css({
  "&": {
    "--arrow-background": "var(--demo-bg-popover)",
    "--arrow-size": "10px",
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[4px]",
    "outline": "[0]",
    "padding": "[20px]",
    "width": "[320px]",
    "background": "[var(--demo-bg-popover)]",
    "border": "[1px solid var(--demo-border)]",
    "borderRadius": "[6px]",
    "position": "[relative]",
    "filter": "[drop-shadow(0 4px 12px rgba(0, 0, 0, 0.15))]",
    "zIndex": "[var(--demo-popover-z-index)]",
    "&[data-state='open']": {
      "animation": "[ark-reference-tour-scale-fade-in 0.15s ease-in-out]"
    },
    "&[data-state='closed']": {
      "animation": "[ark-reference-tour-scale-fade-out 0.1s ease-in-out]"
    },
    "&[data-type='dialog']": {
      "width": "[400px]"
    },
    "&[data-type='floating']": {
      "width": "[360px]"
    }
  }
})),
"Arrow": cx("ark-reference-tour-Arrow", css({
  "&": {
    "--arrow-background": "var(--demo-bg-popover)",
    "--arrow-shadow-color": "var(--demo-border)"
  }
})),
"ArrowTip": cx("ark-reference-tour-ArrowTip", css({
  "&": {
    "borderTop": "[1px solid var(--demo-border)]",
    "borderLeft": "[1px solid var(--demo-border)]"
  }
})),
"Title": cx("ark-reference-tour-Title", css({
  "&": {
    "margin": "[0]",
    "fontSize": "[15px]",
    "fontWeight": "[600]",
    "lineHeight": "[1.4]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"Description": cx("ark-reference-tour-Description", css({
  "&": {
    "margin": "[0]",
    "fontSize": "[14px]",
    "lineHeight": "[1.5]",
    "color": "[var(--demo-neutral-fg-muted)]"
  }
})),
"ProgressText": cx("ark-reference-tour-ProgressText", css({
  "&": {
    "fontSize": "[13px]",
    "color": "[var(--demo-neutral-emphasized)]",
    "opacity": "[0.8]"
  }
})),
"CloseTrigger": cx("ark-reference-tour-CloseTrigger", css({
  "&": {
    "position": "[absolute]",
    "top": "[8px]",
    "right": "[8px]",
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "border": "[none]",
    "color": "[var(--demo-neutral-emphasized)]",
    "background": "[transparent]",
    "borderRadius": "[4px]",
    "width": "[1.5rem]",
    "height": "[1.5rem]",
    "cursor": "[pointer]",
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]",
      "flexShrink": "[0]"
    },
    "&:hover": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[-1px]"
    }
  }
})),
"Control": cx("ark-reference-tour-Control", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "gap": "[8px]",
    "marginTop": "[12px]"
  }
})),
"ActionTrigger": cx("ark-reference-tour-ActionTrigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "gap": "[0.5rem]",
    "paddingInline": "[0.875rem]",
    "paddingBlock": "[0.375rem]",
    "fontSize": "[0.8125rem]",
    "fontWeight": "[500]",
    "fontFamily": "[inherit]",
    "lineHeight": "[1.25rem]",
    "borderRadius": "[0.375rem]",
    "cursor": "[pointer]",
    "userSelect": "[none]",
    "whiteSpace": "[nowrap]",
    "transition": "[background 150ms, border-color 150ms, color 150ms]",
    "background": "[transparent]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "color": "[var(--demo-neutral-fg)]",
    "&:hover:not(:disabled)": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[-1px]"
    },
    "&:last-child": {
      "background": "[var(--demo-coral-solid)]",
      "borderColor": "[var(--demo-coral-solid)]",
      "color": "[var(--demo-coral-contrast)]",
      "&:hover:not(:disabled)": {
        "background": "[var(--demo-coral-fg)]",
        "borderColor": "[var(--demo-coral-fg)]"
      }
    }
  }
})),
"ActionButtons": cx("ark-reference-tour-ActionButtons", css({
  "&": {
    "display": "[flex]",
    "gap": "[0.5rem]",
    "flexWrap": "[wrap]"
  }
})),
"Target": cx("ark-reference-tour-Target", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "padding": "[1rem 2rem]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[0.375rem]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]",
    "background": "[var(--demo-bg-popover)]"
  }
})),
"Hint": cx("ark-reference-tour-Hint", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "gap": "[0.5rem]",
    "fontSize": "[0.875rem]",
    "color": "[var(--demo-neutral-emphasized)]",
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]"
    }
  }
})),
"ProgressBar": cx("ark-reference-tour-ProgressBar", css({
  "&": {
    "width": "[100%]",
    "height": "[4px]",
    "background": "[var(--demo-neutral-subtle)]",
    "borderRadius": "[2px]",
    "overflow": "[hidden]",
    "marginBottom": "[8px]"
  }
})),
"ProgressFill": cx("ark-reference-tour-ProgressFill", css({
  "&": {
    "height": "[100%]",
    "background": "[var(--demo-coral-solid)]",
    "transition": "[width 200ms ease-out]"
  }
})),
"ProgressBarBottom": cx("ark-reference-tour-ProgressBarBottom", css({
  "&": {
    "position": "[absolute]",
    "bottom": "[0]",
    "left": "[0]",
    "right": "[0]",
    "height": "[4px]",
    "background": "[var(--demo-neutral-subtle)]",
    "borderRadius": "[0 0 6px 6px]",
    "overflow": "[hidden]"
  }
})),
"EventLog": cx("ark-reference-tour-EventLog", css({
  "&": {
    "alignSelf": "[stretch]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.25rem]",
    "padding": "[0.75rem]",
    "border": "[1px solid var(--demo-border)]",
    "borderRadius": "[0.375rem]",
    "fontSize": "[0.8125rem]",
    "fontFamily": "[monospace]",
    "background": "[var(--demo-neutral-subtle)]",
    "height": "[120px]",
    "overflowY": "[auto]"
  }
})),
"EventLogItem": cx("ark-reference-tour-EventLogItem", css({
  "&": {
    "color": "[var(--demo-neutral-emphasized)]"
  }
})),
"Form": cx("ark-reference-tour-Form", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[1rem]",
    "padding": "[1rem]",
    "border": "[1px solid var(--demo-border)]",
    "borderRadius": "[0.5rem]",
    "background": "[var(--demo-bg-popover)]",
    "maxWidth": "[320px]"
  }
})),
"FormField": cx("ark-reference-tour-FormField", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.25rem]",
    "& label": {
      "fontSize": "[0.875rem]",
      "fontWeight": "[500]",
      "color": "[var(--demo-neutral-fg)]"
    }
  }
})),
"FormFieldInline": cx("ark-reference-tour-FormFieldInline", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "gap": "[0.5rem]",
    "& label": {
      "fontSize": "[0.875rem]",
      "color": "[var(--demo-neutral-emphasized)]"
    }
  }
})),
"Input": cx("ark-reference-tour-Input", css({
  "&": {
    "padding": "[0.5rem 0.75rem]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[0.375rem]",
    "fontSize": "[0.875rem]",
    "background": "[var(--demo-bg)]",
    "color": "[var(--demo-neutral-fg)]",
    "&::placeholder": {
      "color": "[var(--demo-neutral-emphasized)]",
      "opacity": "[0.6]"
    },
    "&:focus": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[-1px]"
    }
  }
})),
"Checkbox": cx("ark-reference-tour-Checkbox", css({
  "&": {
    "width": "[1rem]",
    "height": "[1rem]",
    "accentColor": "[var(--demo-coral-solid)]"
  }
})),
"List": cx("ark-reference-tour-List", css({
  "&": {
    "alignSelf": "[stretch]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.5rem]"
  }
})),
"ListItem": cx("ark-reference-tour-ListItem", css({
  "&": {
    "padding": "[0.75rem 1rem]",
    "border": "[1px solid var(--demo-border)]",
    "borderRadius": "[0.375rem]",
    "fontSize": "[0.875rem]",
    "color": "[var(--demo-neutral-fg)]",
    "background": "[var(--demo-bg-popover)]",
    "&[data-item='new']": {
      "borderColor": "[var(--demo-coral-solid)]",
      "background": "[var(--demo-coral-subtle)]"
    }
  }
})),
} as const;
export default styles;
