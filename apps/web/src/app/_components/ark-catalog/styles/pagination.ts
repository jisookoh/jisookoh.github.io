// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-pagination-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[1rem]",
    "alignItems": "[flex-start]",
    "maxWidth": "[40rem]"
  }
})),
"Controls": cx("ark-reference-pagination-Controls", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "gap": "[0.25rem]"
  }
})),
"Item": cx("ark-reference-pagination-Item", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "minWidth": "[2.25rem]",
    "height": "[2.25rem]",
    "paddingInline": "[0.5rem]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "fontFamily": "[inherit]",
    "borderRadius": "[0.375rem]",
    "userSelect": "[none]",
    "background": "[transparent]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "color": "[var(--demo-neutral-fg)]",
    "&:hover:not(:disabled, [data-disabled], [data-selected])": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[-1px]"
    },
    "&[data-selected]": {
      "background": "[var(--demo-coral-solid)]",
      "borderColor": "[var(--demo-coral-solid)]",
      "color": "[var(--demo-coral-contrast)]",
      "&:hover": {
        "background": "[var(--demo-coral-emphasized)]",
        "borderColor": "[var(--demo-coral-emphasized)]"
      }
    },
    "&:is(:disabled, [data-disabled])": {
      "opacity": "[0.5]"
    }
  }
})),
"Trigger": cx("ark-reference-pagination-Trigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "minWidth": "[2.25rem]",
    "height": "[2.25rem]",
    "paddingInline": "[0.5rem]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "fontFamily": "[inherit]",
    "borderRadius": "[0.375rem]",
    "userSelect": "[none]",
    "background": "[transparent]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "color": "[var(--demo-neutral-fg)]",
    "transition": "[background 150ms, border-color 150ms, color 150ms]",
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]"
    },
    "&:hover:not(:disabled, [data-disabled])": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[-1px]"
    },
    "&:is(:disabled, [data-disabled])": {
      "opacity": "[0.5]"
    }
  }
})),
"Ellipsis": cx("ark-reference-pagination-Ellipsis", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "minWidth": "[2.25rem]",
    "height": "[2.25rem]",
    "fontSize": "[0.875rem]",
    "color": "[var(--demo-neutral-emphasized)]",
    "userSelect": "[none]"
  }
})),
"Text": cx("ark-reference-pagination-Text", css({
  "&": {
    "fontSize": "[0.875rem]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"PageSizeSelect": cx("ark-reference-pagination-PageSizeSelect", css({
  "&": {
    "height": "[2.25rem]",
    "paddingInline": "[0.5rem]",
    "fontSize": "[0.875rem]",
    "fontFamily": "[inherit]",
    "borderRadius": "[0.375rem]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "background": "[transparent]",
    "color": "[var(--demo-neutral-fg)]",
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[-1px]"
    }
  }
})),
"Grid": cx("ark-reference-pagination-Grid", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.5rem]",
    "width": "[100%]"
  }
})),
"GridItem": cx("ark-reference-pagination-GridItem", css({
  "&": {
    "display": "[flex]",
    "justifyContent": "[space-between]",
    "alignItems": "[center]",
    "padding": "[0.75rem 1rem]",
    "fontSize": "[0.875rem]",
    "color": "[var(--demo-neutral-fg)]",
    "background": "[var(--demo-neutral-subtle)]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[0.375rem]",
    "width": "[100%]"
  }
})),
"GridItemTitle": cx("ark-reference-pagination-GridItemTitle", css({
  "&": {
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"GridItemText": cx("ark-reference-pagination-GridItemText", css({
  "&": {
    "fontSize": "[0.8125rem]",
    "color": "[var(--demo-neutral-emphasized)]"
  }
})),
} as const;
export default styles;
