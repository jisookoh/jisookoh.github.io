// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-toc-Root", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[row]",
    "gap": "[2rem]",
    "alignItems": "[flex-start]",
    "width": "[100%]",
    "maxWidth": "[800px]",
    "position": "[relative]",
    "&[data-stacked]": {
      "flexDirection": "[column]",
      "alignItems": "[stretch]"
    }
  },
  "@media (max-width: 640px)": {
    "&": {
      "flexDirection": "[column]",
      "gap": "[1rem]",
      "maxWidth": "[100%]",
      "alignItems": "[stretch]"
    }
  }
})),
"Title": cx("ark-reference-toc-Title", css({
  "&": {
    "fontSize": "[0.6875rem]",
    "fontWeight": "[600]",
    "textTransform": "[uppercase]",
    "letterSpacing": "[0.06em]",
    "color": "[var(--demo-neutral-fg-muted)]",
    "paddingInline": "[0.5rem]"
  }
})),
"Nav": cx("ark-reference-toc-Nav", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.75rem]",
    "position": "[sticky]",
    "top": "[0]",
    "width": "[12rem]",
    "flexShrink": "[0]",
    "alignSelf": "[flex-start]",
    "maxHeight": "[calc(100vh - 2rem)]",
    "overflowY": "[auto]",
    "minHeight": "[0]"
  },
  "@media (max-width: 640px)": {
    "&": {
      "width": "[100%]",
      "order": "[-1]",
      "position": "[sticky]",
      "top": "[0]",
      "paddingBlock": "[0.5rem]",
      "paddingInline": "[1rem]",
      "alignSelf": "[stretch]",
      "gap": "[0.5rem]",
      "maxHeight": "[none]"
    }
  }
})),
"Content": cx("ark-reference-toc-Content", css({
  "&": {
    "minWidth": "[0]",
    "width": "[100%]",
    "minHeight": "[20rem]",
    "height": "[clamp(20rem, 50vh, 28rem)]",
    "overflowY": "[auto]",
    "paddingRight": "[1rem]",
    "overscrollBehavior": "[contain]",
    "& > * + *": {
      "marginTop": "[3rem]"
    },
    "scrollbarWidth": "[thin]",
    "scrollbarColor": "[var(--demo-neutral-muted) transparent]"
  },
  "@media (max-width: 640px)": {
    "&": {
      "flex": "[none]",
      "minHeight": "[16rem]",
      "height": "[clamp(16rem, 40vh, 22rem)]",
      "overflowY": "[auto]",
      "padding": "[0]",
      "width": "[100%]",
      "boxSizing": "[border-box]"
    }
  }
})),
"Heading": cx("ark-reference-toc-Heading", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "marginBottom": "[1em]",
    "&[data-depth='2']": {
      "fontWeight": "[600]",
      "fontSize": "[1.25rem]"
    },
    "&[data-depth='3']": {
      "fontWeight": "[500]",
      "fontSize": "[1rem]"
    }
  }
})),
"List": cx("ark-reference-toc-List", css({
  "&": {
    "listStyle": "[none]",
    "padding": "[0]",
    "margin": "[0]",
    "position": "[relative]"
  },
  "@media (max-width: 640px)": {
    "&": {
      "padding": "[0]"
    }
  }
})),
"Item": cx("ark-reference-toc-Item", css({
  "&": {
    "paddingInlineStart": "[0]"
  }
})),
"ItemNested": cx("ark-reference-toc-ItemNested", css({
  "&": {
    "paddingInlineStart": "[calc((var(--depth) - 2) * 1rem)]"
  }
})),
"Link": cx("ark-reference-toc-Link", css({
  "&": {
    "padding": "[0.3rem 0.5rem]",
    "paddingInlineStart": "[0.875rem]",
    "fontSize": "[0.875rem]",
    "color": "[var(--demo-neutral-fg-muted)]",
    "textDecoration": "[none]",
    "borderRadius": "[0.375rem]",
    "&:hover": {
      "color": "[var(--demo-neutral-fg)]"
    },
    "&[data-active]": {
      "color": "[var(--demo-coral-fg)]",
      "fontWeight": "[500]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[2px]"
    },
    "display": "[block]",
    "transition": "[color 0.15s]"
  }
})),
"LinkNumbered": cx("ark-reference-toc-LinkNumbered", css({
  "&": {
    "padding": "[0.3rem 0.5rem]",
    "paddingInlineStart": "[0.875rem]",
    "fontSize": "[0.875rem]",
    "color": "[var(--demo-neutral-fg-muted)]",
    "textDecoration": "[none]",
    "borderRadius": "[0.375rem]",
    "&:hover": {
      "color": "[var(--demo-neutral-fg)]"
    },
    "&[data-active]": {
      "color": "[var(--demo-coral-fg)]",
      "fontWeight": "[500]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[2px]"
    },
    "display": "[flex]",
    "alignItems": "[center]",
    "gap": "[0.5rem]",
    "transition": "[color 0.15s]"
  }
})),
"Number": cx("ark-reference-toc-Number", css({
  "&": {
    "fontVariantNumeric": "[tabular-nums]",
    "fontSize": "[0.6875rem]",
    "color": "[var(--demo-neutral-fg-muted)]",
    "minWidth": "[1.5rem]",
    "fontWeight": "[600]"
  }
})),
"TreeLink": cx("ark-reference-toc-TreeLink", css({
  "&": {
    "textDecoration": "[none]",
    "color": "[inherit]",
    "transition": "[color 0.15s]",
    "&[data-active]": {
      "color": "[var(--demo-coral-fg)]",
      "fontWeight": "[500]"
    }
  }
})),
"Indicator": cx("ark-reference-toc-Indicator", css({
  "&": {
    "position": "[absolute]",
    "top": "[var(--top)]",
    "left": "[0]",
    "height": "[var(--height)]",
    "width": "[2px]",
    "background": "[var(--demo-coral-solid)]",
    "borderRadius": "[9999px]",
    "transition": "[top 0.2s ease, height 0.2s ease]"
  }
})),
"DummyText": cx("ark-reference-toc-DummyText", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.75rem]",
    "marginTop": "[0.5rem]",
    "minHeight": "[10rem]"
  }
})),
"DummyLine": cx("ark-reference-toc-DummyLine", css({
  "&": {
    "height": "[0.5rem]",
    "background": "[var(--demo-neutral-subtle)]",
    "&:last-child": {
      "width": "[60%]"
    }
  }
})),
"MobileNav": cx("ark-reference-toc-MobileNav", css({
  "&": {
    "display": "[none]"
  },
  "@media (max-width: 640px)": {
    "&": {
      "display": "[block]",
      "position": "[sticky]",
      "top": "[0]",
      "paddingBlock": "[0.5rem]",
      "width": "[100%]"
    }
  }
})),
"NativeSelect": cx("ark-reference-toc-NativeSelect", css({
  "&": {
    "width": "[100%]",
    "padding": "[0.4rem 0.75rem]",
    "fontSize": "[0.875rem]",
    "color": "[var(--demo-neutral-fg)]",
    "background": "[transparent]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[0.5rem]",
    "cursor": "[pointer]",
    "&[data-active]": {
      "color": "[var(--demo-coral-fg)]",
      "fontWeight": "[500]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[2px]"
    }
  }
})),
"HoverRoot": cx("ark-reference-toc-HoverRoot", css({
  "&": {
    "gap": "[0]",
    "& .ark-reference-toc-Content": {
      "paddingRight": "[2rem]"
    }
  },
  "@media (max-width: 640px)": {
    "&": {
      "overflow": "[visible]"
    }
  }
})),
"NavHover": cx("ark-reference-toc-NavHover", css({
  "&": {
    "position": "[absolute]",
    "right": "[-0.5rem]",
    "top": "[50%]",
    "background": "[var(--colors-bg-default, #fff)]",
    "transform": "[translateY(-50%)]",
    "width": "[1.5rem]",
    "padding": "[1rem]",
    "borderRadius": "[0.75rem]",
    "overflow": "[hidden]",
    "zIndex": "[100]",
    "transition": "[width 0.2s ease]",
    "cursor": "[pointer]",
    "&[data-expanded]": {
      "width": "[12rem]",
      "background": "[var(--colors-bg-default)]",
      "boxShadow": "[0 6px 24px 0 rgba(0, 0, 0, 0.13), 0 3px 12px 0 rgba(0, 0, 0, 0.07)]",
      "borderRadius": "[1rem]",
      "cursor": "[default]"
    }
  },
  "@media (max-width: 640px)": {
    "&": {
      "right": "[0.5rem]",
      "&[data-expanded]": {
        "width": "[12rem]"
      }
    }
  }
})),
"HoverSwap": cx("ark-reference-toc-HoverSwap", css({
  "&": {
    "display": "[grid]",
    "& > *": {
      "gridArea": "[1 / 1]",
      "backfaceVisibility": "[hidden]",
      "transformOrigin": "[top center]"
    }
  }
})),
"HoverList": cx("ark-reference-toc-HoverList", css({
  "&": {
    "listStyle": "[none]",
    "padding": "[0]",
    "margin": "[0]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.125rem]",
    "background": "[var(--demo-bg-popover)]",
    "&[data-state='open']": {
      "animationName": "[ark-reference-toc-fade-in, ark-reference-toc-scale-in]",
      "animationDuration": "[0.2s]",
      "animationTimingFunction": "[ease-out]"
    },
    "&[data-state='closed']": {
      "animationName": "[ark-reference-toc-fade-out, ark-reference-toc-scale-out]",
      "animationDuration": "[0.1s]",
      "animationTimingFunction": "[ease-in]"
    }
  }
})),
"HoverSkeleton": cx("ark-reference-toc-HoverSkeleton", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.5rem]",
    "padding": "[0.125rem 0.25rem]",
    "color": "[var(--demo-neutral-fg-muted)]"
  }
})),
"HoverLink": cx("ark-reference-toc-HoverLink", css({
  "&": {
    "display": "[block]",
    "padding": "[0.2rem 0.25rem]",
    "fontSize": "[0.8125rem]",
    "textDecoration": "[none]",
    "borderRadius": "[0.3rem]",
    "whiteSpace": "[nowrap]",
    "color": "[var(--demo-neutral-fg-muted)]",
    "transition": "[color 0.15s, background 0.15s]",
    "&:hover": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&[data-active]": {
      "color": "[var(--demo-coral-fg)]",
      "fontWeight": "[500]",
      "background": "[color-mix(in srgb, var(--demo-coral-solid) 12%, transparent)]",
      "borderRadius": "[0.3rem]"
    }
  }
})),
"SkeletonBar": cx("ark-reference-toc-SkeletonBar", css({
  "&": {
    "display": "[block]",
    "height": "[2px]",
    "borderRadius": "[9999px]",
    "background": "[currentColor]",
    "opacity": "[0.3]",
    "width": "[calc(var(--depth) * 12px)]"
  }
})),
"TriggerContent": cx("ark-reference-toc-TriggerContent", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[flex-start]",
    "gap": "[0.5rem]",
    "flex": "[1]",
    "minWidth": "[0]"
  }
})),
"ProgressRing": cx("ark-reference-toc-ProgressRing", css({
  "&": {
    "flexShrink": "[0]",
    "color": "[var(--demo-neutral-fg-muted)]"
  }
})),
"TriggerLabel": cx("ark-reference-toc-TriggerLabel", css({
  "&": {
    "whiteSpace": "[nowrap]",
    "overflow": "[hidden]",
    "textOverflow": "[ellipsis]"
  }
})),
"ProgressIndexText": cx("ark-reference-toc-ProgressIndexText", css({
  "&": {
    "transformOrigin": "[center]",
    "transformBox": "[fill-box]"
  }
})),
"RootWithMobileNav": cx("ark-reference-toc-RootWithMobileNav", css({
  "@media (max-width: 640px)": {
    "& .ark-reference-toc-Nav": {
      "display": "[none]"
    }
  }
})),
"RailList": cx("ark-reference-toc-RailList", css({
  "&": {
    "listStyle": "[none]",
    "padding": "[0]",
    "margin": "[0]",
    "position": "[relative]"
  }
})),
"RailItem": cx("ark-reference-toc-RailItem", css({
  "&": {
    "paddingInlineStart": "[0]"
  }
})),
"RailLink": cx("ark-reference-toc-RailLink", css({
  "&": {
    "position": "[relative]",
    "display": "[block]",
    "paddingBlock": "[0.35rem]",
    "fontSize": "[0.8125rem]",
    "lineHeight": "[1.4]",
    "color": "[var(--demo-neutral-fg-muted)]",
    "textDecoration": "[none]",
    "transition": "[color 0.15s]",
    "&:hover": {
      "color": "[var(--demo-neutral-fg)]"
    },
    "&[data-active]": {
      "color": "[var(--demo-coral-fg)]"
    }
  },
  "&[data-active] .ark-reference-toc-RailSvg": {
    "stroke": "[var(--demo-coral-solid)]"
  }
})),
"RailSvg": cx("ark-reference-toc-RailSvg", css({
  "&": {
    "position": "[absolute]",
    "insetInlineStart": "[0]",
    "zIndex": "[-1]",
    "stroke": "[var(--demo-border-emphasized)]",
    "strokeWidth": "[1]",
    "transition": "[stroke 0.15s]"
  }
})),
"Section": cx("ark-reference-toc-Section", css({
  "&": {}
})),
} as const;
export default styles;
