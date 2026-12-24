// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-file-upload-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "alignItems": "[flex-start]",
    "gap": "[1rem]",
    "width": "[100%]",
    "maxWidth": "[24rem]"
  }
})),
"Label": cx("ark-reference-file-upload-Label", css({
  "&": {
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]",
    "&[data-disabled]": {
      "opacity": "[0.5]"
    }
  }
})),
"Trigger": cx("ark-reference-file-upload-Trigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "gap": "[0.5rem]",
    "paddingInline": "[1rem]",
    "paddingBlock": "[0.5rem]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "fontFamily": "[inherit]",
    "lineHeight": "[1.25rem]",
    "borderRadius": "[0.375rem]",
    "userSelect": "[none]",
    "whiteSpace": "[nowrap]",
    "cursor": "[pointer]",
    "transition": "[background 150ms, border-color 150ms]",
    "background": "[transparent]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "color": "[var(--demo-neutral-fg)]",
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]"
    },
    "&:hover:not(:disabled, [data-disabled])": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[-1px]"
    },
    "&:is(:disabled, [data-disabled])": {
      "opacity": "[0.5]",
      "cursor": "[not-allowed]"
    }
  }
})),
"ClearTrigger": cx("ark-reference-file-upload-ClearTrigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "gap": "[0.5rem]",
    "padding": "[0.5rem 0.75rem]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "fontFamily": "[inherit]",
    "lineHeight": "[1.25rem]",
    "borderRadius": "[0.375rem]",
    "userSelect": "[none]",
    "whiteSpace": "[nowrap]",
    "cursor": "[pointer]",
    "transition": "[background 150ms, color 150ms]",
    "background": "[transparent]",
    "border": "[none]",
    "color": "[var(--demo-neutral-emphasized)]",
    "& svg": {
      "width": "[0.85em]",
      "height": "[0.85em]"
    },
    "&:hover:not(:disabled, [data-disabled])": {
      "background": "[var(--demo-neutral-subtle)]",
      "color": "[var(--demo-neutral-fg)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[-1px]"
    },
    "&:is(:disabled, [data-disabled])": {
      "opacity": "[0.5]",
      "cursor": "[not-allowed]"
    }
  }
})),
"Dropzone": cx("ark-reference-file-upload-Dropzone", css({
  "&": {
    "alignSelf": "[stretch]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "gap": "[0.75rem]",
    "minHeight": "[10rem]",
    "padding": "[1.5rem]",
    "border": "[2px dashed var(--demo-border-emphasized)]",
    "borderRadius": "[0.5rem]",
    "textAlign": "[center]",
    "cursor": "[pointer]",
    "transition": "[background 150ms, border-color 150ms]",
    "&:hover:not([data-disabled])": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&[data-dragging]": {
      "background": "[var(--demo-coral-subtle)]",
      "borderColor": "[var(--demo-coral-solid)]",
      "borderStyle": "[solid]"
    },
    "&[data-invalid]": {
      "borderColor": "[var(--demo-error)]"
    },
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "cursor": "[not-allowed]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[2px]"
    }
  }
})),
"DropzoneContent": cx("ark-reference-file-upload-DropzoneContent", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "alignItems": "[center]",
    "gap": "[0.25rem]"
  }
})),
"DropzoneIcon": cx("ark-reference-file-upload-DropzoneIcon", css({
  "&": {
    "width": "[2.5rem]",
    "height": "[2.5rem]",
    "color": "[var(--demo-neutral-emphasized)]"
  }
})),
"DropzoneTitle": cx("ark-reference-file-upload-DropzoneTitle", css({
  "&": {
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"DropzoneDescription": cx("ark-reference-file-upload-DropzoneDescription", css({
  "&": {
    "fontSize": "[0.75rem]",
    "color": "[var(--demo-neutral-fg-muted)]"
  }
})),
"ItemGroup": cx("ark-reference-file-upload-ItemGroup", css({
  "&": {
    "alignSelf": "[stretch]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.75rem]",
    "listStyle": "[none]",
    "padding": "[0]",
    "margin": "[0]"
  }
})),
"Item": cx("ark-reference-file-upload-Item", css({
  "&": {
    "display": "[grid]",
    "gridTemplateColumns": "[auto 1fr auto]",
    "gridTemplateAreas": "['preview name delete' 'preview size delete']",
    "alignItems": "[center]",
    "columnGap": "[0.75rem]",
    "padding": "[0.75rem]",
    "background": "[var(--demo-bg-popover)]",
    "border": "[1px solid var(--demo-border)]",
    "borderRadius": "[0.5rem]",
    "&[data-rejected]": {
      "background": "[var(--demo-coral-subtle)]",
      "borderColor": "[var(--demo-coral-fg)]"
    }
  }
})),
"ItemCompact": cx("ark-reference-file-upload-ItemCompact", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "gap": "[0.5rem]",
    "padding": "[0.5rem 0.75rem]",
    "background": "[var(--demo-neutral-subtle)]",
    "borderRadius": "[0.375rem]"
  }
})),
"ItemPreview": cx("ark-reference-file-upload-ItemPreview", css({
  "&": {
    "gridArea": "[preview]",
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "flexShrink": "[0]",
    "& svg": {
      "width": "[1.25rem]",
      "height": "[1.25rem]",
      "color": "[var(--demo-neutral-emphasized)]"
    }
  }
})),
"ItemPreviewImage": cx("ark-reference-file-upload-ItemPreviewImage", css({
  "&": {
    "width": "[2.5rem]",
    "height": "[2.5rem]",
    "objectFit": "[cover]",
    "borderRadius": "[0.25rem]"
  }
})),
"ItemName": cx("ark-reference-file-upload-ItemName", css({
  "&": {
    "gridArea": "[name]",
    "flex": "[1]",
    "minWidth": "[0]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "lineHeight": "[1.25rem]",
    "color": "[var(--demo-neutral-fg)]",
    "overflow": "[hidden]",
    "textOverflow": "[ellipsis]",
    "whiteSpace": "[nowrap]"
  }
})),
"ItemSizeText": cx("ark-reference-file-upload-ItemSizeText", css({
  "&": {
    "gridArea": "[size]",
    "fontSize": "[0.75rem]",
    "lineHeight": "[1rem]",
    "color": "[var(--demo-neutral-emphasized)]"
  }
})),
"ItemDeleteTrigger": cx("ark-reference-file-upload-ItemDeleteTrigger", css({
  "&": {
    "gridArea": "[delete]",
    "flexShrink": "[0]",
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "width": "[1.5rem]",
    "height": "[1.5rem]",
    "padding": "[0]",
    "background": "[transparent]",
    "border": "[none]",
    "borderRadius": "[0.25rem]",
    "color": "[var(--demo-neutral-emphasized)]",
    "cursor": "[pointer]",
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]"
    },
    "&:hover": {
      "color": "[var(--demo-neutral-fg)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[-1px]"
    }
  }
})),
"Actions": cx("ark-reference-file-upload-Actions", css({
  "&": {
    "display": "[flex]",
    "gap": "[0.5rem]",
    "flexWrap": "[wrap]"
  }
})),
"Section": cx("ark-reference-file-upload-Section", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.5rem]"
  }
})),
"SectionTitle": cx("ark-reference-file-upload-SectionTitle", css({
  "&": {
    "fontSize": "[0.75rem]",
    "fontWeight": "[600]",
    "textTransform": "[uppercase]",
    "letterSpacing": "[0.025em]",
    "color": "[var(--demo-neutral-emphasized)]",
    "&[data-status='accepted']": {
      "color": "[#16a34a]"
    },
    "&[data-status='rejected']": {
      "color": "[var(--demo-coral-fg)]"
    }
  }
})),
"ErrorList": cx("ark-reference-file-upload-ErrorList", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.25rem]",
    "gridColumn": "[2 / -1]",
    "marginTop": "[0.25rem]"
  }
})),
"ErrorItem": cx("ark-reference-file-upload-ErrorItem", css({
  "&": {
    "fontSize": "[0.75rem]",
    "color": "[var(--demo-coral-fg)]"
  }
})),
"Empty": cx("ark-reference-file-upload-Empty", css({
  "&": {
    "fontSize": "[0.875rem]",
    "color": "[var(--demo-neutral-emphasized)]",
    "textAlign": "[center]",
    "padding": "[1rem]"
  }
})),
} as const;
export default styles;
