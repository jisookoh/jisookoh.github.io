// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-tree-view-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "--tree-item-gap": "0.5rem",
    "--tree-indentation": "1rem",
    "--tree-padding-inline": "0.75rem",
    "--tree-padding-block": "0.375rem",
    "--tree-icon-size": "1rem",
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.5rem]",
    "width": "[100%]",
    "maxWidth": "[20rem]"
  }
})),
"Label": cx("ark-reference-tree-view-Label", css({
  "&": {
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]",
    "userSelect": "[none]"
  }
})),
"Tree": cx("ark-reference-tree-view-Tree", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "& svg": {
      "width": "[var(--tree-icon-size)]",
      "height": "[var(--tree-icon-size)]",
      "flexShrink": "[0]"
    }
  }
})),
"Branch": cx("ark-reference-tree-view-Branch", css({
  "&": {
    "position": "[relative]"
  }
})),
"BranchControl": cx("ark-reference-tree-view-BranchControl", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "gap": "[var(--tree-item-gap)]",
    "borderRadius": "[0.375rem]",
    "userSelect": "[none]",
    "position": "[relative]",
    "cursor": "[pointer]",
    "width": "[100%]",
    "border": "[none]",
    "background": "[transparent]",
    "font": "[inherit]",
    "color": "[var(--demo-neutral-fg)]",
    "textAlign": "[start]",
    "--tree-depth": "calc(var(--depth) - 1)",
    "--tree-indentation-offset": "calc(var(--tree-indentation) * var(--tree-depth))",
    "--tree-icon-offset": "calc(var(--tree-icon-size) * var(--tree-depth) * 0.5)",
    "--tree-offset": "calc(var(--tree-padding-inline) + var(--tree-indentation-offset) + var(--tree-icon-offset))",
    "paddingInlineStart": "[var(--tree-offset)]",
    "paddingInlineEnd": "[var(--tree-padding-inline)]",
    "paddingBlock": "[var(--tree-padding-block)]",
    "&:hover": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[-2px]"
    },
    "&[data-selected]": {
      "background": "[var(--demo-neutral-subtle)]",
      "color": "[var(--demo-coral-fg)]"
    },
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]",
      "cursor": "[not-allowed]"
    }
  }
})),
"BranchContent": cx("ark-reference-tree-view-BranchContent", css({
  "&": {
    "position": "[relative]",
    "&[data-state='open']": {
      "animation": "[ark-reference-tree-view-expand-height 150ms ease-out, ark-reference-tree-view-fade-in 150ms ease-out]"
    },
    "&[data-state='closed']": {
      "animation": "[ark-reference-tree-view-collapse-height 150ms ease-out, ark-reference-tree-view-fade-out 150ms ease-out]"
    },
    "&[data-state]:is([data-animate='false'] *)": {
      "animation": "[none]"
    }
  }
})),
"BranchIndentGuide": cx("ark-reference-tree-view-BranchIndentGuide", css({
  "&": {
    "height": "[100%]",
    "width": "[1px]",
    "background": "[var(--demo-border)]",
    "position": "[absolute]",
    "zIndex": "[1]",
    "--tree-depth": "calc(var(--depth) - 1)",
    "--tree-indentation-offset": "calc(var(--tree-indentation) * var(--tree-depth))",
    "--tree-offset": "calc(var(--tree-padding-inline) + var(--tree-indentation-offset))",
    "--tree-icon-offset": "calc(var(--tree-icon-size) * 0.5 * var(--depth))",
    "insetInlineStart": "[calc(var(--tree-offset) + var(--tree-icon-offset))]"
  }
})),
"BranchIndicator": cx("ark-reference-tree-view-BranchIndicator", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "color": "[var(--demo-neutral-emphasized)]",
    "transformOrigin": "[center]",
    "transition": "[transform 150ms ease]",
    "&[data-state='open']": {
      "transform": "[rotate(90deg)]"
    },
    "& svg": {
      "width": "[0.875rem]",
      "height": "[0.875rem]"
    }
  }
})),
"Loader": cx("ark-reference-tree-view-Loader", css({
  "&": {
    "animation": "[ark-reference-tree-view-spin 1s infinite]"
  }
})),
"BranchTrigger": cx("ark-reference-tree-view-BranchTrigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]"
  }
})),
"BranchText": cx("ark-reference-tree-view-BranchText", css({
  "&": {
    "flex": "[1]",
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "gap": "[var(--tree-item-gap)]",
    "overflow": "[hidden]",
    "textOverflow": "[ellipsis]",
    "whiteSpace": "[nowrap]"
  }
})),
"Item": cx("ark-reference-tree-view-Item", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "gap": "[var(--tree-item-gap)]",
    "borderRadius": "[0.375rem]",
    "userSelect": "[none]",
    "position": "[relative]",
    "cursor": "[pointer]",
    "width": "[100%]",
    "border": "[none]",
    "background": "[transparent]",
    "font": "[inherit]",
    "color": "[var(--demo-neutral-fg)]",
    "textAlign": "[start]",
    "textDecoration": "[none]",
    "--tree-depth": "calc(var(--depth) - 1)",
    "--tree-indentation-offset": "calc(var(--tree-indentation) * var(--tree-depth))",
    "--tree-icon-offset": "calc(var(--tree-icon-size) * var(--tree-depth) * 0.5)",
    "--tree-offset": "calc(var(--tree-padding-inline) + var(--tree-indentation-offset) + var(--tree-icon-offset))",
    "paddingInlineStart": "[var(--tree-offset)]",
    "paddingInlineEnd": "[var(--tree-padding-inline)]",
    "paddingBlock": "[var(--tree-padding-block)]",
    "&:hover": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[-2px]"
    },
    "&[data-selected]": {
      "background": "[var(--demo-neutral-subtle)]",
      "color": "[var(--demo-coral-fg)]"
    },
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]",
      "cursor": "[not-allowed]"
    }
  }
})),
"ItemIndicator": cx("ark-reference-tree-view-ItemIndicator", css({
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
"ItemText": cx("ark-reference-tree-view-ItemText", css({
  "&": {
    "flex": "[1]",
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "gap": "[var(--tree-item-gap)]",
    "overflow": "[hidden]",
    "textOverflow": "[ellipsis]",
    "whiteSpace": "[nowrap]"
  }
})),
"NodeCheckbox": cx("ark-reference-tree-view-NodeCheckbox", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "flexShrink": "[0]",
    "width": "[1rem]",
    "height": "[1rem]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[0.25rem]",
    "background": "[var(--demo-bg-checkbox)]",
    "color": "[var(--demo-coral-contrast)]",
    "cursor": "[pointer]",
    "&[data-state='checked'], &[data-state='indeterminate']": {
      "background": "[var(--demo-coral-solid)]",
      "borderColor": "[var(--demo-coral-solid)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[2px]"
    },
    "& svg": {
      "width": "[0.75rem]",
      "height": "[0.75rem]"
    }
  }
})),
"NodeCheckboxIndicator": cx("ark-reference-tree-view-NodeCheckboxIndicator", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]"
  }
})),
"ActionGroup": cx("ark-reference-tree-view-ActionGroup", css({
  "&": {
    "display": "[flex]",
    "gap": "[0.25rem]",
    "flexShrink": "[0]",
    "opacity": "[0]",
    ":where(.ark-reference-tree-view-BranchControl, .ark-reference-tree-view-Item):hover &, :where(.ark-reference-tree-view-BranchControl, .ark-reference-tree-view-Item):focus-within &": {
      "opacity": "[1]"
    }
  }
})),
"Action": cx("ark-reference-tree-view-Action", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "width": "[1.25rem]",
    "height": "[1.25rem]",
    "padding": "[0]",
    "border": "[none]",
    "borderRadius": "[0.25rem]",
    "background": "[transparent]",
    "color": "[var(--demo-neutral-fg)]",
    "cursor": "[pointer]",
    "flexShrink": "[0]",
    "& svg": {
      "width": "[0.875rem]",
      "height": "[0.875rem]"
    }
  }
})),
"NodeRenameInput": cx("ark-reference-tree-view-NodeRenameInput", css({
  "&": {
    "flex": "[1]",
    "minWidth": "[0]",
    "height": "[1.25rem]",
    "paddingInline": "[0.25rem]",
    "paddingBlock": "[0]",
    "marginBlock": "[-1px]",
    "fontSize": "[inherit]",
    "lineHeight": "[inherit]",
    "border": "[1px solid var(--demo-coral-solid)]",
    "borderRadius": "[0.25rem]",
    "background": "[var(--demo-bg-popover)]",
    "color": "[var(--demo-neutral-fg)]",
    "outline": "[none]",
    "boxSizing": "[content-box]",
    "&:focus": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[-1px]"
    }
  }
})),
} as const;
export default styles;
