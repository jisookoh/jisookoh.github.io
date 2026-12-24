// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-progress-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "display": "[grid]",
    "gridTemplateColumns": "[1fr 1fr]",
    "gap": "[0.25rem]",
    "rowGap": "[0.5rem]",
    "width": "[100%]",
    "maxWidth": "[16rem]"
  }
})),
"Label": cx("ark-reference-progress-Label", css({
  "&": {
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"ValueText": cx("ark-reference-progress-ValueText", css({
  "&": {
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]",
    "textAlign": "[right]"
  }
})),
"Track": cx("ark-reference-progress-Track", css({
  "&": {
    "gridColumn": "[1 / -1]",
    "height": "[0.375rem]",
    "background": "[var(--demo-neutral-muted)]",
    "borderRadius": "[9999px]",
    "overflow": "[hidden]",
    "&[data-orientation='vertical']": {
      "height": "[8rem]",
      "width": "[0.375rem]"
    }
  }
})),
"Range": cx("ark-reference-progress-Range", css({
  "&": {
    "height": "[100%]",
    "background": "[var(--demo-coral-solid)]",
    "borderRadius": "[9999px]",
    "transition": "[width 0.3s ease-out]",
    "&[data-orientation='vertical']": {
      "width": "[100%]",
      "transition": "[height 0.3s ease-out]"
    },
    "&[data-state='indeterminate']": {
      "width": "[50%]",
      "animation": "[ark-reference-progress-indeterminate 1s ease-in-out infinite]"
    }
  }
})),
} as const;
export default styles;
