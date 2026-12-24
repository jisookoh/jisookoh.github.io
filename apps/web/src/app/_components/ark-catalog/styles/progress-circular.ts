// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-progress-circular-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "alignItems": "[flex-start]",
    "gap": "[0.5rem]"
  }
})),
"Label": cx("ark-reference-progress-circular-Label", css({
  "&": {
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"CircleContainer": cx("ark-reference-progress-circular-CircleContainer", css({
  "&": {
    "position": "[relative]",
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]"
  }
})),
"Circle": cx("ark-reference-progress-circular-Circle", css({
  "&": {
    "--size": "4rem",
    "--thickness": "0.375rem",
    "&[data-state='indeterminate']": {
      "animation": "[ark-reference-progress-circular-circle-spin 2s linear infinite]"
    }
  }
})),
"CircleTrack": cx("ark-reference-progress-circular-CircleTrack", css({
  "&": {
    "stroke": "[var(--demo-neutral-muted)]"
  }
})),
"CircleRange": cx("ark-reference-progress-circular-CircleRange", css({
  "&": {
    "stroke": "[var(--demo-coral-solid)]",
    "transition": "[stroke-dasharray 0.6s ease-out, stroke 0.6s ease-out]",
    "&[data-state='indeterminate']": {
      "animation": "[ark-reference-progress-circular-circle-range-indeterminate 1.5s ease-in-out infinite]"
    }
  }
})),
"ValueText": cx("ark-reference-progress-circular-ValueText", css({
  "&": {
    "position": "[absolute]",
    "fontSize": "[calc(var(--size) * 0.25)]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
} as const;
export default styles;
