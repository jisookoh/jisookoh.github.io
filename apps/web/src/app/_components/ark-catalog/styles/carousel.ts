// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-carousel-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[1rem]",
    "position": "[relative]",
    "width": "[100%]",
    "maxWidth": "[32rem]",
    "&[data-orientation='vertical']": {
      "flexDirection": "[row]",
      "alignItems": "[center]",
      "width": "[100%]",
      "maxWidth": "[32rem]",
    }
  }
})),
"Viewport": cx("ark-reference-carousel-Viewport", css({
  "&": {
    "overflow": "[hidden]",
    "borderRadius": "[0.5rem]"
  }
})),
"ItemGroup": cx("ark-reference-carousel-ItemGroup", css({
  "&": {
    "display": "[flex]",
    "flex": "[1]",
    "minWidth": "[0]",
    "overflow": "[hidden]",
    "borderRadius": "[0.5rem]",
    "scrollbarWidth": "[none]",
    "&[data-orientation='vertical']": {
      "flexDirection": "[column]",
      "width": "[100%]",
      "height": "[18rem]",
    },
    "&::-webkit-scrollbar": {
      "display": "[none]"
    }
  }
})),
"Item": cx("ark-reference-carousel-Item", css({
  "&": {
    "flex": "[0 0 100%]",
    "minWidth": "[0]",
    "& img": {
      "width": "[100%]",
      "height": "[100%]",
      "objectFit": "[cover]",
      "borderRadius": "[0.5rem]",
      "backgroundColor": "[var(--demo-neutral-subtle)]"
    }
  }
})),
"Slide": cx("ark-reference-carousel-Slide", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "width": "[100%]",
    "height": "[12rem]",
    "background": "[var(--demo-neutral-subtle)]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[0.5rem]",
    "fontSize": "[1.25rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"Control": cx("ark-reference-carousel-Control", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[space-between]",
    "gap": "[0.5rem]",
    "&[data-orientation='vertical']": {
      "flexDirection": "[column]"
    },
    "&[data-justify='center']": {
      "justifyContent": "[center]"
    }
  }
})),
"Trigger": cx("ark-reference-carousel-Trigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "gap": "[0.375rem]",
    "width": "[2.25rem]",
    "height": "[2.25rem]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "fontFamily": "[inherit]",
    "borderRadius": "[0.375rem]",
    "userSelect": "[none]",
    "whiteSpace": "[nowrap]",
    "background": "[transparent]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "color": "[var(--demo-neutral-fg)]",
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
      "opacity": "[0.5]",
      "cursor": "[not-allowed]"
    }
  }
})),
"AutoplayTrigger": cx("ark-reference-carousel-AutoplayTrigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "width": "[2.25rem]",
    "height": "[2.25rem]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "fontFamily": "[inherit]",
    "borderRadius": "[0.375rem]",
    "userSelect": "[none]",
    "background": "[transparent]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "color": "[var(--demo-neutral-fg)]",
    "transition": "[background 150ms, border-color 150ms]",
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
    }
  }
})),
"ProgressText": cx("ark-reference-carousel-ProgressText", css({
  "&": {
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]",
    "fontVariantNumeric": "[tabular-nums]"
  }
})),
"IndicatorGroup": cx("ark-reference-carousel-IndicatorGroup", css({
  "&": {
    "display": "[flex]",
    "justifyContent": "[center]",
    "gap": "[0.5rem]",
    "&[data-orientation='vertical']": {
      "flexDirection": "[column]"
    }
  }
})),
"Indicator": cx("ark-reference-carousel-Indicator", css({
  "&": {
    "width": "[0.625rem]",
    "height": "[0.625rem]",
    "background": "[var(--demo-neutral-muted)]",
    "borderRadius": "[9999px]",
    "border": "[none]",
    "padding": "[0]",
    "cursor": "[pointer]",
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[2px]"
    },
    "&[data-current]": {
      "background": "[var(--demo-coral-solid)]"
    }
  }
})),
"ThumbnailIndicator": cx("ark-reference-carousel-ThumbnailIndicator", css({
  "&": {
    "width": "[3.75rem]",
    "height": "[2.5rem]",
    "padding": "[0]",
    "border": "[2px solid transparent]",
    "borderRadius": "[0.25rem]",
    "overflow": "[hidden]",
    "cursor": "[pointer]",
    "opacity": "[0.6]",
    "transition": "[border-color 200ms, opacity 200ms]",
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[2px]"
    },
    "&[data-current]": {
      "borderColor": "[var(--demo-coral-solid)]",
      "opacity": "[1]"
    },
    "& img": {
      "width": "[100%]",
      "height": "[100%]",
      "objectFit": "[cover]"
    }
  }
})),
"StatusText": cx("ark-reference-carousel-StatusText", css({
  "&": {
    "fontSize": "[0.875rem]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
} as const;
export default styles;
