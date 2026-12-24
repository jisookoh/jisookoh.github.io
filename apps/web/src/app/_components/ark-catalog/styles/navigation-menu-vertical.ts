// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-navigation-menu-vertical-Root", css({
  "&": {
    "position": "[relative]",
    "display": "[flex]",
    "justifyContent": "[center]",
    "width": "[max-content]",
    "marginInline": "[auto]",
    "minHeight": "[18rem]",
    "paddingTop": "[1.5rem]"
  }
})),
"List": cx("ark-reference-navigation-menu-vertical-List", css({
  "&": {
    "all": "[unset]",
    "listStyle": "[none]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.25rem]",
    "position": "[relative]",
    "width": "[11rem]"
  }
})),
"Item": cx("ark-reference-navigation-menu-vertical-Item", css({
  "&": {
    "position": "[relative]"
  }
})),
"Trigger": cx("ark-reference-navigation-menu-vertical-Trigger", css({
  "&": {
    "display": "[flex]",
    "width": "[100%]",
    "alignItems": "[center]",
    "justifyContent": "[space-between]",
    "gap": "[0.25rem]",
    "paddingInline": "[0.75rem]",
    "paddingBlock": "[0.5rem]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "fontFamily": "[inherit]",
    "lineHeight": "[1.25rem]",
    "borderRadius": "[0.375rem]",
    "textAlign": "[start]",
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
"TriggerIcon": cx("ark-reference-navigation-menu-vertical-TriggerIcon", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "color": "[var(--demo-neutral-fg-muted)]",
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]"
    }
  }
})),
"Link": cx("ark-reference-navigation-menu-vertical-Link", css({
  "&": {
    "display": "[flex]",
    "width": "[100%]",
    "boxSizing": "[border-box]",
    "alignItems": "[center]",
    "paddingInline": "[0.75rem]",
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
    },
    "&[data-current]": {
      "color": "[var(--demo-coral-fg)]"
    }
  }
})),
"Content": cx("ark-reference-navigation-menu-vertical-Content", css({
  "&": {
    "position": "[absolute]",
    "top": "[0]",
    "left": "[100%]",
    "marginLeft": "[0.5rem]",
    "width": "[max-content]",
    "minWidth": "[12rem]",
    "padding": "[0.5rem]",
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
      "left": "[auto]",
      "right": "[100%]",
      "marginLeft": "[0]",
      "marginRight": "[0.5rem]",
      "transformOrigin": "[top right]"
    },
    "&[data-state='open']": {
      "animation": "[ark-reference-navigation-menu-vertical-scale-in 0.2s ease-out]"
    },
    "&[data-state='closed']": {
      "animation": "[ark-reference-navigation-menu-vertical-scale-out 0.15s ease-in]"
    }
  }
})),
"ContentLink": cx("ark-reference-navigation-menu-vertical-ContentLink", css({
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
    "&:hover, &:focus-visible": {
      "background": "[var(--demo-neutral-subtle)]"
    }
  }
})),
} as const;
export default styles;
