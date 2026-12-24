// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Frame": cx("ark-reference-navigation-menu-viewport-Frame", css({
  "&": {
    "--arrow-size": "12px",
    "--indicator-size": "10px",
    "--duration": "0.3s",
    "--easing": "cubic-bezier(0.22, 1, 0.36, 1)",
    "width": "[100%]",
    "minHeight": "[22rem]",
    "display": "[flex]",
    "justifyContent": "[center]",
    "alignItems": "[flex-start]",
    "paddingTop": "[2.5rem]"
  }
})),
"Root": cx("ark-reference-navigation-menu-viewport-Root", css({
  "&": {
    "position": "[relative]",
    "width": "[max-content]"
  }
})),
"List": cx("ark-reference-navigation-menu-viewport-List", css({
  "&": {
    "all": "[unset]",
    "listStyle": "[none]",
    "display": "[flex]",
    "gap": "[0.25rem]",
    "position": "[relative]"
  }
})),
"Item": cx("ark-reference-navigation-menu-viewport-Item", css({
  "&": {
    "position": "[static]"
  }
})),
"Trigger": cx("ark-reference-navigation-menu-viewport-Trigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "gap": "[0.25rem]",
    "paddingInline": "[1rem]",
    "paddingBlock": "[0.5rem]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "fontFamily": "[inherit]",
    "lineHeight": "[1.25rem]",
    "borderRadius": "[0.375rem]",
    "userSelect": "[none]",
    "whiteSpace": "[nowrap]",
    "transition": "[background 150ms, color 150ms]",
    "background": "[transparent]",
    "border": "[none]",
    "color": "[var(--demo-neutral-fg)]",
    "cursor": "[pointer]",
    "&:is(:hover, [data-state='open']):not(:disabled, [data-disabled])": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[-1px]"
    }
  }
})),
"TriggerIcon": cx("ark-reference-navigation-menu-viewport-TriggerIcon", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]",
      "transition": "[rotate var(--duration) var(--easing)]"
    },
    "&:is([data-state='open'] > *) svg": {
      "rotate": "[-180deg]"
    }
  }
})),
"Link": cx("ark-reference-navigation-menu-viewport-Link", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "paddingInline": "[1rem]",
    "paddingBlock": "[0.5rem]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "fontFamily": "[inherit]",
    "lineHeight": "[1.25rem]",
    "borderRadius": "[0.375rem]",
    "userSelect": "[none]",
    "whiteSpace": "[nowrap]",
    "background": "[transparent]",
    "color": "[var(--demo-neutral-fg)]",
    "textDecoration": "[none]",
    "&:hover:not([data-disabled])": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[-1px]"
    }
  }
})),
"Indicator": cx("ark-reference-navigation-menu-viewport-Indicator", css({
  "&": {
    "display": "[flex]",
    "justifyContent": "[center]",
    "position": "[absolute]",
    "zIndex": "[1]",
    "height": "[var(--indicator-size)]",
    "bottom": "[calc(var(--indicator-size) * -1)]",
    "left": "[0]",
    "width": "[var(--trigger-width)]",
    "translate": "[var(--trigger-x) 0]",
    "transition": "[translate var(--duration) var(--easing), width var(--duration) var(--easing)]",
    "&[data-state='open']": {
      "animation": "[ark-reference-navigation-menu-viewport-fade-in 200ms ease]"
    },
    "&[data-state='closed']": {
      "animation": "[ark-reference-navigation-menu-viewport-fade-out 150ms ease]"
    }
  }
})),
"Arrow": cx("ark-reference-navigation-menu-viewport-Arrow", css({
  "&": {
    "position": "[relative]",
    "top": "[3px]",
    "width": "[var(--arrow-size)]",
    "height": "[var(--arrow-size)]",
    "backgroundColor": "[var(--demo-bg-popover)]",
    "rotate": "[45deg]",
    "borderRadius": "[3px 0 0 0]",
    "borderTop": "[1px solid var(--demo-border-emphasized)]",
    "borderLeft": "[1px solid var(--demo-border-emphasized)]"
  }
})),
"ViewportPositioner": cx("ark-reference-navigation-menu-viewport-ViewportPositioner", css({
  "&": {
    "position": "[absolute]",
    "top": "[100%]",
    "left": "[0]",
    "width": "[100%]",
    "display": "[flex]",
    "justifyContent": "[center]",
    "pointerEvents": "[none]"
  }
})),
"Viewport": cx("ark-reference-navigation-menu-viewport-Viewport", css({
  "&": {
    "position": "[relative]",
    "flex": "[none]",
    "pointerEvents": "[auto]",
    "boxSizing": "[border-box]",
    "marginTop": "[var(--indicator-size)]",
    "overflow": "[hidden]",
    "background": "[var(--demo-bg-popover)]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[0.5rem]",
    "boxShadow": "[var(--demo-shadow-2xl)]",
    "width": "[var(--viewport-width)]",
    "height": "[var(--viewport-height)]",
    "transformOrigin": "[top center]",
    "transition": "[width var(--duration) var(--easing), height var(--duration) var(--easing)]",
    "&[data-state='open']": {
      "animation": "[ark-reference-navigation-menu-viewport-scale-in 200ms var(--easing)]"
    },
    "&[data-state='closed']": {
      "animation": "[ark-reference-navigation-menu-viewport-scale-out 150ms ease]"
    }
  }
})),
"Content": cx("ark-reference-navigation-menu-viewport-Content", css({
  "&": {
    "position": "[absolute]",
    "top": "[0]",
    "left": "[0]",
    "padding": "[1.25rem 1.125rem 1rem]",
    "willChange": "[transform, opacity]",
    "transition": "[opacity calc(var(--duration) * 0.5) ease, transform var(--duration) var(--easing)]",
    "&[data-motion='from-start']": {
      "animation": "[ark-reference-navigation-menu-viewport-from-left 250ms var(--easing)]"
    },
    "&[data-motion='from-end']": {
      "animation": "[ark-reference-navigation-menu-viewport-from-right 250ms var(--easing)]"
    },
    "&[data-motion='to-start']": {
      "animation": "[ark-reference-navigation-menu-viewport-to-left 250ms var(--easing)]"
    },
    "&[data-motion='to-end']": {
      "animation": "[ark-reference-navigation-menu-viewport-to-right 250ms var(--easing)]"
    }
  }
})),
"MenuColumns": cx("ark-reference-navigation-menu-viewport-MenuColumns", css({
  "&": {
    "display": "[grid]",
    "gridTemplateColumns": "[repeat(2, max-content)]",
    "gap": "[0.25rem 2.5rem]"
  }
})),
"MenuSection": cx("ark-reference-navigation-menu-viewport-MenuSection", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "alignItems": "[stretch]",
    "width": "[max-content]"
  },
  "&[data-single]": {
    "minWidth": "[15rem]"
  }
})),
"MenuLabel": cx("ark-reference-navigation-menu-viewport-MenuLabel", css({
  "&": {
    "paddingInline": "[0.6rem]",
    "paddingBottom": "[0.45rem]",
    "fontSize": "[0.6875rem]",
    "fontWeight": "[500]",
    "letterSpacing": "[0.06em]",
    "textTransform": "[uppercase]",
    "color": "[var(--demo-neutral-fg-muted)]"
  }
})),
"LinkCard": cx("ark-reference-navigation-menu-viewport-LinkCard", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[row]",
    "alignItems": "[flex-start]",
    "gap": "[0.625rem]",
    "minWidth": "[0]",
    "padding": "[0.45rem 0.6rem]",
    "borderRadius": "[0.375rem]",
    "textDecoration": "[none]",
    "color": "[inherit]",
    "outline": "[none]",
    "&:is(:hover, [data-highlighted], :focus-visible)": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[-1px]"
    }
  }
})),
"LinkIcon": cx("ark-reference-navigation-menu-viewport-LinkIcon", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "flexShrink": "[0]",
    "marginTop": "[0.125rem]",
    "color": "[var(--demo-coral-fg)]",
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]"
    }
  }
})),
"LinkCopy": cx("ark-reference-navigation-menu-viewport-LinkCopy", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.1rem]",
    "minWidth": "[0]"
  }
})),
"LinkTitle": cx("ark-reference-navigation-menu-viewport-LinkTitle", css({
  "&": {
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "lineHeight": "[1.25rem]",
    "color": "[var(--demo-coral-fg)]"
  }
})),
"LinkDescription": cx("ark-reference-navigation-menu-viewport-LinkDescription", css({
  "&": {
    "fontSize": "[0.8125rem]",
    "lineHeight": "[1.25rem]",
    "color": "[var(--demo-neutral-fg-muted)]",
    "whiteSpace": "[nowrap]"
  }
})),
} as const;
export default styles;
