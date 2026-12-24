// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-select-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.375rem]",
    "width": "[100%]",
    "maxWidth": "[16rem]"
  }
})),
"Label": cx("ark-reference-select-Label", css({
  "&": {
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]",
    "userSelect": "[none]"
  }
})),
"Control": cx("ark-reference-select-Control", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "width": "[100%]",
    "gap": "[0.5rem]",
    "position": "[relative]"
  }
})),
"Trigger": cx("ark-reference-select-Trigger", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "width": "[100%]",
    "justifyContent": "[space-between]",
    "gap": "[0.5rem]",
    "padding": "[0.5rem 0.75rem]",
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "fontFamily": "[inherit]",
    "background": "[transparent]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[0.375rem]",
    "color": "[var(--demo-neutral-fg)]",
    "outline": "[none]",
    "userSelect": "[none]",
    "transition": "[border-color 0.15s ease, box-shadow 0.15s ease]",
    "&:focus-visible": {
      "borderColor": "[var(--demo-coral-solid)]",
      "boxShadow": "[0 0 0 1px var(--demo-coral-solid)]"
    },
    "&[data-placeholder-shown]": {
      "color": "[var(--demo-neutral-emphasized)]"
    },
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]"
    },
    "&[data-invalid]": {
      "borderColor": "[var(--demo-error)]",
      "&:focus-visible": {
        "borderColor": "[var(--demo-error)]",
        "boxShadow": "[0 0 0 1px var(--demo-error)]"
      }
    },
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]",
      "color": "[var(--demo-neutral-emphasized)]"
    }
  }
})),
"ValueText": cx("ark-reference-select-ValueText", css({
  "&": {
    "overflow": "[hidden]",
    "textOverflow": "[ellipsis]",
    "whiteSpace": "[nowrap]"
  }
})),
"Indicators": cx("ark-reference-select-Indicators", css({
  "&": {
    "position": "[absolute]",
    "top": "[50%]",
    "right": "[0.725rem]",
    "transform": "[translateY(-50%)]",
    "display": "[flex]",
    "pointerEvents": "[none]",
    "alignItems": "[center]",
    "gap": "[8px]"
  }
})),
"Indicator": cx("ark-reference-select-Indicator", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "color": "[var(--demo-neutral-emphasized)]",
    "flexShrink": "[0]",
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]"
    }
  }
})),
"ClearTrigger": cx("ark-reference-select-ClearTrigger", css({
  "&": {
    "color": "[var(--demo-neutral-emphasized)]",
    "border": "[0]",
    "background": "[transparent]",
    "transition": "[color 0.15s ease]",
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "pointerEvents": "[auto]",
    "&:hover": {
      "color": "[var(--demo-neutral-fg)]"
    },
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]"
    }
  }
})),
"Content": cx("ark-reference-select-Content", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.25rem]",
    "padding": "[0.25rem]",
    "minWidth": "[var(--reference-width)]",
    "background": "[var(--demo-bg-popover)]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[0.375rem]",
    "boxShadow": "[var(--demo-shadow-md)]",
    "zIndex": "[calc(var(--demo-popover-z-index) + var(--layer-index, 0))]",
    "maxHeight": "[min(var(--available-height, 300px), 300px)]",
    "overflowY": "[auto]",
    "outline": "[none]",
    "scrollbarWidth": "[thin]",
    "scrollbarColor": "[var(--demo-border-emphasized) var(--demo-bg-popover)]",
    "&::-webkit-scrollbar": {
      "width": "[8px]",
      "background": "[var(--demo-bg-popover)]",
      "borderRadius": "[4px]"
    },
    "&::-webkit-scrollbar-thumb": {
      "borderRadius": "[0.375rem]"
    },
    "&[data-state='open']": {
      "animation": "[ark-reference-select-scale-fade-in 0.15s ease-out]"
    },
    "&[data-state='closed']": {
      "animation": "[ark-reference-select-scale-fade-out 0.1s ease-in]"
    }
  }
})),
"ItemGroup": cx("ark-reference-select-ItemGroup", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "& + &": {
      "marginTop": "[0.5rem]"
    }
  }
})),
"ItemGroupLabel": cx("ark-reference-select-ItemGroupLabel", css({
  "&": {
    "padding": "[0.375rem 0.5rem]",
    "fontSize": "[0.75rem]",
    "fontWeight": "[600]",
    "color": "[var(--demo-neutral-emphasized)]",
    "textTransform": "[uppercase]",
    "letterSpacing": "[0.025em]"
  }
})),
"Item": cx("ark-reference-select-Item", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[space-between]",
    "gap": "[0.5rem]",
    "padding": "[0.5rem 0.5rem]",
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "borderRadius": "[0.25rem]",
    "userSelect": "[none]",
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
"ItemText": cx("ark-reference-select-ItemText", css({
  "&": {
    "flex": "[1]",
    "overflow": "[hidden]",
    "textOverflow": "[ellipsis]",
    "whiteSpace": "[nowrap]"
  }
})),
"ItemIndicator": cx("ark-reference-select-ItemIndicator", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "color": "[var(--demo-coral-solid)]",
    "flexShrink": "[0]"
  }
})),
} as const;
export default styles;
