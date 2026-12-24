// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-listbox-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.375rem]",
    "width": "[100%]",
    "&[data-orientation='vertical']": {
      "maxWidth": "[16rem]"
    }
  }
})),
"Label": cx("ark-reference-listbox-Label", css({
  "&": {
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]",
    "userSelect": "[none]"
  }
})),
"ValueText": cx("ark-reference-listbox-ValueText", css({
  "&": {
    "fontWeight": "[400]",
    "color": "[var(--demo-coral-fg)]"
  }
})),
"Content": cx("ark-reference-listbox-Content", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "padding": "[0.25rem]",
    "background": "[var(--demo-bg-popover)]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[0.375rem]",
    "maxHeight": "[18rem]",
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
      "borderRadius": "[0.375rem]",
      "background": "[var(--demo-border-emphasized)]"
    },
    "&[data-orientation='horizontal']": {
      "flexDirection": "[row]",
      "maxHeight": "[none]",
      "maxWidth": "[max-content]",
      "overflowX": "[auto]",
      "overflowY": "[hidden]"
    }
  }
})),
"ItemCard": cx("ark-reference-listbox-ItemCard", css({
  "&": {
    "position": "[relative]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.25rem]",
    "padding": "[0.5rem]",
    "borderRadius": "[0.375rem]",
    "userSelect": "[none]",
    "outline": "[none]",
    "&:is(:hover, [data-highlighted])": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&[data-state='checked']": {
      "outline": "[2px solid var(--demo-coral-solid)]",
      "outlineOffset": "[-2px]"
    },
    "&[data-disabled]": {
      "filter": "[grayscale(100%)]",
      "opacity": "[0.5]"
    }
  }
})),
"ItemCardImage": cx("ark-reference-listbox-ItemCardImage", css({
  "&": {
    "width": "[150px]",
    "height": "[150px]",
    "objectFit": "[cover]",
    "borderRadius": "[0.25rem]"
  }
})),
"ItemCardTitle": cx("ark-reference-listbox-ItemCardTitle", css({
  "&": {
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]",
    "overflow": "[hidden]",
    "textOverflow": "[ellipsis]",
    "whiteSpace": "[nowrap]",
    "maxWidth": "[150px]"
  }
})),
"ItemCardArtist": cx("ark-reference-listbox-ItemCardArtist", css({
  "&": {
    "fontSize": "[0.75rem]",
    "color": "[var(--demo-neutral-emphasized)]",
    "overflow": "[hidden]",
    "textOverflow": "[ellipsis]",
    "whiteSpace": "[nowrap]",
    "maxWidth": "[150px]"
  }
})),
"ItemCardIndicator": cx("ark-reference-listbox-ItemCardIndicator", css({
  "&": {
    "position": "[absolute]",
    "top": "[0.75rem]",
    "right": "[0.75rem]",
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "width": "[1.25rem]",
    "height": "[1.25rem]",
    "background": "[var(--demo-coral-solid)]",
    "color": "[white]",
    "borderRadius": "[9999px]",
    "& svg": {
      "width": "[0.75rem]",
      "height": "[0.75rem]"
    }
  }
})),
"SelectAllHeader": cx("ark-reference-listbox-SelectAllHeader", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "gap": "[0.5rem]",
    "minHeight": "[2.5rem]",
    "border": "[none]",
    "borderRadius": "[0.25rem]",
    "background": "[transparent]"
  }
})),
"Empty": cx("ark-reference-listbox-Empty", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "padding": "[1.5rem 1rem]",
    "fontSize": "[0.875rem]",
    "color": "[var(--demo-neutral-emphasized)]"
  }
})),
"SelectAllHeaderIndicator": cx("ark-reference-listbox-SelectAllHeaderIndicator", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "width": "[1.25rem]",
    "height": "[1.25rem]",
    "border": "[1px solid transparent]",
    "background": "[var(--demo-coral-solid)]",
    "color": "[white]",
    "borderRadius": "[0.25rem]",
    "& svg": {
      "width": "[0.875rem]",
      "height": "[0.875rem]"
    },
    "&:empty": {
      "background": "[transparent]",
      "borderColor": "[var(--demo-border-emphasized)]"
    }
  }
})),
"GridContent": cx("ark-reference-listbox-GridContent", css({
  "&": {
    "display": "[grid]",
    "gridTemplateColumns": "[repeat(var(--column-count, 5), 1fr)]",
    "gap": "[0.25rem]",
    "padding": "[0.5rem]",
    "background": "[var(--demo-bg-popover)]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[0.375rem]",
    "maxWidth": "[max-content]",
    "outline": "[none]"
  }
})),
"GridItem": cx("ark-reference-listbox-GridItem", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "width": "[2.5rem]",
    "height": "[2.5rem]",
    "fontSize": "[1.25rem]",
    "borderRadius": "[0.375rem]",
    "userSelect": "[none]",
    "outline": "[none]",
    "&:hover": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&[data-highlighted]": {
      "outline": "[2px solid var(--demo-coral-solid)]",
      "outlineOffset": "[-2px]"
    },
    "&[data-state='checked']": {
      "background": "[var(--demo-coral-subtle)]"
    },
    "&[data-disabled]": {
      "opacity": "[0.5]"
    }
  }
})),
"ItemGroup": cx("ark-reference-listbox-ItemGroup", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "& + &": {
      "marginTop": "[0.5rem]"
    }
  }
})),
"ItemGroupLabel": cx("ark-reference-listbox-ItemGroupLabel", css({
  "&": {
    "padding": "[0.375rem 0.5rem]",
    "fontSize": "[0.75rem]",
    "fontWeight": "[600]",
    "color": "[var(--demo-neutral-emphasized)]",
    "textTransform": "[uppercase]",
    "letterSpacing": "[0.025em]"
  }
})),
"Item": cx("ark-reference-listbox-Item", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[space-between]",
    "gap": "[0.5rem]",
    "minHeight": "[2rem]",
    "paddingInline": "[0.5rem]",
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "borderRadius": "[0.25rem]",
    "userSelect": "[none]",
    "outline": "[none]",
    "&:is(:hover, [data-highlighted])": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&[data-state='checked']": {
      "color": "[var(--demo-coral-fg)]"
    },
    "&[data-disabled]": {
      "filter": "[grayscale(100%)]",
      "opacity": "[0.5]"
    }
  }
})),
"ItemText": cx("ark-reference-listbox-ItemText", css({
  "&": {
    "flex": "[1]",
    "overflow": "[hidden]",
    "textOverflow": "[ellipsis]",
    "whiteSpace": "[nowrap]"
  }
})),
"ItemIndicator": cx("ark-reference-listbox-ItemIndicator", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "color": "[var(--demo-coral-solid)]",
    "flexShrink": "[0]",
    "& svg": {
      "width": "[0.875rem]",
      "height": "[0.875rem]"
    }
  }
})),
} as const;
export default styles;
