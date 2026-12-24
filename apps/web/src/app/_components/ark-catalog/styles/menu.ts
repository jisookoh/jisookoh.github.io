// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Trigger": cx("ark-reference-menu-Trigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "gap": "[0.25rem]",
    "paddingInline": "[1rem]",
    "paddingBlock": "[0.5rem]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "fontFamily": "[inherit]",
    "lineHeight": "[1.25rem]",
    "borderRadius": "[0.375rem]",
    "userSelect": "[none]",
    "whiteSpace": "[nowrap]",
    "transition": "[background 150ms, border-color 150ms, color 150ms]",
    "background": "[transparent]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "color": "[var(--demo-neutral-fg)]",
    "&:is(:hover, [data-state='open']):not(:disabled, [data-disabled])": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[-1px]"
    },
    "&:is(:disabled, [data-disabled])": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]"
    }
  }
})),
"Indicator": cx("ark-reference-menu-Indicator", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]"
    }
  }
})),
"ContextTrigger": cx("ark-reference-menu-ContextTrigger", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "width": "[15rem]",
    "height": "[12rem]",
    "fontSize": "[0.875rem]",
    "border": "[1px dashed var(--demo-border-emphasized)]",
    "borderRadius": "[0.375rem]",
    "userSelect": "[none]"
  }
})),
"Content": cx("ark-reference-menu-Content", css({
  "&": {
    "--arrow-size": "10px",
    "position": "[relative]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "padding": "[0.25rem]",
    "minWidth": "[max(var(--reference-width), 10rem)]",
    "maxHeight": "[min(var(--available-height, 300px), 300px)]",
    "background": "[var(--demo-bg-popover)]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[0.375rem]",
    "boxShadow": "[var(--demo-shadow-md)]",
    "zIndex": "[calc(var(--demo-popover-z-index) + var(--layer-index, 0))]",
    "outline": "[none]",
    "transformOrigin": "[var(--transform-origin)]",
    "&[data-state='open']": {
      "animation": "[ark-reference-menu-scale-fade-in 0.15s ease-out]"
    },
    "&[data-state='closed']": {
      "animation": "[ark-reference-menu-scale-fade-out 0.1s ease-in]"
    }
  }
})),
"Arrow": cx("ark-reference-menu-Arrow", css({
  "&": {
    "--arrow-background": "var(--demo-bg-popover)",
    "--arrow-shadow-color": "var(--demo-border-emphasized)",
    "zIndex": "[-1]"
  }
})),
"ArrowTip": cx("ark-reference-menu-ArrowTip", css({
  "&": {
    "borderTop": "[1px solid var(--demo-border-emphasized)]",
    "borderLeft": "[1px solid var(--demo-border-emphasized)]"
  }
})),
"ItemGroup": cx("ark-reference-menu-ItemGroup", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "& + &": {
      "marginTop": "[0.5rem]"
    }
  }
})),
"ItemGroupLabel": cx("ark-reference-menu-ItemGroupLabel", css({
  "&": {
    "padding": "[0.375rem 0.5rem]",
    "fontSize": "[0.75rem]",
    "fontWeight": "[600]",
    "color": "[var(--demo-neutral-emphasized)]",
    "textTransform": "[uppercase]",
    "letterSpacing": "[0.025em]"
  }
})),
"Item": cx("ark-reference-menu-Item", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "gap": "[0.5rem]",
    "minHeight": "[2rem]",
    "paddingInline": "[0.725rem]",
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "borderRadius": "[0.25rem]",
    "userSelect": "[none]",
    "outline": "[none]",
    "color": "[var(--demo-neutral-fg)]",
    "textDecoration": "[none]",
    "&[data-highlighted]": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&[data-disabled]": {
      "color": "[var(--demo-neutral-emphasized)]",
      "opacity": "[0.5]"
    }
  }
})),
"TriggerItem": cx("ark-reference-menu-TriggerItem", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[space-between]",
    "gap": "[0.5rem]",
    "padding": "[0.5rem]",
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "borderRadius": "[0.25rem]",
    "userSelect": "[none]",
    "outline": "[none]",
    "&[data-highlighted]": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&::after": {
      "content": "['›']",
      "fontSize": "[1rem]",
      "color": "[var(--demo-neutral-emphasized)]"
    }
  }
})),
"CheckboxItem": cx("ark-reference-menu-CheckboxItem", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "gap": "[0.5rem]",
    "padding": "[0.5rem]",
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "borderRadius": "[0.25rem]",
    "userSelect": "[none]",
    "outline": "[none]",
    "&[data-highlighted]": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&[data-state='checked']": {
      "color": "[var(--demo-coral-fg)]"
    },
    "&[data-disabled]": {
      "color": "[var(--demo-neutral-emphasized)]",
      "opacity": "[0.5]"
    }
  }
})),
"RadioItem": cx("ark-reference-menu-RadioItem", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "gap": "[0.5rem]",
    "padding": "[0.5rem]",
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "borderRadius": "[0.25rem]",
    "userSelect": "[none]",
    "outline": "[none]",
    "&[data-highlighted]": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&[data-state='checked']": {
      "color": "[var(--demo-coral-fg)]"
    },
    "&[data-disabled]": {
      "color": "[var(--demo-neutral-emphasized)]",
      "opacity": "[0.5]"
    }
  }
})),
"ItemText": cx("ark-reference-menu-ItemText", css({
  "&": {
    "flex": "[1]",
    "overflow": "[hidden]",
    "textOverflow": "[ellipsis]",
    "whiteSpace": "[nowrap]"
  }
})),
"ItemIndicator": cx("ark-reference-menu-ItemIndicator", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "color": "[var(--demo-coral-solid)]",
    "flexShrink": "[0]",
    "width": "[1rem]",
    "height": "[1rem]",
    "& svg": {
      "width": "[0.875rem]",
      "height": "[0.875rem]"
    }
  }
})),
"Separator": cx("ark-reference-menu-Separator", css({
  "&": {
    "height": "[1px]",
    "marginBlock": "[0.25rem]",
    "border": "[0]",
    "background": "[var(--demo-border)]"
  }
})),
"MessageList": cx("ark-reference-menu-MessageList", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.25rem]",
    "width": "[100%]",
    "maxWidth": "[24rem]"
  }
})),
"MessageItem": cx("ark-reference-menu-MessageItem", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "gap": "[0.75rem]",
    "padding": "[0.625rem 0.75rem]",
    "border": "[1px solid var(--demo-border)]",
    "borderRadius": "[0.375rem]"
  }
})),
"MessageContent": cx("ark-reference-menu-MessageContent", css({
  "&": {
    "flex": "[1]",
    "minWidth": "[0]"
  }
})),
"MessageSender": cx("ark-reference-menu-MessageSender", css({
  "&": {
    "fontSize": "[0.8125rem]",
    "fontWeight": "[600]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"MessagePreview": cx("ark-reference-menu-MessagePreview", css({
  "&": {
    "fontSize": "[0.75rem]",
    "color": "[var(--demo-neutral-emphasized)]",
    "overflow": "[hidden]",
    "textOverflow": "[ellipsis]",
    "whiteSpace": "[nowrap]"
  }
})),
"MessageAction": cx("ark-reference-menu-MessageAction", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "flexShrink": "[0]",
    "width": "[1.75rem]",
    "height": "[1.75rem]",
    "border": "[none]",
    "borderRadius": "[0.25rem]",
    "background": "[transparent]",
    "color": "[var(--demo-neutral-emphasized)]",
    "cursor": "[pointer]",
    "transition": "[background 150ms]",
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]"
    },
    "&:hover": {
      "background": "[var(--demo-neutral-subtle)]"
    }
  }
})),
"Positioner": cx("ark-reference-menu-Positioner", css({
  "&": {}
})),
} as const;
export default styles;
