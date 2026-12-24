// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-slider-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.375rem]",
    "width": "[100%]",
    "maxWidth": "[16rem]",
    "&[data-orientation='vertical']": {
      "height": "[12rem]",
      "maxWidth": "[max-content]"
    }
  }
})),
"Label": cx("ark-reference-slider-Label", css({
  "&": {
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]",
    "userSelect": "[none]"
  }
})),
"ValueText": cx("ark-reference-slider-ValueText", css({
  "&": {
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "lineHeight": "[1.25rem]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"Control": cx("ark-reference-slider-Control", css({
  "&": {
    "position": "[relative]",
    "display": "[flex]",
    "alignItems": "[center]",
    "height": "[1.25rem]",
    "&[data-orientation='vertical']": {
      "flexDirection": "[column]",
      "height": "[100%]",
      "width": "[1.25rem]"
    }
  }
})),
"Track": cx("ark-reference-slider-Track", css({
  "&": {
    "flex": "[1]",
    "height": "[0.375rem]",
    "background": "[var(--demo-neutral-muted)]",
    "borderRadius": "[9999px]",
    "overflow": "[hidden]",
    "&[data-orientation='vertical']": {
      "height": "[100%]",
      "width": "[0.375rem]"
    }
  }
})),
"Range": cx("ark-reference-slider-Range", css({
  "&": {
    "height": "[100%]",
    "background": "[var(--demo-coral-solid)]",
    "borderRadius": "[9999px]",
    "&[data-orientation='vertical']": {
      "width": "[100%]"
    }
  }
})),
"Thumb": cx("ark-reference-slider-Thumb", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "width": "[1.25rem]",
    "height": "[1.25rem]",
    "background": "[var(--demo-bg-thumb)]",
    "border": "[2px solid var(--demo-coral-solid)]",
    "borderRadius": "[9999px]",
    "outline": "[none]",
    "boxShadow": "[var(--demo-shadow-xs)]",
    "transition": "[box-shadow 0.15s ease, transform 0.1s ease]",
    "&:focus-visible": {
      "boxShadow": "[0 0 0 2px var(--demo-coral-focus-ring)]"
    },
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]"
    }
  }
})),
"DraggingIndicator": cx("ark-reference-slider-DraggingIndicator", css({
  "&": {
    "background": "[var(--demo-neutral-fg)]",
    "color": "[white]",
    "top": "[-28px]",
    "padding": "[0.25rem 0.5rem]",
    "fontSize": "[0.75rem]",
    "lineHeight": "[1]",
    "fontWeight": "[500]",
    "borderRadius": "[0.25rem]",
    "whiteSpace": "[nowrap]",
    "pointerEvents": "[none]",
    "transition": "[opacity 0.15s ease]"
  }
})),
"MarkerGroup": cx("ark-reference-slider-MarkerGroup", css({
  "&": {
    "display": "[flex]",
    "justifyContent": "[space-between]",
    "marginTop": "[0.5rem]",
    "&[data-orientation='vertical']": {
      "flexDirection": "[column]",
      "height": "[100%]",
      "marginTop": "[0]",
      "marginInlineStart": "[0.5rem]"
    }
  }
})),
"Marker": cx("ark-reference-slider-Marker", css({
  "&": {
    "position": "[relative]",
    "fontSize": "[0.75rem]",
    "lineHeight": "[1rem]",
    "color": "[var(--demo-neutral-emphasized)]",
    "&::before": {
      "content": "['']",
      "display": "[block]",
      "position": "[absolute]",
      "width": "[0.25rem]",
      "height": "[0.25rem]",
      "background": "[var(--demo-border)]",
      "borderRadius": "[9999px]",
      "top": "[-0.625rem]",
      "left": "[50%]",
      "transform": "[translateX(-50%)]"
    },
    "&:is([data-state='under-value'], [data-state='at-value'])::before": {
      "background": "[var(--demo-coral-solid)]"
    }
  }
})),
} as const;
export default styles;
