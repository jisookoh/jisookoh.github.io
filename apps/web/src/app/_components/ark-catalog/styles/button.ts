// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-button-Root", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "gap": "[0.5rem]",
    "paddingInline": "[1rem]",
    "minHeight": "[2.5rem]",
    "minWidth": "[2.5rem]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "fontFamily": "[inherit]",
    "lineHeight": "[1.25rem]",
    "borderRadius": "[0.375rem]",
    "userSelect": "[none]",
    "whiteSpace": "[nowrap]",
    "transition": "[background 150ms, border-color 150ms, color 150ms]",
    "& svg": {
      "flexShrink": "[0]",
      "width": "[1em]",
      "height": "[1em]"
    },
    "&:has(> svg:only-child)": {
      "paddingInline": "[0.625rem !important]"
    },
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
    },
    "&[data-variant='surface']": {
      "borderColor": "[var(--demo-border-emphasized)]",
      "color": "[var(--demo-coral-fg)]"
    },
    "&[data-variant='solid']": {
      "background": "[var(--demo-coral-solid)]",
      "borderColor": "[var(--demo-coral-solid)]",
      "color": "[var(--demo-coral-contrast)]",
      "&:hover": {
        "background": "[var(--demo-coral-fg)]",
        "borderColor": "[var(--demo-coral-fg)]"
      },
      "&:focus-visible": {
        "outlineOffset": "[2px]"
      }
    }
  }
})),
"Group": cx("ark-reference-button-Group", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "gap": "[0.5rem]",
    "&[data-attached]": {
      "gap": "[0]",
      "& > :not(:first-child)": {
        "marginLeft": "[-1px]",
        "borderTopLeftRadius": "[0]",
        "borderBottomLeftRadius": "[0]"
      },
      "& > :not(:last-child)": {
        "borderTopRightRadius": "[0]",
        "borderBottomRightRadius": "[0]"
      },
      "& > :first-child": {
        "borderTopRightRadius": "[0]",
        "borderBottomRightRadius": "[0]"
      },
      "& > :last-child": {
        "borderTopLeftRadius": "[0]",
        "borderBottomLeftRadius": "[0]"
      }
    }
  }
})),
} as const;
export default styles;
