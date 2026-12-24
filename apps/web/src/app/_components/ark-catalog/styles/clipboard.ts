// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-clipboard-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.375rem]",
    "width": "[100%]",
    "maxWidth": "[20rem]"
  }
})),
"Label": cx("ark-reference-clipboard-Label", css({
  "&": {
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"Control": cx("ark-reference-clipboard-Control", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "gap": "[0.5rem]"
  }
})),
"Input": cx("ark-reference-clipboard-Input", css({
  "&": {
    "flex": "[1]",
    "minWidth": "[0]",
    "padding": "[0.5rem 0.75rem]",
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "background": "[transparent]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[0.375rem]",
    "color": "[var(--demo-neutral-fg)]",
    "outline": "[none]",
    "transition": "[border-color 0.15s ease, box-shadow 0.15s ease]",
    "&::placeholder": {
      "color": "[var(--demo-neutral-emphasized)]"
    },
    "&:focus": {
      "borderColor": "[var(--demo-coral-solid)]",
      "boxShadow": "[0 0 0 1px var(--demo-coral-solid)]"
    },
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "cursor": "[not-allowed]"
    }
  }
})),
"Trigger": cx("ark-reference-clipboard-Trigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "minWidth": "[2.25rem]",
    "height": "[2.25rem]",
    "padding": "[0 0.5rem]",
    "fontSize": "[0.875rem]",
    "gap": "[0.5rem]",
    "fontWeight": "[500]",
    "fontFamily": "[inherit]",
    "lineHeight": "[1.25rem]",
    "borderRadius": "[0.375rem]",
    "background": "[transparent]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "color": "[var(--demo-neutral-fg)]",
    "cursor": "[pointer]",
    "userSelect": "[none]",
    "whiteSpace": "[nowrap]",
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
    "&:disabled, &[data-disabled]": {
      "opacity": "[0.5]",
      "cursor": "[not-allowed]"
    }
  }
})),
"Indicator": cx("ark-reference-clipboard-Indicator", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]"
  }
})),
"ValueText": cx("ark-reference-clipboard-ValueText", css({
  "&": {
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
} as const;
export default styles;
