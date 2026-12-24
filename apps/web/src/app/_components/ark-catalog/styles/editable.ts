// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-editable-Root", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.375rem]",
    "width": "[100%]",
    "maxWidth": "[24rem]",
    "color": "[var(--demo-neutral-fg)]",
    "&[data-disabled]": {
      "opacity": "[0.5]"
    }
  }
})),
"Label": cx("ark-reference-editable-Label", css({
  "&": {
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"Area": cx("ark-reference-editable-Area", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[flex-start]",
    "position": "[relative]"
  }
})),
"Input": cx("ark-reference-editable-Input", css({
  "&": {
    "boxSizing": "[border-box]",
    "width": "[100%]",
    "minWidth": "[0]",
    "padding": "[0.625rem 0.75rem]",
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "fontFamily": "[inherit]",
    "border": "[1px solid transparent]",
    "borderRadius": "[0.375rem]",
    "color": "[var(--demo-neutral-fg)]",
    "background": "[var(--demo-bg-popover)]",
    "borderColor": "[var(--demo-border-emphasized)]",
    "outline": "[none]"
  }
})),
"Preview": cx("ark-reference-editable-Preview", css({
  "&": {
    "boxSizing": "[border-box]",
    "width": "[100%]",
    "minWidth": "[0]",
    "padding": "[0.625rem 0.75rem]",
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "fontFamily": "[inherit]",
    "border": "[1px solid transparent]",
    "borderRadius": "[0.375rem]",
    "color": "[var(--demo-neutral-fg)]",
    "background": "[transparent]",
    "cursor": "[text]",
    "&:hover": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&[data-placeholder]": {
      "color": "[var(--demo-neutral-emphasized)]"
    }
  }
})),
"Control": cx("ark-reference-editable-Control", css({
  "&": {
    "display": "[flex]",
    "gap": "[0.5rem]",
    "paddingTop": "[0.25rem]"
  }
})),
"EditTrigger": cx("ark-reference-editable-EditTrigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "padding": "[0.5rem]",
    "fontSize": "[0.875rem]",
    "fontFamily": "[inherit]",
    "lineHeight": "[1]",
    "borderRadius": "[0.375rem]",
    "background": "[transparent]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "color": "[var(--demo-neutral-fg)]",
    "cursor": "[pointer]",
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]"
    },
    "&:hover": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[2px]"
    }
  }
})),
"SubmitTrigger": cx("ark-reference-editable-SubmitTrigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "padding": "[0.5rem]",
    "fontSize": "[0.875rem]",
    "fontFamily": "[inherit]",
    "lineHeight": "[1]",
    "borderRadius": "[0.375rem]",
    "background": "[var(--demo-coral-solid)]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "color": "[var(--demo-coral-contrast)]",
    "cursor": "[pointer]",
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]"
    },
    "&:hover": {
      "background": "[var(--demo-coral-emphasized)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[2px]"
    },
    "borderColor": "[var(--demo-coral-solid)]"
  }
})),
"CancelTrigger": cx("ark-reference-editable-CancelTrigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "padding": "[0.5rem]",
    "fontSize": "[0.875rem]",
    "fontFamily": "[inherit]",
    "lineHeight": "[1]",
    "borderRadius": "[0.375rem]",
    "background": "[transparent]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "color": "[var(--demo-neutral-fg)]",
    "cursor": "[pointer]",
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]"
    },
    "&:hover": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[2px]"
    }
  }
})),
"Textarea": cx("ark-reference-editable-Textarea", css({
  "&": {
    "boxSizing": "[border-box]",
    "width": "[100%]",
    "minWidth": "[0]",
    "minHeight": "[5rem]",
    "padding": "[0.625rem 0.75rem]",
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.5]",
    "fontFamily": "[inherit]",
    "border": "[1px solid transparent]",
    "borderRadius": "[0.375rem]",
    "color": "[var(--demo-neutral-fg)]",
    "resize": "[vertical]",
    "whiteSpace": "[pre-wrap]",
    "&:is(textarea)": {
      "background": "[var(--demo-bg-popover)]",
      "borderColor": "[var(--demo-border-emphasized)]",
      "outline": "[none]"
    },
    "&:is(span)": {
      "display": "[block]",
      "background": "[transparent]",
      "cursor": "[text]",
      "&:hover": {
        "background": "[var(--demo-neutral-subtle)]"
      },
      "&[data-placeholder]": {
        "color": "[var(--demo-neutral-emphasized)]"
      }
    }
  }
})),
"HelperText": cx("ark-reference-editable-HelperText", css({
  "&": {
    "fontSize": "[0.75rem]",
    "color": "[var(--demo-neutral-fg-muted)]"
  }
})),
} as const;
export default styles;
