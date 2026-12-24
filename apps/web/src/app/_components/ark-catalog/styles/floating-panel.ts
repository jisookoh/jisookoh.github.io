// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Trigger": cx("ark-reference-floating-panel-Trigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "padding": "[0.5rem 1rem]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "borderRadius": "[0.375rem]",
    "border": "[1px solid var(--demo-border)]",
    "color": "[var(--demo-neutral-fg)]",
    "&:hover": {
      "backgroundColor": "[var(--demo-neutral-subtle)]"
    }
  }
})),
"Positioner": cx("ark-reference-floating-panel-Positioner", css({
  "&": {
    "zIndex": "[var(--demo-popover-z-index)]"
  }
})),
"Content": cx("ark-reference-floating-panel-Content", css({
  "&": {
    "backgroundColor": "[var(--demo-bg-popover)]",
    "borderRadius": "[0.5rem]",
    "border": "[1px solid var(--demo-border)]",
    "width": "[100%]",
    "boxShadow": "[var(--demo-shadow-lg)]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "outline": "[none]",
    "&[data-topmost]": {
      "zIndex": "[999999]"
    },
    "&[data-behind]": {
      "opacity": "[0.4]"
    }
  }
})),
"Header": cx("ark-reference-floating-panel-Header", css({
  "&": {
    "paddingBlock": "[0.5rem]",
    "paddingInline": "[1rem]",
    "backgroundColor": "[var(--demo-neutral-subtle)]",
    "borderBottom": "[1px solid var(--demo-border)]",
    "display": "[flex]",
    "justifyContent": "[space-between]",
    "alignItems": "[center]",
    "borderTopLeftRadius": "[0.5rem]",
    "borderTopRightRadius": "[0.5rem]",
    "cursor": "[grab]",
    "&:active": {
      "cursor": "[grabbing]"
    }
  }
})),
"Title": cx("ark-reference-floating-panel-Title", css({
  "&": {
    "fontWeight": "[500]",
    "fontSize": "[0.875rem]",
    "color": "[var(--demo-neutral-fg)]",
    "display": "[flex]",
    "alignItems": "[center]",
    "gap": "[0.5rem]",
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]",
      "color": "[var(--demo-neutral-solid)]"
    }
  }
})),
"Control": cx("ark-reference-floating-panel-Control", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "gap": "[0.25rem]"
  }
})),
"ControlButton": cx("ark-reference-floating-panel-ControlButton", css({
  "&": {
    "width": "[1.5rem]",
    "height": "[1.5rem]",
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "padding": "[0]",
    "border": "[1px solid var(--demo-border)]",
    "borderRadius": "[0.25rem]",
    "backgroundColor": "[var(--demo-bg-popover)]",
    "color": "[var(--demo-neutral-fg)]",
    "&:hover": {
      "backgroundColor": "[var(--demo-neutral-subtle)]"
    },
    "& svg": {
      "width": "[0.875rem]",
      "height": "[0.875rem]"
    }
  }
})),
"Body": cx("ark-reference-floating-panel-Body", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[1rem]",
    "padding": "[1rem]",
    "overflow": "[auto]",
    "flex": "[1 1 auto]",
    "fontSize": "[0.875rem]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"ResizeTrigger": cx("ark-reference-floating-panel-ResizeTrigger", css({
  "&": {
    "&[data-axis='n'], &[data-axis='s']": {
      "height": "[6px]",
      "maxWidth": "[90%]"
    },
    "&[data-axis='e'], &[data-axis='w']": {
      "width": "[6px]",
      "maxHeight": "[90%]"
    },
    "&[data-axis='ne'], &[data-axis='nw'], &[data-axis='se'], &[data-axis='sw']": {
      "width": "[10px]",
      "height": "[10px]"
    }
  }
})),
} as const;
export default styles;
