// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-scroll-area-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "boxSizing": "[border-box]",
    "width": "[24rem]",
    "height": "[8.5rem]",
    "maxWidth": "[calc(100vw - 8rem)]"
  }
})),
"Viewport": cx("ark-reference-scroll-area-Viewport", css({
  "&": {
    "height": "[100%]",
    "borderRadius": "[0.5rem]",
    "outline": "[1px solid var(--demo-border)]",
    "outlineOffset": "[-1px]",
    "overscrollBehavior": "[contain]",
    "scrollbarWidth": "[none]",
    "&::-webkit-scrollbar": {
      "display": "[none]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-solid)]"
    }
  }
})),
"Content": cx("ark-reference-scroll-area-Content", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[1rem]",
    "paddingBlock": "[0.75rem]",
    "paddingInlineStart": "[1rem]",
    "paddingInlineEnd": "[1.5rem]"
  }
})),
"Paragraph": cx("ark-reference-scroll-area-Paragraph", css({
  "&": {
    "margin": "[0]",
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.375rem]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"Scrollbar": cx("ark-reference-scroll-area-Scrollbar", css({
  "&": {
    "display": "[flex]",
    "position": "[relative]",
    "backgroundColor": "[var(--demo-neutral-muted)]",
    "borderRadius": "[0.375rem]",
    "margin": "[0.5rem]",
    "opacity": "[0]",
    "transition": "[opacity 150ms]",
    "pointerEvents": "[none]",
    "&::before": {
      "content": "['']",
      "position": "[absolute]"
    },
    "&[data-scrolling]": {
      "transitionDuration": "[0ms]"
    },
    "&[data-hover], &[data-scrolling]": {
      "opacity": "[1]",
      "pointerEvents": "[auto]"
    },
    "&[data-orientation='vertical']": {
      "width": "[0.25rem]",
      "&::before": {
        "width": "[1.25rem]",
        "height": "[100%]",
        "left": "[50%]",
        "transform": "[translateX(-50%)]"
      },
      "&:not([data-overflow-y])": {
        "display": "[none]"
      }
    },
    "&[data-orientation='horizontal']": {
      "height": "[0.25rem]",
      "&::before": {
        "width": "[100%]",
        "height": "[1.25rem]",
        "left": "[0]",
        "right": "[0]",
        "bottom": "[-0.5rem]"
      },
      "&:not([data-overflow-x])": {
        "display": "[none]"
      }
    }
  }
})),
"Thumb": cx("ark-reference-scroll-area-Thumb", css({
  "&": {
    "width": "[100%]",
    "borderRadius": "[inherit]",
    "backgroundColor": "[var(--demo-neutral-solid)]",
    "[data-orientation='horizontal'] &": {
      "width": "[unset]",
      "height": "[100%]"
    }
  }
})),
"Corner": cx("ark-reference-scroll-area-Corner", css({
  "&": {
    "backgroundColor": "[transparent]"
  }
})),
} as const;
export default styles;
