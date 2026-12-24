// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-date-input-Root", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.375rem]",
    "width": "[100%]",
    "maxWidth": "[24rem]"
  }
})),
"Label": cx("ark-reference-date-input-Label", css({
  "&": {
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]",
    "userSelect": "[none]",
    "&[data-disabled]": {
      "opacity": "[0.5]"
    },
    "&[data-invalid]": {
      "color": "[var(--demo-error)]"
    }
  }
})),
"CheckboxLabel": cx("ark-reference-date-input-CheckboxLabel", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "gap": "[0.5rem]",
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]",
    "userSelect": "[none]"
  }
})),
"Checkbox": cx("ark-reference-date-input-Checkbox", css({
  "&": {
    "accentColor": "[var(--demo-coral-solid)]",
    "display": "[inline-block]",
    "width": "[1rem]",
    "height": "[1rem]",
    "margin": "[0]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[0.25rem]",
    "background": "[var(--demo-bg)]",
    "cursor": "[pointer]",
    "flexShrink": "[0]",
    "&:checked": {
      "borderColor": "[var(--demo-coral-solid)]"
    },
    "&:focus-visible": {
      "outline": "[none]",
      "boxShadow": "[0 0 0 2px color-mix(in srgb, var(--demo-coral-solid) 30%, transparent)]"
    }
  }
})),
"Control": cx("ark-reference-date-input-Control", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "gap": "[0.5rem]",
    "width": "[100%]",
    "flexWrap": "[wrap]",
    "& > span": {
      "flexShrink": "[0]",
      "color": "[var(--demo-neutral-emphasized)]",
      "fontSize": "[0.875rem]"
    }
  }
})),
"SegmentGroup": cx("ark-reference-date-input-SegmentGroup", css({
  "&": {
    "boxSizing": "[border-box]",
    "display": "[flex]",
    "alignItems": "[center]",
    "flex": "[1]",
    "minWidth": "[0]",
    "height": "[2.5rem]",
    "padding": "[0 0.75rem]",
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "fontFamily": "[inherit]",
    "background": "[transparent]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[0.375rem]",
    "outline": "[none]",
    "cursor": "[text]",
    "&[data-focus]": {
      "borderColor": "[var(--demo-coral-solid)]",
      "boxShadow": "[0 0 0 1px var(--demo-coral-solid)]"
    },
    "&[data-invalid]": {
      "borderColor": "[var(--demo-error)]"
    },
    "&[data-invalid][data-focus]": {
      "boxShadow": "[0 0 0 1px var(--demo-error)]"
    },
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]"
    },
    "&[data-readonly]": {
      "background": "[var(--demo-neutral-bg-subtle)]"
    }
  }
})),
"Segment": cx("ark-reference-date-input-Segment", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "padding": "[0 4px]",
    "minWidth": "[2ch]",
    "textAlign": "[center]",
    "borderRadius": "[0.2rem]",
    "caretColor": "[transparent]",
    "outline": "[none]",
    "fontVariantNumeric": "[tabular-nums]",
    "color": "[var(--demo-neutral-fg)]",
    "&[data-placeholder-shown]": {
      "color": "[var(--demo-neutral-emphasized)]"
    },
    "&:focus": {
      "background": "[var(--demo-coral-solid)]",
      "color": "[#fff]"
    },
    "&[data-type='literal']": {
      "padding": "[0]",
      "userSelect": "[none]",
      "minWidth": "[unset]",
      "color": "[var(--demo-neutral-emphasized)]"
    }
  }
})),
} as const;
export default styles;
