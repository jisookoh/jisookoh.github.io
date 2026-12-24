// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-field-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "alignItems": "[start]",
    "gap": "[0.25rem]",
    "width": "[100%]",
    "maxWidth": "[24rem]",
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]"
    },
    "&[data-inline]": {
      "width": "[auto]"
    }
  }
})),
"Label": cx("ark-reference-field-Label", css({
  "&": {
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"ErrorText": cx("ark-reference-field-ErrorText", css({
  "&": {
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "color": "[var(--demo-coral-fg)]"
  }
})),
"HelperText": cx("ark-reference-field-HelperText", css({
  "&": {
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "color": "[var(--demo-neutral-fg-muted)]"
  }
})),
"Input": cx("ark-reference-field-Input", css({
  "&": {
    "width": "[100%]",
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
    "&[data-invalid]": {
      "borderColor": "[var(--demo-coral-fg)]",
      "&:focus": {
        "borderColor": "[var(--demo-coral-fg)]",
        "boxShadow": "[0 0 0 1px var(--demo-coral-fg)]"
      }
    }
  }
})),
"Textarea": cx("ark-reference-field-Textarea", css({
  "&": {
    "width": "[100%]",
    "minWidth": "[0]",
    "minHeight": "[5rem]",
    "padding": "[0.5rem 0.75rem]",
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "fontFamily": "[inherit]",
    "background": "[transparent]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[0.375rem]",
    "color": "[var(--demo-neutral-fg)]",
    "outline": "[none]",
    "resize": "[vertical]",
    "scrollPaddingBottom": "[0.5rem]",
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
"Select": cx("ark-reference-field-Select", css({
  "&": {
    "width": "[100%]",
    "minWidth": "[0]",
    "padding": "[0.5rem 0.75rem]",
    "paddingRight": "[2rem]",
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "background": "[transparent]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[0.375rem]",
    "color": "[var(--demo-neutral-fg)]",
    "outline": "[none]",
    "appearance": "[none]",
    "backgroundImage": "[url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236f6d66' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")]",
    "backgroundRepeat": "[no-repeat]",
    "backgroundPosition": "[right 0.5rem center]",
    "backgroundSize": "[1rem]",
    "transition": "[border-color 0.15s ease, box-shadow 0.15s ease]",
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
} as const;
export default styles;
