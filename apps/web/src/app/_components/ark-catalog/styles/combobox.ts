// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-combobox-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.375rem]",
    "width": "[100%]",
    "maxWidth": "[16rem]"
  }
})),
"Label": cx("ark-reference-combobox-Label", css({
  "&": {
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]",
    "userSelect": "[none]"
  }
})),
"Control": cx("ark-reference-combobox-Control", css({
  "&": {
    "position": "[relative]"
  }
})),
"Input": cx("ark-reference-combobox-Input", css({
  "&": {
    "boxSizing": "[border-box]",
    "width": "[100%]",
    "minWidth": "[0]",
    "height": "[2.5rem]",
    "padding": "[0 0.75rem]",
    "paddingRight": "[4rem]",
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "fontFamily": "[inherit]",
    "background": "[transparent]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[0.375rem]",
    "color": "[var(--demo-neutral-fg)]",
    "outline": "[none]",
    "transition": "[border-color 0.15s ease, box-shadow 0.15s ease]",
    "&::placeholder": {
      "color": "[var(--demo-neutral-emphasized)]"
    },
    "&:focus": {
      "borderColor": "[var(--demo-coral-solid)]",
      "boxShadow": "[0 0 0 1px var(--demo-coral-solid)]"
    },
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]"
    },
    "&[data-invalid]": {
      "borderColor": "[var(--demo-error)]",
      "&:focus": {
        "borderColor": "[var(--demo-error)]",
        "boxShadow": "[0 0 0 1px var(--demo-error)]"
      }
    }
  }
})),
"Indicators": cx("ark-reference-combobox-Indicators", css({
  "&": {
    "position": "[absolute]",
    "top": "[50%]",
    "right": "[0.5rem]",
    "transform": "[translateY(-50%)]",
    "display": "[flex]",
    "pointerEvents": "[none]",
    "alignItems": "[center]",
    "gap": "[2px]"
  }
})),
"Trigger": cx("ark-reference-combobox-Trigger", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "color": "[var(--demo-neutral-emphasized)]",
    "background": "[transparent]",
    "border": "[0]",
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
"ClearTrigger": cx("ark-reference-combobox-ClearTrigger", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "color": "[var(--demo-neutral-emphasized)]",
    "background": "[transparent]",
    "border": "[0]",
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
"Content": cx("ark-reference-combobox-Content", css({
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
    "overscrollBehavior": "[contain]",
    "scrollPaddingBlock": "[0.25rem]",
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
      "animation": "[ark-reference-combobox-scale-fade-in 0.15s ease-out]"
    }
  }
})),
"ItemGroup": cx("ark-reference-combobox-ItemGroup", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "& + &": {
      "marginTop": "[0.5rem]"
    }
  }
})),
"ItemGroupLabel": cx("ark-reference-combobox-ItemGroupLabel", css({
  "&": {
    "padding": "[0.375rem 0.5rem]",
    "fontSize": "[0.75rem]",
    "fontWeight": "[600]",
    "color": "[var(--demo-neutral-emphasized)]",
    "textTransform": "[uppercase]",
    "letterSpacing": "[0.025em]"
  }
})),
"Item": cx("ark-reference-combobox-Item", css({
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
    "&[data-state='checked']": {
      "color": "[var(--demo-coral-fg)]"
    },
    "&[data-disabled]": {
      "color": "[var(--demo-neutral-emphasized)]",
      "opacity": "[0.5]"
    },
    "& mark": {
      "background": "[transparent]",
      "color": "[inherit]",
      "fontWeight": "[600]",
      "textDecoration": "[underline]"
    }
  }
})),
"ItemText": cx("ark-reference-combobox-ItemText", css({
  "&": {
    "flex": "[1]",
    "overflow": "[hidden]",
    "textOverflow": "[ellipsis]",
    "whiteSpace": "[nowrap]"
  }
})),
"ItemIndicator": cx("ark-reference-combobox-ItemIndicator", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "color": "[var(--demo-coral-solid)]",
    "flexShrink": "[0]",
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]"
    }
  }
})),
"Tags": cx("ark-reference-combobox-Tags", css({
  "&": {
    "display": "[flex]",
    "flexWrap": "[wrap]",
    "gap": "[0.5rem]"
  }
})),
"Tag": cx("ark-reference-combobox-Tag", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "fontSize": "[0.75rem]",
    "lineHeight": "[1rem]",
    "fontWeight": "[500]",
    "padding": "[0.25rem 0.5rem]",
    "borderRadius": "[0.25rem]",
    "background": "[var(--demo-neutral-subtle)]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"TagPlaceholder": cx("ark-reference-combobox-TagPlaceholder", css({
  "&": {
    "color": "[var(--demo-neutral-emphasized)]",
    "fontSize": "[0.75rem]",
    "minHeight": "[24px]",
    "display": "[inline-flex]",
    "alignItems": "[center]"
  }
})),
"Status": cx("ark-reference-combobox-Status", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "gap": "[0.5rem]",
    "padding": "[0.5rem]",
    "fontSize": "[0.875rem]",
    "color": "[var(--demo-neutral-emphasized)]"
  }
})),
"Spinner": cx("ark-reference-combobox-Spinner", css({
  "&": {
    "width": "[1rem]",
    "height": "[1rem]",
    "animation": "[ark-reference-combobox-spin 1s linear infinite]"
  }
})),
"ItemTitle": cx("ark-reference-combobox-ItemTitle", css({
  "&": {
    "display": "[block]",
    "fontWeight": "[500]"
  }
})),
"ItemSubtitle": cx("ark-reference-combobox-ItemSubtitle", css({
  "&": {
    "display": "[block]",
    "fontSize": "[0.75rem]",
    "color": "[var(--demo-neutral-emphasized)]"
  }
})),
"Scroller": cx("ark-reference-combobox-Scroller", css({
  "&": {
    "boxSizing": "[border-box]",
    "height": "[min(300px, var(--total-size))]",
    "maxHeight": "[var(--available-height, 300px)]",
    "overflow": "[auto]",
    "overscrollBehavior": "[contain]",
    "scrollPaddingBlock": "[0.25rem]",
    "scrollbarWidth": "[thin]",
    "scrollbarColor": "[var(--demo-border-emphasized) var(--demo-bg-popover)]",
    "&::-webkit-scrollbar": {
      "width": "[8px]",
      "background": "[var(--demo-bg-popover)]",
      "borderRadius": "[4px]"
    },
    "&::-webkit-scrollbar-thumb": {
      "borderRadius": "[0.375rem]"
    }
  }
})),
} as const;
export default styles;
