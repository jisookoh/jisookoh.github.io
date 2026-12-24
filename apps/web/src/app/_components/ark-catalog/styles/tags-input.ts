// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-tags-input-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.375rem]",
    "width": "[100%]",
    "maxWidth": "[32rem]"
  }
})),
"Label": cx("ark-reference-tags-input-Label", css({
  "&": {
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]",
    "userSelect": "[none]",
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]"
    }
  }
})),
"Control": cx("ark-reference-tags-input-Control", css({
  "&": {
    "boxSizing": "[border-box]",
    "display": "[flex]",
    "flexWrap": "[wrap]",
    "alignItems": "[center]",
    "gap": "[0.25rem]",
    "minHeight": "[2.5rem]",
    "padding": "[0.25rem 0.5rem]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[0.375rem]",
    "background": "[transparent]",
    "transition": "[border-color 0.15s ease, box-shadow 0.15s ease]",
    "&:has([data-part='clear-trigger'])": {
      "position": "[relative]",
      "paddingInlineEnd": "[2rem]"
    },
    "&:focus-within": {
      "borderColor": "[var(--demo-coral-solid)]",
      "boxShadow": "[0 0 0 1px var(--demo-coral-solid)]"
    },
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]"
    },
    "&[data-invalid]": {
      "borderColor": "[var(--demo-error)]",
      "&:focus-within": {
        "borderColor": "[var(--demo-error)]",
        "boxShadow": "[0 0 0 1px var(--demo-error)]"
      }
    }
  }
})),
"Item": cx("ark-reference-tags-input-Item", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "outline": "[none]",
    "cursor": "[default]"
  }
})),
"ItemPreview": cx("ark-reference-tags-input-ItemPreview", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "gap": "[0.25rem]",
    "padding": "[0.125rem 0.25rem 0.125rem 0.5rem]",
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "borderRadius": "[0.25rem]",
    "background": "[var(--demo-neutral-subtle)]",
    "color": "[var(--demo-neutral-fg)]",
    "outline": "[none]",
    "transition": "[background-color 0.15s ease]",
    "&[data-highlighted]": {
      "background": "[var(--demo-coral-subtle)]",
      "color": "[var(--demo-coral-fg)]"
    }
  }
})),
"ItemText": cx("ark-reference-tags-input-ItemText", css({
  "&": {
    "fontWeight": "[500]"
  }
})),
"ItemInput": cx("ark-reference-tags-input-ItemInput", css({
  "&": {
    "boxSizing": "[border-box]",
    "minWidth": "[4rem]",
    "width": "[auto]",
    "padding": "[0.125rem 0.5rem]",
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "fontFamily": "[inherit]",
    "background": "[var(--demo-neutral-subtle)]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[0.25rem]",
    "color": "[var(--demo-neutral-fg)]",
    "outline": "[none]"
  }
})),
"ItemDeleteTrigger": cx("ark-reference-tags-input-ItemDeleteTrigger", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "padding": "[0.125rem]",
    "background": "[transparent]",
    "border": "[none]",
    "borderRadius": "[0.25rem]",
    "color": "[inherit]",
    "& svg": {
      "width": "[0.875rem]",
      "height": "[0.875rem]"
    }
  }
})),
"Input": cx("ark-reference-tags-input-Input", css({
  "&": {
    "flex": "[1]",
    "boxSizing": "[border-box]",
    "minWidth": "[4rem]",
    "height": "[1.75rem]",
    "padding": "[0 0.25rem]",
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "fontFamily": "[inherit]",
    "background": "[transparent]",
    "border": "[none]",
    "color": "[var(--demo-neutral-fg)]",
    "outline": "[none]",
    "&::placeholder": {
      "color": "[var(--demo-neutral-emphasized)]"
    }
  }
})),
"ClearTrigger": cx("ark-reference-tags-input-ClearTrigger", css({
  "&": {
    "position": "[absolute]",
    "top": "[50%]",
    "right": "[0.5rem]",
    "transform": "[translateY(-50%)]",
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "padding": "[0.25rem]",
    "background": "[transparent]",
    "border": "[none]",
    "borderRadius": "[0.25rem]",
    "color": "[var(--demo-neutral-emphasized)]",
    "transition": "[background-color 0.15s ease, color 0.15s ease]",
    "&:hover": {
      "background": "[var(--demo-neutral-subtle)]",
      "color": "[var(--demo-neutral-fg)]"
    },
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]"
    }
  }
})),
} as const;
export default styles;
