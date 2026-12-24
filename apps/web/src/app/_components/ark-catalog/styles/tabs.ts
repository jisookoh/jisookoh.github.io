// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-tabs-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "display": "[grid]",
    "width": "[100%]",
    "maxWidth": "[32rem]",
    "&[data-orientation='horizontal']": {
      "gridTemplateAreas": "['list' 'content']",
      "gridTemplateRows": "[auto 1fr]"
    },
    "&[data-orientation='vertical']": {
      "gridTemplateAreas": "['list content']",
      "gridTemplateColumns": "[auto 1fr]"
    }
  }
})),
"List": cx("ark-reference-tabs-List", css({
  "&": {
    "gridArea": "[list]",
    "justifySelf": "[start]",
    "display": "[inline-flex]",
    "position": "[relative]",
    "isolation": "[isolate]",
    "gap": "[0.25rem]",
    "&[data-orientation='horizontal']": {
      "flexDirection": "[row]"
    },
    "&[data-orientation='vertical']": {
      "flexDirection": "[column]"
    }
  }
})),
"Trigger": cx("ark-reference-tabs-Trigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "gap": "[0.5rem]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "fontFamily": "[inherit]",
    "background": "[transparent]",
    "border": "[none]",
    "borderRadius": "[0.375rem]",
    "paddingInline": "[0.75rem]",
    "height": "[2rem]",
    "whiteSpace": "[nowrap]",
    "userSelect": "[none]",
    "&:is(a)": {
      "color": "[inherit]"
    },
    "&[data-orientation='vertical']": {
      "justifyContent": "[flex-start]",
      "width": "[100%]",
      "paddingBlock": "[0.5rem]"
    },
    "&[data-selected]": {
      "background": "[var(--demo-coral-subtle)]",
      "color": "[var(--demo-coral-fg)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[2px]"
    },
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "cursor": "[not-allowed]",
      "filter": "[grayscale(100%)]"
    }
  }
})),
"TriggerIndicator": cx("ark-reference-tabs-TriggerIndicator", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "gap": "[0.5rem]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "fontFamily": "[inherit]",
    "background": "[transparent]",
    "border": "[none]",
    "borderRadius": "[0.375rem]",
    "paddingInline": "[0.75rem]",
    "height": "[2rem]",
    "whiteSpace": "[nowrap]",
    "userSelect": "[none]",
    "&[data-orientation='vertical']": {
      "justifyContent": "[flex-start]",
      "width": "[100%]",
      "paddingBlock": "[0.5rem]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[2px]"
    },
    "&[data-selected]": {
      "color": "[var(--demo-coral-fg)]"
    }
  }
})),
"Indicator": cx("ark-reference-tabs-Indicator", css({
  "&": {
    "position": "[absolute]",
    "zIndex": "[-1]",
    "background": "[var(--demo-coral-subtle)]",
    "borderRadius": "[0.375rem]",
    "transitionProperty": "[width, height, left, top]",
    "transitionDuration": "[200ms]",
    "transitionTimingFunction": "[ease-out]",
    "&[data-orientation='horizontal']": {
      "height": "[2rem]",
      "width": "[var(--width)]"
    },
    "&[data-orientation='vertical']": {
      "width": "[calc(100% - 0.5rem)]",
      "height": "[var(--height)]"
    }
  }
})),
"Content": cx("ark-reference-tabs-Content", css({
  "&": {
    "gridArea": "[content]",
    "paddingBlock": "[0.725rem]",
    "outline": "[none]",
    "fontSize": "[0.875rem]",
    "&[data-orientation='vertical']": {
      "paddingInlineStart": "[1rem]",
      "paddingBlock": "[0]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[-2px]",
      "borderRadius": "[0.25rem]"
    }
  }
})),
} as const;
export default styles;
