// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-steps-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "--steps-size": "2.5rem",
    "--steps-icon-size": "1rem",
    "--steps-thickness": "2px",
    "--steps-gutter": "0.75rem",
    "display": "[flex]",
    "width": "[100%]",
    "maxWidth": "[32rem]",
    "&[data-orientation='horizontal']": {
      "flexDirection": "[column]",
      "gap": "[1rem]"
    },
    "&[data-orientation='vertical']": {
      "flexDirection": "[row]",
      "minHeight": "[20rem]",
      "gap": "[3rem]"
    }
  }
})),
"List": cx("ark-reference-steps-List", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[row]",
    "alignItems": "[center]",
    "justifyContent": "[space-between]",
    "&[data-orientation='vertical']": {
      "flexDirection": "[column]",
      "alignItems": "[flex-start]"
    }
  }
})),
"Item": cx("ark-reference-steps-Item", css({
  "&": {
    "position": "[relative]",
    "display": "[flex]",
    "alignItems": "[center]",
    "gap": "[0.75rem]",
    "flex": "[1 0 0]",
    "&:last-of-type": {
      "flex": "[initial]",
      "& [data-part='separator']": {
        "display": "[none]"
      }
    },
    "&[data-orientation='vertical']": {
      "alignItems": "[flex-start]"
    }
  }
})),
"Trigger": cx("ark-reference-steps-Trigger", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "gap": "[0.75rem]",
    "padding": "[0]",
    "background": "[transparent]",
    "border": "[none]",
    "fontFamily": "[inherit]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]",
    "textAlign": "[start]",
    "cursor": "[pointer]",
    "borderRadius": "[0.375rem]",
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[2px]"
    },
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]"
    }
  }
})),
"Indicator": cx("ark-reference-steps-Indicator", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "flexShrink": "[0]",
    "width": "[var(--steps-size)]",
    "height": "[var(--steps-size)]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[600]",
    "borderRadius": "[9999px]",
    "& svg": {
      "flexShrink": "[0]",
      "width": "[var(--steps-icon-size)]",
      "height": "[var(--steps-icon-size)]"
    },
    "&[data-incomplete]": {
      "border": "[var(--steps-thickness) solid var(--demo-border-emphasized)]",
      "background": "[transparent]",
      "color": "[var(--demo-neutral-fg)]"
    },
    "&[data-current]": {
      "border": "[var(--steps-thickness) solid var(--demo-coral-solid)]",
      "background": "[var(--demo-coral-muted)]",
      "color": "[var(--demo-coral-fg)]"
    },
    "&[data-complete]": {
      "border": "[var(--steps-thickness) solid var(--demo-coral-solid)]",
      "background": "[var(--demo-coral-solid)]",
      "color": "[var(--demo-coral-contrast)]"
    }
  }
})),
"Separator": cx("ark-reference-steps-Separator", css({
  "&": {
    "flex": "[1]",
    "height": "[var(--steps-thickness)]",
    "background": "[var(--demo-border-emphasized)]",
    "marginInline": "[var(--steps-gutter)]",
    "&[data-state='complete']": {
      "background": "[var(--demo-coral-solid)]"
    },
    "&[data-orientation='vertical']": {
      "position": "[absolute]",
      "width": "[var(--steps-thickness)]",
      "height": "[100%]",
      "maxHeight": "[calc(100% - var(--steps-size) - var(--steps-gutter) * 2)]",
      "top": "[calc(var(--steps-size) + var(--steps-gutter))]",
      "left": "[calc(var(--steps-size) / 2 - 1px)]",
      "marginInline": "[0]"
    }
  }
})),
"Content": cx("ark-reference-steps-Content", css({
  "&": {
    "padding": "[1rem]",
    "fontSize": "[0.875rem]",
    "color": "[var(--demo-neutral-fg)]",
    "background": "[var(--demo-neutral-subtle)]",
    "borderRadius": "[0.5rem]",
    "minHeight": "[10rem]",
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[-2px]"
    },
    "&[data-orientation='vertical']": {
      "flex": "[1]"
    }
  }
})),
"CompletedContent": cx("ark-reference-steps-CompletedContent", css({
  "&": {
    "padding": "[1rem]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-coral-fg)]",
    "background": "[var(--demo-neutral-subtle)]",
    "borderRadius": "[0.5rem]",
    "textAlign": "[center]",
    "minHeight": "[10rem]",
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "&[data-orientation='vertical']": {
      "flex": "[1]"
    }
  }
})),
"Title": cx("ark-reference-steps-Title", css({
  "&": {
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"Description": cx("ark-reference-steps-Description", css({
  "&": {
    "fontSize": "[0.75rem]",
    "color": "[var(--demo-neutral-fg-muted)]"
  }
})),
"Actions": cx("ark-reference-steps-Actions", css({
  "&": {
    "display": "[flex]",
    "gap": "[0.5rem]",
    "justifyContent": "[flex-end]"
  }
})),
} as const;
export default styles;
