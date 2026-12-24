// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-number-input-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "--stepper-width": "1.5rem",
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.375rem]",
    "width": "[100%]",
    "maxWidth": "[12rem]",
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]"
    }
  }
})),
"Label": cx("ark-reference-number-input-Label", css({
  "&": {
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"Control": cx("ark-reference-number-input-Control", css({
  "&": {
    "position": "[relative]",
    "isolation": "[isolate]"
  }
})),
"Input": cx("ark-reference-number-input-Input", css({
  "&": {
    "width": "[100%]",
    "height": "[2.5rem]",
    "paddingInline": "[0.75rem calc(var(--stepper-width) + 0.5rem)]",
    "&[data-has-scrubber]": {
      "paddingInlineStart": "[2.5rem]"
    },
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "fontVariantNumeric": "[tabular-nums]",
    "color": "[var(--demo-neutral-fg)]",
    "backgroundColor": "[transparent]",
    "border": "[1px solid var(--demo-border)]",
    "borderRadius": "[0.375rem]",
    "outline": "[none]",
    "&::placeholder": {
      "color": "[var(--demo-neutral-solid)]"
    },
    "&:focus-visible": {
      "zIndex": "[1]",
      "borderColor": "[var(--demo-coral-solid)]",
      "boxShadow": "[0 0 0 1px var(--demo-coral-solid)]"
    },
    "&[data-invalid]": {
      "borderColor": "[var(--demo-error)]",
      "&:focus-visible": {
        "borderColor": "[var(--demo-error)]",
        "boxShadow": "[0 0 0 1px var(--demo-error)]"
      }
    }
  }
})),
"TriggerGroup": cx("ark-reference-number-input-TriggerGroup", css({
  "&": {
    "position": "[absolute]",
    "top": "[1px]",
    "bottom": "[1px]",
    "right": "[1px]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "width": "[var(--stepper-width)]",
    "borderLeft": "[1px solid var(--demo-border)]",
    "borderRadius": "[0 calc(0.375rem - 1px) calc(0.375rem - 1px) 0]",
    "overflow": "[hidden]",
    "zIndex": "[1]"
  }
})),
"IncrementTrigger": cx("ark-reference-number-input-IncrementTrigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "flex": "[1]",
    "color": "[var(--demo-neutral-emphasized)]",
    "backgroundColor": "[transparent]",
    "border": "[none]",
    "userSelect": "[none]",
    "cursor": "[pointer]",
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]",
      "flexShrink": "[0]"
    },
    "&:hover:not(:disabled, [data-disabled])": {
      "backgroundColor": "[var(--demo-neutral-subtle)]"
    },
    "&:active:not(:disabled, [data-disabled])": {
      "backgroundColor": "[var(--demo-neutral-muted)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[-2px]"
    },
    "&:is(:disabled, [data-disabled])": {
      "color": "[var(--demo-border)]",
      "cursor": "[not-allowed]"
    },
    "borderBottom": "[1px solid var(--demo-border)]"
  }
})),
"DecrementTrigger": cx("ark-reference-number-input-DecrementTrigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "flex": "[1]",
    "color": "[var(--demo-neutral-emphasized)]",
    "backgroundColor": "[transparent]",
    "border": "[none]",
    "userSelect": "[none]",
    "cursor": "[pointer]",
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]",
      "flexShrink": "[0]"
    },
    "&:hover:not(:disabled, [data-disabled])": {
      "backgroundColor": "[var(--demo-neutral-subtle)]"
    },
    "&:active:not(:disabled, [data-disabled])": {
      "backgroundColor": "[var(--demo-neutral-muted)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[-2px]"
    },
    "&:is(:disabled, [data-disabled])": {
      "color": "[var(--demo-border)]",
      "cursor": "[not-allowed]"
    }
  }
})),
"Scrubber": cx("ark-reference-number-input-Scrubber", css({
  "&": {
    "position": "[absolute]",
    "top": "[1px]",
    "bottom": "[1px]",
    "left": "[1px]",
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "width": "[2.5rem]",
    "color": "[var(--demo-neutral-emphasized)]",
    "cursor": "[ew-resize]",
    "userSelect": "[none]",
    "zIndex": "[1]",
    "& svg": {
      "width": "[0.75rem]",
      "height": "[0.75rem]"
    }
  }
})),
"ValueText": cx("ark-reference-number-input-ValueText", css({
  "&": {
    "fontSize": "[0.875rem]",
    "fontVariantNumeric": "[tabular-nums]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
} as const;
export default styles;
