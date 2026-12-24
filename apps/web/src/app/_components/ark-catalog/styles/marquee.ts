// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-marquee-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "width": "[100%]",
    "maxWidth": "[600px]",
    "overflow": "[hidden]",
    "&[data-orientation='vertical']": {
      "height": "[240px]"
    },
    "&[data-orientation='horizontal']": {
      "paddingBlock": "[0.5rem]"
    },
    "&[data-paused]": {
      "&, *": {
        "animationPlayState": "[paused !important]"
      }
    }
  }
})),
"Viewport": cx("ark-reference-marquee-Viewport", css({
  "&": {
    "width": "[100%]",
    "height": "[100%]"
  }
})),
"Content": cx("ark-reference-marquee-Content", css({
  "&": {
    "animationTimingFunction": "[linear]",
    "animationDuration": "[var(--marquee-duration)]",
    "animationDelay": "[var(--marquee-delay)]",
    "animationIterationCount": "[var(--marquee-loop-count)]",
    "&[data-side='start'], &[data-side='end']": {
      "animationName": "[ark-reference-marquee-marqueeX]"
    },
    "&[data-side='top'], &[data-side='bottom']": {
      "animationName": "[ark-reference-marquee-marqueeY]"
    },
    "&[data-reverse]": {
      "animationDirection": "[reverse]"
    },
    "@media (prefers-reduced-motion: reduce)": {
      "animation": "[none !important]"
    }
  }
})),
"Edge": cx("ark-reference-marquee-Edge", css({
  "&": {
    "zIndex": "[10]",
    "pointerEvents": "[none]",
    "&[data-side='start']": {
      "width": "[20%]",
      "background": "[linear-gradient(to right, var(--demo-bg-popover), transparent)]",
      "&[dir='rtl']": {
        "background": "[linear-gradient(to left, var(--demo-bg-popover), transparent)]"
      }
    },
    "&[data-side='end']": {
      "width": "[20%]",
      "background": "[linear-gradient(to left, var(--demo-bg-popover), transparent)]",
      "&[dir='rtl']": {
        "background": "[linear-gradient(to right, var(--demo-bg-popover), transparent)]"
      }
    },
    "&[data-side='top']": {
      "height": "[20%]",
      "background": "[linear-gradient(to bottom, var(--demo-bg-popover), transparent)]"
    },
    "&[data-side='bottom']": {
      "height": "[20%]",
      "background": "[linear-gradient(to top, var(--demo-bg-popover), transparent)]"
    }
  }
})),
"Item": cx("ark-reference-marquee-Item", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "border": "[1px solid var(--demo-border)]",
    "borderRadius": "[6px]",
    "whiteSpace": "[nowrap]",
    "userSelect": "[none]"
  }
})),
"ItemLogo": cx("ark-reference-marquee-ItemLogo", css({
  "&": {
    "fontSize": "[1.35em]",
    "lineHeight": "[1]"
  }
})),
"ItemName": cx("ark-reference-marquee-ItemName", css({
  "&": {
    "fontSize": "[inherit]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
} as const;
export default styles;
