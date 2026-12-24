// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-color-picker-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.5rem]",
    "width": "[100%]",
    "maxWidth": "[16rem]"
  }
})),
"Label": cx("ark-reference-color-picker-Label", css({
  "&": {
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]",
    "userSelect": "[none]",
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]"
    }
  }
})),
"Control": cx("ark-reference-color-picker-Control", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[row]",
    "gap": "[0.5rem]",
    "alignItems": "[center]"
  }
})),
"Trigger": cx("ark-reference-color-picker-Trigger", css({
  "&": {
    "display": "[grid]",
    "placeItems": "[center]",
    "width": "[2.5rem]",
    "height": "[2.5rem]",
    "padding": "[0]",
    "minWidth": "[2.5rem]",
    "background": "[var(--demo-bg-default)]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[0.375rem]",
    "cursor": "[pointer]",
    "overflow": "[hidden]",
    "flexShrink": "[0]",
    "outline": "[none]",
    "&:focus-visible": {
      "borderColor": "[var(--demo-coral-solid)]",
      "boxShadow": "[0 0 0 1px var(--demo-coral-solid)]"
    },
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]"
    }
  }
})),
"ValueSwatch": cx("ark-reference-color-picker-ValueSwatch", css({
  "&": {
    "gridArea": "[1 / 1]",
    "width": "[100%]",
    "height": "[100%]",
    "borderRadius": "[inherit]",
    "zIndex": "[1]"
  }
})),
"ValueText": cx("ark-reference-color-picker-ValueText", css({
  "&": {
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "lineHeight": "[1.25rem]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"Content": cx("ark-reference-color-picker-Content", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.75rem]",
    "padding": "[1rem]",
    "width": "[16rem]",
    "outline": "[0]",
    "position": "[relative]",
    "background": "[var(--demo-bg-popover)]",
    "border": "[1px solid var(--demo-border)]",
    "borderRadius": "[0.5rem]",
    "filter": "[drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))]",
    "transformOrigin": "[var(--transform-origin)]",
    "zIndex": "[calc(var(--demo-popover-z-index) + var(--layer-index, 0))]",
    "&[data-state='open']": {
      "animation": "[ark-reference-color-picker-scale-fade-in 0.15s ease-in-out]"
    },
    "&[data-state='closed']": {
      "animation": "[ark-reference-color-picker-scale-fade-out 0.1s ease-in-out]"
    }
  }
})),
"Area": cx("ark-reference-color-picker-Area", css({
  "&": {
    "position": "[relative]",
    "height": "[10rem]",
    "borderRadius": "[0.375rem]",
    "overflow": "[hidden]",
    "touchAction": "[none]"
  }
})),
"AreaBackground": cx("ark-reference-color-picker-AreaBackground", css({
  "&": {
    "width": "[100%]",
    "height": "[100%]",
    "borderRadius": "[inherit]"
  }
})),
"AreaThumb": cx("ark-reference-color-picker-AreaThumb", css({
  "&": {
    "width": "[0.75rem]",
    "height": "[0.75rem]",
    "borderRadius": "[9999px]",
    "boxShadow": "[0 0 0 2px white, 0 0 0 3px rgba(0, 0, 0, 0.1), 0 1px 3px rgba(0, 0, 0, 0.15)]",
    "outline": "[none]",
    "transform": "[translate(-50%, -50%)]",
    "&:focus-visible": {
      "boxShadow": "[0 0 0 2px white, 0 0 0 4px var(--demo-coral-solid), 0 1px 3px rgba(0, 0, 0, 0.15)]"
    }
  }
})),
"ChannelSlider": cx("ark-reference-color-picker-ChannelSlider", css({
  "&": {
    "position": "[relative]",
    "borderRadius": "[0.25rem]",
    "height": "[0.625rem]",
    "flex": "[1]"
  }
})),
"ChannelSliderTrack": cx("ark-reference-color-picker-ChannelSliderTrack", css({
  "&": {
    "width": "[100%]",
    "height": "[0.625rem]",
    "borderRadius": "[0.25rem]"
  }
})),
"ChannelSliderThumb": cx("ark-reference-color-picker-ChannelSliderThumb", css({
  "&": {
    "width": "[0.75rem]",
    "height": "[0.75rem]",
    "borderRadius": "[9999px]",
    "boxShadow": "[0 0 0 2px white, 0 0 0 3px rgba(0, 0, 0, 0.1), 0 1px 3px rgba(0, 0, 0, 0.15)]",
    "transform": "[translate(-50%, -50%)]",
    "outline": "[none]",
    "&:focus-visible": {
      "boxShadow": "[0 0 0 2px white, 0 0 0 4px var(--demo-coral-solid), 0 1px 3px rgba(0, 0, 0, 0.15)]"
    }
  }
})),
"ChannelSliderLabel": cx("ark-reference-color-picker-ChannelSliderLabel", css({
  "&": {
    "fontSize": "[0.875rem]",
    "lineHeight": "[1rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"ChannelSliderRow": cx("ark-reference-color-picker-ChannelSliderRow", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "gap": "[0.5rem]"
  }
})),
"ChannelSliderValueText": cx("ark-reference-color-picker-ChannelSliderValueText", css({
  "&": {
    "fontSize": "[0.875rem]",
    "lineHeight": "[1rem]",
    "color": "[var(--demo-neutral-emphasized)]"
  }
})),
"ChannelInput": cx("ark-reference-color-picker-ChannelInput", css({
  "&": {
    "boxSizing": "[border-box]",
    "flex": "[1]",
    "minWidth": "[0]",
    "height": "[2.5rem]",
    "padding": "[0 0.5rem]",
    "fontSize": "[0.875rem]",
    "lineHeight": "[1rem]",
    "fontFamily": "[inherit]",
    "background": "[transparent]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[0.375rem]",
    "color": "[var(--demo-neutral-fg)]",
    "outline": "[none]",
    "appearance": "[textfield !important]",
    "&:focus": {
      "borderColor": "[var(--demo-coral-solid)]",
      "boxShadow": "[0 0 0 1px var(--demo-coral-solid)]"
    },
    "&[data-disabled]": {
      "opacity": "[0.5]"
    },
    "&::-webkit-outer-spin-button, &::-webkit-inner-spin-button": {
      "WebkitAppearance": "[none]",
      "appearance": "[none]",
      "margin": "[0]"
    },
    "&[data-channel='alpha']": {
      "width": "[4rem]",
      "minWidth": "[unset]"
    }
  }
})),
"ChannelInputGroup": cx("ark-reference-color-picker-ChannelInputGroup", css({
  "&": {
    "display": "[flex]",
    "gap": "[0.5rem]",
    "& > *": {
      "flex": "[1]"
    }
  }
})),
"Input": cx("ark-reference-color-picker-Input", css({
  "&": {
    "boxSizing": "[border-box]",
    "flex": "[1]",
    "height": "[2.5rem]",
    "padding": "[0 0.5rem]",
    "fontSize": "[0.875rem]",
    "lineHeight": "[1rem]",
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
      "opacity": "[0.5]"
    },
    "&::-webkit-outer-spin-button, &::-webkit-inner-spin-button": {
      "WebkitAppearance": "[none]",
      "appearance": "[none]",
      "margin": "[0]"
    },
    "appearance": "[textfield]"
  }
})),
"TransparencyGrid": cx("ark-reference-color-picker-TransparencyGrid", css({
  "&": {
    "gridArea": "[1 / 1]",
    "width": "[100%]",
    "height": "[100%]",
    "borderRadius": "[inherit]"
  }
})),
"SwatchGroup": cx("ark-reference-color-picker-SwatchGroup", css({
  "&": {
    "display": "[flex]",
    "flexWrap": "[wrap]",
    "gap": "[0.5rem]"
  }
})),
"SwatchTrigger": cx("ark-reference-color-picker-SwatchTrigger", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "padding": "[0]",
    "background": "[transparent]",
    "border": "[none]",
    "cursor": "[pointer]",
    "outline": "[none]",
    "borderRadius": "[0.25rem]",
    "transition": "[transform 0.1s ease]",
    "&:focus-visible": {
      "boxShadow": "[0 0 0 2px var(--demo-coral-focus-ring)]"
    }
  }
})),
"Swatch": cx("ark-reference-color-picker-Swatch", css({
  "&": {
    "position": "[relative]",
    "display": "[grid]",
    "placeItems": "[center]",
    "width": "[2rem]",
    "height": "[2rem]",
    "borderRadius": "[0.25rem]",
    "boxShadow": "[0 0 0 1px var(--demo-border)]",
    "flexShrink": "[0]",
    "overflow": "[hidden]"
  }
})),
"SwatchIndicator": cx("ark-reference-color-picker-SwatchIndicator", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "position": "[absolute]",
    "inset": "[0]",
    "color": "[white]",
    "fontSize": "[0.875rem]",
    "textShadow": "[0 1px 2px rgba(0, 0, 0, 0.5)]",
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]"
    }
  }
})),
"SliderGroup": cx("ark-reference-color-picker-SliderGroup", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "gap": "[0.75rem]"
  }
})),
"ChannelSliders": cx("ark-reference-color-picker-ChannelSliders", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "flex": "[1]",
    "gap": "[0.625rem]"
  }
})),
"EyeDropperTrigger": cx("ark-reference-color-picker-EyeDropperTrigger", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "width": "[2.5rem]",
    "height": "[2.5rem]",
    "flexShrink": "[0]",
    "color": "[var(--demo-neutral-fg)]",
    "background": "[transparent]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[0.375rem]",
    "cursor": "[pointer]",
    "outline": "[none]",
    "transition": "[background 0.15s ease, border-color 0.15s ease]",
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]"
    },
    "&:hover": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&:focus-visible": {
      "borderColor": "[var(--demo-coral-solid)]",
      "boxShadow": "[0 0 0 1px var(--demo-coral-solid)]"
    }
  }
})),
"FormatTrigger": cx("ark-reference-color-picker-FormatTrigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "gap": "[0.5rem]",
    "height": "[2rem]",
    "padding": "[0 0.75rem]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "fontFamily": "[inherit]",
    "color": "[var(--demo-neutral-fg)]",
    "background": "[transparent]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[0.375rem]",
    "cursor": "[pointer]",
    "outline": "[none]",
    "transition": "[background 0.15s ease, border-color 0.15s ease]",
    "&:hover": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&:focus-visible": {
      "borderColor": "[var(--demo-coral-solid)]",
      "boxShadow": "[0 0 0 1px var(--demo-coral-solid)]"
    }
  }
})),
"FormatSelect": cx("ark-reference-color-picker-FormatSelect", css({
  "&": {
    "boxSizing": "[border-box]",
    "height": "[2rem]",
    "padding": "[0 0.5rem]",
    "fontSize": "[0.875rem]",
    "fontFamily": "[inherit]",
    "background": "[transparent]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[0.375rem]",
    "color": "[var(--demo-neutral-fg)]",
    "outline": "[none]",
    "cursor": "[pointer]",
    "transition": "[border-color 0.15s ease, box-shadow 0.15s ease]",
    "&:focus": {
      "borderColor": "[var(--demo-coral-solid)]",
      "boxShadow": "[0 0 0 1px var(--demo-coral-solid)]"
    }
  }
})),
"View": cx("ark-reference-color-picker-View", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.5rem]",
    "&[hidden]": {
      "display": "[none]"
    }
  }
})),
"InputGroup": cx("ark-reference-color-picker-InputGroup", css({
  "&": {
    "display": "[flex]",
    "gap": "[0.5rem]"
  }
})),
} as const;
export default styles;
