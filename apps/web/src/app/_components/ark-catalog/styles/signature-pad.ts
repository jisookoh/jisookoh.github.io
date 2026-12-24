// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-signature-pad-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.375rem]",
    "--width": "20rem",
    "--height": "10rem",
    "width": "[var(--width)]",
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]"
    }
  }
})),
"Image": cx("ark-reference-signature-pad-Image", css({
  "&": {
    "width": "[100%]",
    "height": "[auto]",
    "maxWidth": "[20rem]"
  }
})),
"Label": cx("ark-reference-signature-pad-Label", css({
  "&": {
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"Control": cx("ark-reference-signature-pad-Control", css({
  "&": {
    "position": "[relative]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "minHeight": "[var(--height)]",
    "minWidth": "[0]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[0.5rem]",
    "background": "[var(--demo-neutral-subtle)]",
    "&[data-disabled]": {
      "cursor": "[not-allowed]"
    }
  }
})),
"Segment": cx("ark-reference-signature-pad-Segment", css({
  "&": {
    "width": "[100%]",
    "height": "[100%]",
    "minHeight": "[var(--height)]",
    "touchAction": "[none]",
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[-2px]"
    }
  }
})),
"SegmentPath": cx("ark-reference-signature-pad-SegmentPath", css({
  "&": {
    "fill": "[var(--demo-neutral-fg)]"
  }
})),
"Guide": cx("ark-reference-signature-pad-Guide", css({
  "&": {
    "position": "[absolute]",
    "bottom": "[1.5rem]",
    "left": "[1.5rem]",
    "right": "[1.5rem]",
    "borderBottom": "[1px dashed var(--demo-border-emphasized)]",
    "pointerEvents": "[none]"
  }
})),
"ClearTrigger": cx("ark-reference-signature-pad-ClearTrigger", css({
  "&": {
    "position": "[absolute]",
    "top": "[0.75rem]",
    "right": "[0.75rem]",
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "width": "[2rem]",
    "height": "[2rem]",
    "fontFamily": "[inherit]",
    "color": "[var(--demo-neutral-emphasized)]",
    "background": "[transparent]",
    "border": "[none]",
    "borderRadius": "[0.375rem]",
    "cursor": "[pointer]",
    "transition": "[background 0.15s ease, color 0.15s ease]",
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]"
    },
    "&:hover": {
      "background": "[var(--demo-neutral-muted)]",
      "color": "[var(--demo-neutral-fg)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[2px]"
    },
    "&:disabled": {
      "opacity": "[0.5]",
      "cursor": "[not-allowed]"
    }
  }
})),
} as const;
export default styles;
