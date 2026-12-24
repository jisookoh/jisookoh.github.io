// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-accordion-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "--px": "0.5rem",
    "--py": "0.625rem",
    "display": "[flex]",
    "&[data-orientation='horizontal']": {
      "flexDirection": "[row]",
      "height": "[20rem]",
      "maxHeight": "[calc(100vh - 8rem)]"
    },
    "&[data-orientation='vertical']": {
      "flexDirection": "[column]",
      "width": "[24rem]",
      "maxWidth": "[calc(100vw - 8rem)]"
    }
  }
})),
"Item": cx("ark-reference-accordion-Item", css({
  "&": {
    "overflowAnchor": "[none]",
    "&[data-orientation='vertical']": {
      "display": "[block]",
      "borderBottom": "[1px solid var(--demo-border)]"
    },
    "&[data-orientation='horizontal']": {
      "display": "[flex]",
      "borderInlineEnd": "[1px solid var(--demo-border)]"
    }
  }
})),
"ItemTrigger": cx("ark-reference-accordion-ItemTrigger", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[space-between]",
    "gap": "[0.75rem]",
    "paddingInline": "[var(--px)]",
    "margin": "[0]",
    "border": "[none]",
    "background": "[transparent]",
    "fontSize": "[1rem]",
    "fontWeight": "[600]",
    "lineHeight": "[1.5]",
    "textAlign": "[start]",
    "outline": "[none]",
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]"
    },
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]"
    },
    "&[data-orientation='vertical']": {
      "width": "[100%]",
      "minHeight": "[2.5rem]"
    },
    "&[data-orientation='horizontal']": {
      "height": "[100%]",
      "minWidth": "[2.5rem]",
      "writingMode": "[sideways-lr]"
    }
  }
})),
"ItemIndicator": cx("ark-reference-accordion-ItemIndicator", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "transition": "[rotate 200ms ease]",
    "transformOrigin": "[center]",
    "&[data-state='open']": {
      "rotate": "[180deg]"
    },
    "& svg": {
      "width": "[1.2em]",
      "height": "[1.2em]"
    },
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]"
  }
})),
"ItemContent": cx("ark-reference-accordion-ItemContent", css({
  "&": {
    "overflow": "[hidden]",
    "borderRadius": "[0.5rem]",
    "&[data-state='open']": {
      "animationDuration": "[200ms]",
      "animationTimingFunction": "[ease-out]",
      "&[data-orientation='vertical']": {
        "animationName": "[ark-reference-accordion-expand-height, ark-reference-accordion-fade-in]"
      },
      "&[data-orientation='horizontal']": {
        "animationName": "[ark-reference-accordion-expand-width, ark-reference-accordion-fade-in]",
        "willChange": "[width]"
      }
    },
    "&[data-state='closed']": {
      "animationDuration": "[200ms]",
      "animationTimingFunction": "[ease-out]",
      "&[data-orientation='vertical']": {
        "animationName": "[ark-reference-accordion-collapse-height, ark-reference-accordion-fade-out]"
      },
      "&[data-orientation='horizontal']": {
        "animationName": "[ark-reference-accordion-collapse-width, ark-reference-accordion-fade-out]",
        "willChange": "[width]"
      }
    },
    "&[data-orientation='horizontal'] > *": {
      "whiteSpace": "[nowrap]"
    }
  }
})),
"ItemBody": cx("ark-reference-accordion-ItemBody", css({
  "&": {
    "paddingInline": "[var(--px)]",
    "paddingBottom": "[var(--py)]",
    "color": "[var(--demo-neutral-fg)]",
    "lineHeight": "[1.5]"
  }
})),
"Centered": cx("ark-reference-accordion-Centered", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "padding": "[20px]",
    "textAlign": "[center]",
    "backgroundColor": "[var(--demo-neutral-subtle)]",
    "height": "[100%]",
    "width": "[100%]"
  }
})),
"Output": cx("ark-reference-accordion-Output", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.5rem]",
    "border": "[1px solid var(--demo-border)]",
    "padding": "[0.5rem]",
    "marginBottom": "[1rem]"
  }
})),
} as const;
export default styles;
