// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-navigation-menu-Root", css({
  "&": {
    "position": "[relative]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "alignItems": "[center]",
    "gap": "[1rem]",
    "width": "[max-content]",
    "marginInline": "[auto]",
    "minHeight": "[20rem]",
    "paddingTop": "[2.5rem]"
  }
})),
"List": cx("ark-reference-navigation-menu-List", css({
  "&": {
    "all": "[unset]",
    "listStyle": "[none]",
    "display": "[flex]",
    "gap": "[0.25rem]",
    "position": "[relative]",
    "&[data-orientation='vertical']": {
      "flexDirection": "[column]"
    }
  },
  "&:has(> .ark-reference-navigation-menu-Indicator) .ark-reference-navigation-menu-Item": {
    "position": "[static]"
  },
  "&:has(> .ark-reference-navigation-menu-Indicator) .ark-reference-navigation-menu-Content[data-state='closed']": {
    "animation": "[none]"
  }
})),
"Item": cx("ark-reference-navigation-menu-Item", css({
  "&": {
    "position": "[relative]"
  }
})),
"Trigger": cx("ark-reference-navigation-menu-Trigger", css({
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
    "transition": "[background 150ms, border-color 150ms, color 150ms]",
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
    },
    "&:is(:disabled, [data-disabled])": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]",
      "cursor": "[not-allowed]"
    }
  }
})),
"TriggerIcon": cx("ark-reference-navigation-menu-TriggerIcon", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]",
      "transition": "[rotate 200ms ease]"
    },
    "&:is([data-state='open'] > *) svg": {
      "rotate": "[-180deg]"
    }
  }
})),
"Link": cx("ark-reference-navigation-menu-Link", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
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
    "transition": "[background 150ms, color 150ms]",
    "background": "[transparent]",
    "color": "[var(--demo-neutral-fg)]",
    "textDecoration": "[none]",
    "&:hover:not([data-disabled])": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[-1px]"
    },
    "&[data-current]": {
      "color": "[var(--demo-coral-fg)]"
    },
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]",
      "cursor": "[not-allowed]"
    }
  }
})),
"Indicator": cx("ark-reference-navigation-menu-Indicator", css({
  "&": {
    "bottom": "[0]",
    "left": "[0]",
    "height": "[2px]",
    "borderRadius": "[1px]",
    "background": "[var(--demo-coral-solid)]",
    "width": "[calc(var(--trigger-width) - 1.5rem)]",
    "translate": "[calc(var(--trigger-x) + 0.75rem) 0]",
    "transition": "[translate 200ms ease, width 200ms ease]",
    "&[data-state='open']": {
      "animation": "[ark-reference-navigation-menu-fade-in 0.2s ease-out]"
    }
  }
})),
"Content": cx("ark-reference-navigation-menu-Content", css({
  "&": {
    "position": "[absolute]",
    "top": "[100%]",
    "left": "[0]",
    "width": "[max-content]",
    "maxWidth": "[min(40rem, calc(100vw - 3rem))]",
    "marginTop": "[0.5rem]",
    "padding": "[1.25rem 1.125rem 1rem]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.125rem]",
    "background": "[var(--demo-bg-popover)]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[0.5rem]",
    "boxShadow": "[var(--demo-shadow-2xl)]",
    "zIndex": "[var(--demo-popover-z-index)]",
    "transformOrigin": "[top left]",
    "outline": "[none]",
    "&[dir='rtl']": {
      "left": "[unset]",
      "right": "[0]",
      "transformOrigin": "[top right]"
    },
    "&[data-state='open']": {
      "animation": "[ark-reference-navigation-menu-scale-in 0.2s ease-out]"
    },
    "&[data-state='closed']": {
      "animation": "[ark-reference-navigation-menu-scale-out 0.15s ease-in]"
    }
  }
})),
"ContentLink": cx("ark-reference-navigation-menu-ContentLink", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "gap": "[0.5rem]",
    "minHeight": "[2rem]",
    "paddingInline": "[0.725rem]",
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "borderRadius": "[0.25rem]",
    "userSelect": "[none]",
    "outline": "[none]",
    "color": "[inherit]",
    "textDecoration": "[none]",
    "&[data-highlighted]": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&:focus-visible": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&[data-disabled]": {
      "color": "[var(--demo-neutral-emphasized)]",
      "opacity": "[0.5]"
    }
  }
})),
"MenuColumns": cx("ark-reference-navigation-menu-MenuColumns", css({
  "&": {
    "display": "[grid]",
    "gridTemplateColumns": "[repeat(2, max-content)]",
    "gap": "[0.25rem 2.5rem]",
    "@media (max-width: 500px)": {
      "gridTemplateColumns": "[max-content]"
    }
  }
})),
"MenuSection": cx("ark-reference-navigation-menu-MenuSection", css({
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
"MenuLabel": cx("ark-reference-navigation-menu-MenuLabel", css({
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
"LinkCard": cx("ark-reference-navigation-menu-LinkCard", css({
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
    },
    "&[data-disabled]": {
      "color": "[var(--demo-neutral-emphasized)]",
      "opacity": "[0.5]"
    }
  }
})),
"LinkIcon": cx("ark-reference-navigation-menu-LinkIcon", css({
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
"LinkCopy": cx("ark-reference-navigation-menu-LinkCopy", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.1rem]",
    "minWidth": "[0]"
  }
})),
"LinkTitle": cx("ark-reference-navigation-menu-LinkTitle", css({
  "&": {
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "lineHeight": "[1.25rem]",
    "color": "[var(--demo-coral-fg)]"
  }
})),
"LinkDescription": cx("ark-reference-navigation-menu-LinkDescription", css({
  "&": {
    "fontSize": "[0.8125rem]",
    "lineHeight": "[1.25rem]",
    "color": "[var(--demo-neutral-fg-muted)]",
    "whiteSpace": "[nowrap]"
  }
})),
} as const;
export default styles;
