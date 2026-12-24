// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-qr-code-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "--qr-code-size": "100px",
    "--qr-code-overlay-size": "calc(var(--qr-code-size) / 3)",
    "position": "[relative]",
    "width": "[fit-content]",
    "display": "[flex]",
    "flexDirection": "[column]"
  }
})),
"Frame": cx("ark-reference-qr-code-Frame", css({
  "&": {
    "width": "[var(--qr-code-size)]",
    "height": "[var(--qr-code-size)]",
    "fill": "[var(--demo-neutral-fg)]"
  }
})),
"Pattern": cx("ark-reference-qr-code-Pattern", css({
  "&": {
    "fill": "[inherit]"
  }
})),
"Overlay": cx("ark-reference-qr-code-Overlay", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "width": "[var(--qr-code-overlay-size)]",
    "height": "[var(--qr-code-overlay-size)]",
    "padding": "[0.25rem]",
    "background": "[var(--demo-bg-popover)]",
    "borderRadius": "[0.25rem]"
  },
  "& img": {
    "width": "[100%]",
    "height": "[100%]",
    "objectFit": "[contain]"
  },
  "& svg": {
    "width": "[100%]",
    "height": "[100%]",
    "objectFit": "[contain]"
  }
})),
"DownloadTrigger": cx("ark-reference-qr-code-DownloadTrigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "height": "[2rem]",
    "minWidth": "[2rem]",
    "padding": "[0 0.75rem]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "borderRadius": "[0.375rem]",
    "background": "[var(--demo-neutral-subtle)]",
    "color": "[var(--demo-neutral-fg)]",
    "border": "[none]",
    "transition": "[background 0.2s, color 0.2s]",
    "&:hover": {
      "background": "[var(--demo-neutral-emphasized)]",
      "color": "[white]"
    }
  }
})),
} as const;
export default styles;
