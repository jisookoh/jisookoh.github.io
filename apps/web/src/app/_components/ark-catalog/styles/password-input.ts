// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-password-input-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.375rem]",
    "width": "[100%]",
    "maxWidth": "[20rem]",
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]"
    }
  }
})),
"Label": cx("ark-reference-password-input-Label", css({
  "&": {
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"Control": cx("ark-reference-password-input-Control", css({
  "&": {
    "position": "[relative]",
    "display": "[flex]",
    "alignItems": "[center]"
  }
})),
"Input": cx("ark-reference-password-input-Input", css({
  "&": {
    "width": "[100%]",
    "minWidth": "[0]",
    "padding": "[0.5rem 0.75rem]",
    "paddingRight": "[2.5rem]",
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
    "&[data-invalid]": {
      "borderColor": "[var(--demo-coral-fg)]",
      "&:focus": {
        "borderColor": "[var(--demo-coral-fg)]",
        "boxShadow": "[0 0 0 1px var(--demo-coral-fg)]"
      }
    }
  }
})),
"VisibilityTrigger": cx("ark-reference-password-input-VisibilityTrigger", css({
  "&": {
    "position": "[absolute]",
    "right": "[0.5rem]",
    "top": "[50%]",
    "transform": "[translateY(-50%)]",
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "padding": "[0.25rem]",
    "background": "[transparent]",
    "border": "[none]",
    "borderRadius": "[0.25rem]",
    "color": "[var(--demo-neutral-emphasized)]",
    "cursor": "[pointer]",
    "transition": "[color 0.15s ease]",
    "&:hover": {
      "color": "[var(--demo-neutral-fg)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[2px]"
    },
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]"
    }
  }
})),
"Indicator": cx("ark-reference-password-input-Indicator", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]"
  }
})),
"StrengthMeter": cx("ark-reference-password-input-StrengthMeter", css({
  "&": {
    "marginTop": "[0.5rem]"
  }
})),
"StrengthBar": cx("ark-reference-password-input-StrengthBar", css({
  "&": {
    "height": "[0.5rem]",
    "background": "[var(--demo-neutral-subtle)]",
    "borderRadius": "[0.25rem]",
    "overflow": "[hidden]"
  }
})),
"StrengthFill": cx("ark-reference-password-input-StrengthFill", css({
  "&": {
    "height": "[100%]",
    "transition": "[width 0.2s ease]",
    "&[data-strength='weak']": {
      "background": "[var(--demo-error)]",
      "width": "[30%]"
    },
    "&[data-strength='medium']": {
      "background": "[orange]",
      "width": "[60%]"
    },
    "&[data-strength='strong']": {
      "background": "[green]",
      "width": "[100%]"
    }
  }
})),
"StrengthLabel": cx("ark-reference-password-input-StrengthLabel", css({
  "&": {
    "marginTop": "[0.25rem]",
    "fontSize": "[0.75rem]",
    "textTransform": "[capitalize]",
    "color": "[var(--demo-neutral-emphasized)]"
  }
})),
"ValidationMessage": cx("ark-reference-password-input-ValidationMessage", css({
  "&": {
    "marginTop": "[0.25rem]",
    "fontSize": "[0.875rem]",
    "&[data-valid='true']": {
      "color": "[green]"
    },
    "&[data-valid='false']": {
      "color": "[var(--demo-error)]"
    }
  }
})),
} as const;
export default styles;
