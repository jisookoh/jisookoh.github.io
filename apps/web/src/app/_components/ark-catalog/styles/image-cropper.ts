// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-image-cropper-Root", css({
  "&": {
    "--cropper-accent": "var(--demo-coral-solid)",
    "--cropper-line-color": "white",
    "--cropper-overlay-color": "rgb(0 0 0 / 0.5)",
    "--cropper-handler-size": "6px",
    "--cropper-handler-width": "3px",
    "--cropper-line-width": "2px",
    "position": "[relative]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[1rem]",
    "width": "[100%]",
    "maxWidth": "[28rem]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"Layout": cx("ark-reference-image-cropper-Layout", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[1rem]",
    "width": "[100%]",
    "maxWidth": "[32rem]"
  }
})),
"Viewport": cx("ark-reference-image-cropper-Viewport", css({
  "&": {
    "position": "[relative]",
    "overflow": "[hidden]",
    "borderRadius": "[0.5rem]",
    "background": "[var(--demo-neutral-subtle)]",
    "aspectRatio": "[16 / 9]"
  }
})),
"Image": cx("ark-reference-image-cropper-Image", css({
  "&": {
    "position": "[absolute]",
    "top": "[0]",
    "left": "[0]",
    "width": "[100%]",
    "height": "[100%]",
    "objectFit": "[contain]",
    "transformOrigin": "[center center]",
    "pointerEvents": "[none]",
    "userSelect": "[none]",
    "backfaceVisibility": "[hidden]"
  }
})),
"Selection": cx("ark-reference-image-cropper-Selection", css({
  "&": {
    "boxSizing": "[content-box]",
    "boxShadow": "[0 0 0 9999px var(--cropper-overlay-color)]",
    "border": "[var(--cropper-line-width) solid rgb(255 255 255 / 0.5)]",
    "cursor": "[move]",
    "outline": "[none]",
    "backfaceVisibility": "[hidden]",
    "&[data-shape='circle']": {
      "borderRadius": "[9999px]"
    },
    "&:focus-visible": {
      "borderColor": "[var(--cropper-accent)]"
    },
    "&[data-disabled]": {
      "cursor": "[default]"
    },
    "&[data-dragging]": {
      "cursor": "[grabbing]",
      "borderColor": "[rgb(255 255 255 / 0.8)]"
    }
  }
})),
"Handle": cx("ark-reference-image-cropper-Handle", css({
  "&": {
    "position": "[absolute]",
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "touchAction": "[none]",
    "width": "[calc(var(--cropper-handler-size) + 8px)]",
    "height": "[calc(var(--cropper-handler-size) + 8px)]",
    "& > *": {
      "width": "[var(--cropper-handler-size)]",
      "height": "[var(--cropper-handler-size)]",
      "background": "[var(--demo-bg-popover)]",
      "boxShadow": "[0 1px 3px rgb(0 0 0 / 0.3)]",
      "transition": "[opacity 0.2s ease, transform 0.15s ease]"
    },
    "&[data-disabled]": {
      "display": "[none]"
    },
    "&[data-position='top-left'], &[data-position='top-right'], &[data-position='bottom-right'], &[data-position='bottom-left']": {
      "&:hover > *": {
        "transform": "[scale(1.1)]"
      }
    },
    "&[data-position='top-left']": {
      "cursor": "[nwse-resize]",
      "& > *": {
        "borderLeft": "[var(--cropper-handler-width) solid var(--cropper-accent)]",
        "borderTop": "[var(--cropper-handler-width) solid var(--cropper-accent)]"
      }
    },
    "&[data-position='top-right']": {
      "cursor": "[nesw-resize]",
      "& > *": {
        "borderRight": "[var(--cropper-handler-width) solid var(--cropper-accent)]",
        "borderTop": "[var(--cropper-handler-width) solid var(--cropper-accent)]"
      }
    },
    "&[data-position='bottom-right']": {
      "cursor": "[nwse-resize]",
      "& > *": {
        "borderRight": "[var(--cropper-handler-width) solid var(--cropper-accent)]",
        "borderBottom": "[var(--cropper-handler-width) solid var(--cropper-accent)]"
      }
    },
    "&[data-position='bottom-left']": {
      "cursor": "[nesw-resize]",
      "& > *": {
        "borderLeft": "[var(--cropper-handler-width) solid var(--cropper-accent)]",
        "borderBottom": "[var(--cropper-handler-width) solid var(--cropper-accent)]"
      }
    },
    "&[data-position='top'], &[data-position='bottom'], &[data-position='left'], &[data-position='right']": {
      "& > *": {
        "width": "[6px]",
        "height": "[6px]",
        "background": "[var(--cropper-accent)]",
        "borderRadius": "[9999px]",
        "opacity": "[0]"
      },
      "&:hover > *": {
        "opacity": "[1]"
      }
    },
    "&[data-position='top'], &[data-position='bottom']": {
      "cursor": "[ns-resize]"
    },
    "&[data-position='left'], &[data-position='right']": {
      "cursor": "[ew-resize]"
    }
  }
})),
"Grid": cx("ark-reference-image-cropper-Grid", css({
  "&": {
    "position": "[absolute]",
    "pointerEvents": "[none]",
    "opacity": "[0]",
    "transition": "[opacity 0.2s ease]",
    "&[data-axis='horizontal']": {
      "inset": "[33.33% 0]",
      "borderTop": "[1px solid rgb(255 255 255 / 0.4)]",
      "borderBottom": "[1px solid rgb(255 255 255 / 0.4)]"
    },
    "&[data-axis='vertical']": {
      "inset": "[0 33.33%]",
      "borderLeft": "[1px solid rgb(255 255 255 / 0.4)]",
      "borderRight": "[1px solid rgb(255 255 255 / 0.4)]"
    },
    "&[data-dragging], &[data-panning]": {
      "opacity": "[1]"
    }
  }
})),
"Description": cx("ark-reference-image-cropper-Description", css({
  "&": {
    "fontSize": "[0.875rem]",
    "color": "[var(--demo-neutral-fg-muted)]",
    "margin": "[0]"
  }
})),
"Preview": cx("ark-reference-image-cropper-Preview", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.5rem]",
    "padding": "[1rem]",
    "background": "[var(--demo-neutral-subtle)]",
    "borderRadius": "[0.5rem]",
    "border": "[1px solid var(--demo-border)]"
  }
})),
"PreviewLabel": cx("ark-reference-image-cropper-PreviewLabel", css({
  "&": {
    "fontSize": "[0.75rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-emphasized)]",
    "textTransform": "[uppercase]",
    "letterSpacing": "[0.025em]"
  }
})),
"PreviewImage": cx("ark-reference-image-cropper-PreviewImage", css({
  "&": {
    "maxWidth": "[120px]",
    "maxHeight": "[120px]",
    "objectFit": "[contain]",
    "borderRadius": "[0.25rem]"
  }
})),
"DataDisplay": cx("ark-reference-image-cropper-DataDisplay", css({
  "&": {
    "display": "[flex]",
    "gap": "[1.5rem]",
    "padding": "[0.75rem 1rem]",
    "background": "[var(--demo-neutral-subtle)]",
    "borderRadius": "[0.5rem]",
    "border": "[1px solid var(--demo-border)]"
  }
})),
"DataItem": cx("ark-reference-image-cropper-DataItem", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.125rem]"
  }
})),
"DataLabel": cx("ark-reference-image-cropper-DataLabel", css({
  "&": {
    "fontSize": "[0.75rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-emphasized)]",
    "textTransform": "[uppercase]",
    "letterSpacing": "[0.025em]"
  }
})),
"DataValue": cx("ark-reference-image-cropper-DataValue", css({
  "&": {
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]",
    "fontVariantNumeric": "[tabular-nums]"
  }
})),
} as const;
export default styles;
