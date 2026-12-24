// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-splitter-Root", css({
  "&": {
    "--splitter-border-color": "var(--demo-border-emphasized)",
    "--splitter-thumb-color": "var(--demo-bg-thumb)",
    "--splitter-thumb-size": "0.5rem",
    "--splitter-thumb-inset": "calc(var(--splitter-thumb-size) * -0.5)",
    "--splitter-border-size": "1px",
    "--splitter-handle-size": "1.5rem",
    "display": "[flex]",
    "width": "[100%]",
    "minHeight": "[20rem]",
    "border": "[1px solid var(--demo-border)]"
  }
})),
"Panel": cx("ark-reference-splitter-Panel", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"ResizeTrigger": cx("ark-reference-splitter-ResizeTrigger", css({
  "&": {
    "outline": "[0]",
    "display": "[grid]",
    "placeItems": "[center]",
    "position": "[relative]",
    "background": "[transparent]",
    "border": "[none]",
    "padding": "[0]",
    "cursor": "[col-resize]",
    "&[data-orientation='horizontal']": {
      "minWidth": "[var(--splitter-thumb-size)]",
      "marginInline": "[var(--splitter-thumb-inset)]",
      "cursor": "[col-resize]"
    },
    "&[data-orientation='vertical']": {
      "minHeight": "[var(--splitter-thumb-size)]",
      "marginBlock": "[var(--splitter-thumb-inset)]",
      "cursor": "[row-resize]"
    },
    "&:focus": {
      "--splitter-border-color": "var(--demo-coral-emphasized)",
      "--splitter-thumb-color": "var(--demo-coral-solid)"
    },
    "&[data-dragging]": {
      "--splitter-border-color": "var(--demo-coral-emphasized)",
      "--splitter-thumb-color": "var(--demo-coral-solid)"
    },
    "&[data-disabled]": {
      "cursor": "[default]"
    },
    "&::before": {
      "content": "['']",
      "position": "[absolute]",
      "background": "[var(--splitter-border-color)]"
    },
    "&[data-orientation='horizontal']::before": {
      "insetInlineEnd": "[calc(var(--splitter-thumb-size) * 0.5)]",
      "insetBlock": "[0]",
      "insetInlineStart": "[auto]",
      "width": "[var(--splitter-border-size)]"
    },
    "&[data-orientation='vertical']::before": {
      "insetBlockEnd": "[calc(var(--splitter-thumb-size) * 0.5)]",
      "insetInline": "[0]",
      "insetBlockStart": "[auto]",
      "height": "[var(--splitter-border-size)]"
    }
  }
})),
"ResizeTriggerIndicator": cx("ark-reference-splitter-ResizeTriggerIndicator", css({
  "&": {
    "position": "[relative]",
    "borderRadius": "[9999px]",
    "background": "[var(--splitter-thumb-color)]",
    "boxShadow": "[var(--demo-shadow-sm)]",
    "border": "[1px solid var(--demo-border)]",
    "zIndex": "[1]",
    "&[data-orientation='horizontal']": {
      "width": "[100%]",
      "height": "[var(--splitter-handle-size)]"
    },
    "&[data-orientation='vertical']": {
      "width": "[var(--splitter-handle-size)]",
      "height": "[100%]"
    },
    "&[data-focus]:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[2px]"
    },
    "&[data-disabled]": {
      "visibility": "[hidden]"
    }
  }
})),
} as const;
export default styles;
