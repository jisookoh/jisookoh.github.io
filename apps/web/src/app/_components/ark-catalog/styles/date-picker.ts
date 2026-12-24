// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-date-picker-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.375rem]",
    "width": "[100%]",
    "maxWidth": "[24rem]"
  }
})),
"Label": cx("ark-reference-date-picker-Label", css({
  "&": {
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.25rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-fg)]",
    "userSelect": "[none]"
  }
})),
"Control": cx("ark-reference-date-picker-Control", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "gap": "[0.5rem]",
    "width": "[100%]"
  }
})),
"Input": cx("ark-reference-date-picker-Input", css({
  "&": {
    "boxSizing": "[border-box]",
    "flex": "[1]",
    "minWidth": "[0]",
    "height": "[2.5rem]",
    "padding": "[0 0.75rem]",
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
    "&[data-invalid]": {
      "borderColor": "[var(--demo-error)]",
      "&:focus": {
        "borderColor": "[var(--demo-error)]",
        "boxShadow": "[0 0 0 1px var(--demo-error)]"
      }
    },
    "&[data-disabled]": {
      "opacity": "[0.5]",
      "filter": "[grayscale(100%)]"
    }
  }
})),
"Trigger": cx("ark-reference-date-picker-Trigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "width": "[2.5rem]",
    "height": "[2.5rem]",
    "padding": "[0]",
    "fontSize": "[0.875rem]",
    "fontFamily": "[inherit]",
    "background": "[transparent]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[0.375rem]",
    "color": "[var(--demo-neutral-fg)]",
    "outline": "[none]",
    "flexShrink": "[0]",
    "transition": "[background 0.15s ease, border-color 0.15s ease]",
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]"
    },
    "&:hover:not(:disabled, [data-disabled])": {
      "background": "[var(--demo-neutral-subtle)]"
    },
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
"ClearTrigger": cx("ark-reference-date-picker-ClearTrigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "padding": "[0.5rem 0.75rem]",
    "fontSize": "[0.75rem]",
    "fontWeight": "[500]",
    "fontFamily": "[inherit]",
    "background": "[transparent]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[0.375rem]",
    "color": "[var(--demo-neutral-emphasized)]",
    "outline": "[none]",
    "whiteSpace": "[nowrap]",
    "&:hover:not(:disabled, [data-disabled])": {
      "background": "[var(--demo-neutral-subtle)]",
      "color": "[var(--demo-neutral-fg)]"
    },
    "&:focus-visible": {
      "borderColor": "[var(--demo-coral-solid)]",
      "boxShadow": "[0 0 0 1px var(--demo-coral-solid)]"
    },
    "&[data-disabled]": {
      "opacity": "[0.5]"
    }
  }
})),
"PresetGroup": cx("ark-reference-date-picker-PresetGroup", css({
  "&": {
    "display": "[flex]",
    "flexWrap": "[wrap]",
    "gap": "[0.375rem]",
    "marginTop": "[0.5rem]"
  }
})),
"PresetTrigger": cx("ark-reference-date-picker-PresetTrigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "padding": "[0.375rem 0.75rem]",
    "fontSize": "[0.75rem]",
    "fontWeight": "[500]",
    "fontFamily": "[inherit]",
    "background": "[var(--demo-neutral-subtle)]",
    "border": "[1px solid var(--demo-border)]",
    "borderRadius": "[0.375rem]",
    "color": "[var(--demo-neutral-fg)]",
    "outline": "[none]",
    "whiteSpace": "[nowrap]",
    "transition": "[background 0.15s ease, border-color 0.15s ease]",
    "&:hover:not(:disabled, [data-disabled])": {
      "background": "[var(--demo-neutral-muted)]"
    },
    "&:focus-visible": {
      "borderColor": "[var(--demo-coral-solid)]",
      "boxShadow": "[0 0 0 1px var(--demo-coral-solid)]"
    }
  }
})),
"Content": cx("ark-reference-date-picker-Content", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.75rem]",
    "padding": "[1rem]",
    "minWidth": "[17.5rem]",
    "background": "[var(--demo-bg-popover)]",
    "border": "[1px solid var(--demo-border)]",
    "borderRadius": "[0.5rem]",
    "boxShadow": "[var(--demo-shadow-md)]",
    "zIndex": "[calc(var(--demo-popover-z-index) + var(--layer-index, 0))]",
    "outline": "[none]",
    "&[data-state='open']": {
      "animation": "[ark-reference-date-picker-datepicker-fade-in 0.15s ease-out]"
    },
    "&[data-state='closed']": {
      "animation": "[ark-reference-date-picker-datepicker-fade-out 0.1s ease-in]"
    }
  }
})),
"View": cx("ark-reference-date-picker-View", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.75rem]",
    "&[hidden]": {
      "display": "[none]"
    }
  }
})),
"ViewControl": cx("ark-reference-date-picker-ViewControl", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[space-between]",
    "gap": "[0.5rem]"
  }
})),
"ViewTrigger": cx("ark-reference-date-picker-ViewTrigger", css({
  "&": {
    "display": "[inline-flex]",
    "flex": "[1]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "gap": "[0.25rem]",
    "padding": "[0.375rem 0.5rem]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[600]",
    "fontFamily": "[inherit]",
    "background": "[transparent]",
    "border": "[none]",
    "borderRadius": "[0.25rem]",
    "color": "[var(--demo-neutral-fg)]",
    "outline": "[none]",
    "transition": "[background 0.15s ease]",
    "&:hover": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&:focus-visible": {
      "background": "[var(--demo-neutral-subtle)]",
      "boxShadow": "[0 0 0 2px var(--demo-coral-focus-ring)]"
    }
  }
})),
"PrevTrigger": cx("ark-reference-date-picker-PrevTrigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "width": "[2rem]",
    "height": "[2rem]",
    "padding": "[0]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "fontFamily": "[inherit]",
    "background": "[transparent]",
    "border": "[1px solid transparent]",
    "borderRadius": "[0.375rem]",
    "color": "[var(--demo-neutral-fg)]",
    "outline": "[none]",
    "transition": "[background 0.15s ease, border-color 0.15s ease]",
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]"
    },
    "&:hover:not(:disabled, [data-disabled])": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&:focus-visible": {
      "background": "[var(--demo-neutral-subtle)]",
      "boxShadow": "[0 0 0 2px var(--demo-coral-focus-ring)]"
    },
    "&[data-disabled]": {
      "opacity": "[0.4]",
      "cursor": "[not-allowed]"
    }
  }
})),
"NextTrigger": cx("ark-reference-date-picker-NextTrigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "width": "[2rem]",
    "height": "[2rem]",
    "padding": "[0]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "fontFamily": "[inherit]",
    "background": "[transparent]",
    "border": "[1px solid transparent]",
    "borderRadius": "[0.375rem]",
    "color": "[var(--demo-neutral-fg)]",
    "outline": "[none]",
    "transition": "[background 0.15s ease, border-color 0.15s ease]",
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]"
    },
    "&:hover:not(:disabled, [data-disabled])": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&:focus-visible": {
      "background": "[var(--demo-neutral-subtle)]",
      "boxShadow": "[0 0 0 2px var(--demo-coral-focus-ring)]"
    },
    "&[data-disabled]": {
      "opacity": "[0.4]",
      "cursor": "[not-allowed]"
    }
  }
})),
"RangeText": cx("ark-reference-date-picker-RangeText", css({
  "&": {
    "fontSize": "[0.875rem]",
    "fontWeight": "[600]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"YearSelect": cx("ark-reference-date-picker-YearSelect", css({
  "&": {
    "height": "[2rem]",
    "padding": "[0 0.5rem]",
    "fontSize": "[0.8125rem]",
    "fontFamily": "[inherit]",
    "background": "[transparent]",
    "border": "[1px solid var(--demo-border)]",
    "borderRadius": "[0.25rem]",
    "color": "[var(--demo-neutral-fg)]",
    "outline": "[none]",
    "&:is(:focus-visible)": {
      "borderColor": "[var(--demo-coral-solid)]",
      "boxShadow": "[0 0 0 1px var(--demo-coral-solid)]"
    }
  }
})),
"MonthSelect": cx("ark-reference-date-picker-MonthSelect", css({
  "&": {
    "height": "[2rem]",
    "padding": "[0 0.5rem]",
    "fontSize": "[0.8125rem]",
    "fontFamily": "[inherit]",
    "background": "[transparent]",
    "border": "[1px solid var(--demo-border)]",
    "borderRadius": "[0.25rem]",
    "color": "[var(--demo-neutral-fg)]",
    "outline": "[none]",
    "&:is(:focus-visible)": {
      "borderColor": "[var(--demo-coral-solid)]",
      "boxShadow": "[0 0 0 1px var(--demo-coral-solid)]"
    }
  }
})),
"SelectGroup": cx("ark-reference-date-picker-SelectGroup", css({
  "&": {
    "display": "[flex]",
    "gap": "[0.5rem]",
    "marginBottom": "[0.25rem]"
  }
})),
"TimeInput": cx("ark-reference-date-picker-TimeInput", css({
  "&": {
    "width": "[100%]",
    "height": "[2.5rem]",
    "padding": "[0 0.75rem]",
    "marginTop": "[0.75rem]",
    "fontSize": "[0.875rem]",
    "fontFamily": "[inherit]",
    "background": "[transparent]",
    "border": "[1px solid var(--demo-border)]",
    "borderRadius": "[0.375rem]",
    "color": "[var(--demo-neutral-fg)]",
    "outline": "[none]",
    "&:focus": {
      "borderColor": "[var(--demo-coral-solid)]",
      "boxShadow": "[0 0 0 1px var(--demo-coral-solid)]"
    }
  }
})),
"Table": cx("ark-reference-date-picker-Table", css({
  "&": {
    "width": "[100%]",
    "borderCollapse": "[separate]",
    "borderSpacing": "[0]"
  }
})),
"TableHeader": cx("ark-reference-date-picker-TableHeader", css({
  "&": {
    "padding": "[0.5rem 0]",
    "fontSize": "[0.75rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-emphasized)]",
    "textAlign": "[center]",
    "textTransform": "[uppercase]",
    "letterSpacing": "[0.025em]"
  }
})),
"WeekNumberHeaderCell": cx("ark-reference-date-picker-WeekNumberHeaderCell", css({
  "&": {
    "padding": "[0.5rem 0]",
    "fontSize": "[0.75rem]",
    "fontWeight": "[500]",
    "color": "[var(--demo-neutral-emphasized)]",
    "textAlign": "[center]",
    "textTransform": "[uppercase]",
    "letterSpacing": "[0.025em]",
    "background": "[var(--demo-neutral-subtle)]",
    "width": "[2rem]"
  }
})),
"WeekNumberCell": cx("ark-reference-date-picker-WeekNumberCell", css({
  "&": {
    "padding": "[0]",
    "textAlign": "[center]",
    "fontSize": "[0.6875rem]",
    "color": "[var(--demo-neutral-emphasized)]",
    "background": "[var(--demo-neutral-subtle)]",
    "width": "[2rem]"
  }
})),
"TableCell": cx("ark-reference-date-picker-TableCell", css({
  "&": {
    "padding": "[0]",
    "textAlign": "[center]"
  }
})),
"TableCellTrigger": cx("ark-reference-date-picker-TableCellTrigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "width": "[100%]",
    "height": "[2.25rem]",
    "padding": "[0]",
    "fontSize": "[0.8125rem]",
    "fontWeight": "[400]",
    "fontFamily": "[inherit]",
    "background": "[transparent]",
    "border": "[none]",
    "borderRadius": "[0.375rem]",
    "color": "[var(--demo-neutral-fg)]",
    "outline": "[none]",
    "userSelect": "[none]",
    "&:hover:not(:disabled, [data-disabled], [data-selected], [data-in-range])": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&[data-view='day']": {
      "width": "[2.5rem]"
    },
    "&:is(:focus-visible, [data-focus])": {
      "outline": "[2px solid var(--demo-coral-solid)]",
      "outlineOffset": "[-2px]",
      "position": "[relative]",
      "zIndex": "[1]"
    },
    "&[data-today]": {
      "fontWeight": "[600]",
      "color": "[var(--demo-coral-fg)]"
    },
    "&[data-selected]": {
      "background": "[var(--demo-coral-solid)]",
      "color": "[var(--demo-coral-contrast)]",
      "fontWeight": "[500]"
    },
    "&[data-in-range]": {
      "background": "[var(--demo-coral-subtle)]",
      "color": "[var(--demo-coral-fg)]",
      "borderRadius": "[0]"
    },
    "&[data-range-start]": {
      "background": "[var(--demo-coral-solid)]",
      "color": "[var(--demo-coral-contrast)]",
      "borderRadius": "[0]",
      "borderTopLeftRadius": "[0.375rem]",
      "borderBottomLeftRadius": "[0.375rem]"
    },
    "&[data-range-end]": {
      "background": "[var(--demo-coral-solid)]",
      "color": "[var(--demo-coral-contrast)]",
      "borderRadius": "[0]",
      "borderTopRightRadius": "[0.375rem]",
      "borderBottomRightRadius": "[0.375rem]"
    },
    "&[data-range-start][data-range-end]": {
      "borderRadius": "[0.375rem]"
    },
    "&[data-outside-range]": {
      "color": "[var(--demo-neutral-emphasized)]",
      "opacity": "[0.5]"
    },
    "&[data-disabled]": {
      "color": "[var(--demo-neutral-emphasized)]",
      "opacity": "[0.4]",
      "cursor": "[not-allowed]"
    },
    "&[data-unavailable]": {
      "color": "[var(--demo-neutral-emphasized)]",
      "textDecoration": "[line-through]",
      "opacity": "[0.4]",
      "cursor": "[not-allowed]"
    }
  }
})),
"MonthTableCellTrigger": cx("ark-reference-date-picker-MonthTableCellTrigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "width": "[100%]",
    "height": "[2.5rem]",
    "padding": "[0 0.5rem]",
    "fontSize": "[0.8125rem]",
    "fontWeight": "[400]",
    "fontFamily": "[inherit]",
    "background": "[transparent]",
    "border": "[none]",
    "borderRadius": "[0.375rem]",
    "color": "[var(--demo-neutral-fg)]",
    "outline": "[none]",
    "userSelect": "[none]",
    "&:hover:not(:disabled, [data-disabled], [data-selected], [data-in-range])": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&:is(:focus-visible, [data-focus])": {
      "outline": "[2px solid var(--demo-coral-solid)]",
      "outlineOffset": "[-2px]",
      "position": "[relative]",
      "zIndex": "[1]"
    },
    "&[data-selected]": {
      "background": "[var(--demo-coral-solid)]",
      "color": "[var(--demo-coral-contrast)]",
      "fontWeight": "[500]"
    },
    "&[data-in-range]": {
      "background": "[var(--demo-coral-subtle)]",
      "color": "[var(--demo-coral-fg)]",
      "borderRadius": "[0]"
    },
    "&[data-range-start]": {
      "background": "[var(--demo-coral-solid)]",
      "color": "[var(--demo-coral-contrast)]",
      "borderRadius": "[0]",
      "borderTopLeftRadius": "[0.375rem]",
      "borderBottomLeftRadius": "[0.375rem]"
    },
    "&[data-range-end]": {
      "background": "[var(--demo-coral-solid)]",
      "color": "[var(--demo-coral-contrast)]",
      "borderRadius": "[0]",
      "borderTopRightRadius": "[0.375rem]",
      "borderBottomRightRadius": "[0.375rem]"
    },
    "&[data-range-start][data-range-end]": {
      "borderRadius": "[0.375rem]"
    },
    "&[data-disabled]": {
      "color": "[var(--demo-neutral-emphasized)]",
      "opacity": "[0.4]",
      "cursor": "[not-allowed]"
    },
    "&[data-outside-range]": {
      "visibility": "[hidden]"
    }
  }
})),
"YearTableCellTrigger": cx("ark-reference-date-picker-YearTableCellTrigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "width": "[100%]",
    "height": "[2.5rem]",
    "padding": "[0 0.5rem]",
    "fontSize": "[0.8125rem]",
    "fontWeight": "[400]",
    "fontFamily": "[inherit]",
    "background": "[transparent]",
    "border": "[none]",
    "borderRadius": "[0.375rem]",
    "color": "[var(--demo-neutral-fg)]",
    "outline": "[none]",
    "userSelect": "[none]",
    "&:hover:not(:disabled, [data-disabled], [data-selected], [data-in-range])": {
      "background": "[var(--demo-neutral-subtle)]"
    },
    "&:is(:focus-visible, [data-focus])": {
      "outline": "[2px solid var(--demo-coral-solid)]",
      "outlineOffset": "[-2px]",
      "position": "[relative]",
      "zIndex": "[1]"
    },
    "&[data-selected]": {
      "background": "[var(--demo-coral-solid)]",
      "color": "[var(--demo-coral-contrast)]",
      "fontWeight": "[500]"
    },
    "&[data-in-range]": {
      "background": "[var(--demo-coral-subtle)]",
      "color": "[var(--demo-coral-fg)]",
      "borderRadius": "[0]"
    },
    "&[data-range-start]": {
      "background": "[var(--demo-coral-solid)]",
      "color": "[var(--demo-coral-contrast)]",
      "borderRadius": "[0]",
      "borderTopLeftRadius": "[0.375rem]",
      "borderBottomLeftRadius": "[0.375rem]"
    },
    "&[data-range-end]": {
      "background": "[var(--demo-coral-solid)]",
      "color": "[var(--demo-coral-contrast)]",
      "borderRadius": "[0]",
      "borderTopRightRadius": "[0.375rem]",
      "borderBottomRightRadius": "[0.375rem]"
    },
    "&[data-range-start][data-range-end]": {
      "borderRadius": "[0.375rem]"
    },
    "&[data-disabled]": {
      "color": "[var(--demo-neutral-emphasized)]",
      "opacity": "[0.4]",
      "cursor": "[not-allowed]"
    },
    "&[data-outside-range]": {
      "visibility": "[hidden]"
    }
  }
})),
"MultipleMonths": cx("ark-reference-date-picker-MultipleMonths", css({
  "&": {
    "display": "[flex]",
    "gap": "[1rem]"
  }
})),
"SelectedDates": cx("ark-reference-date-picker-SelectedDates", css({
  "&": {
    "display": "[flex]",
    "flexWrap": "[wrap]",
    "alignItems": "[center]",
    "gap": "[0.375rem]",
    "flex": "[1]",
    "minWidth": "[0]",
    "minHeight": "[2.5rem]",
    "padding": "[0.375rem 0.5rem]",
    "background": "[transparent]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "borderRadius": "[0.375rem]"
  }
})),
"SelectedDatesPlaceholder": cx("ark-reference-date-picker-SelectedDatesPlaceholder", css({
  "&": {
    "fontSize": "[0.875rem]",
    "color": "[var(--demo-neutral-emphasized)]"
  }
})),
"SelectedDate": cx("ark-reference-date-picker-SelectedDate", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "gap": "[0.25rem]",
    "padding": "[0.125rem 0.25rem 0.125rem 0.5rem]",
    "fontSize": "[0.75rem]",
    "fontWeight": "[500]",
    "background": "[var(--demo-coral-subtle)]",
    "color": "[var(--demo-coral-fg)]",
    "borderRadius": "[0.25rem]"
  }
})),
"SelectedDateRemove": cx("ark-reference-date-picker-SelectedDateRemove", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "width": "[1.125rem]",
    "height": "[1.125rem]",
    "padding": "[0]",
    "fontFamily": "[inherit]",
    "background": "[transparent]",
    "border": "[none]",
    "borderRadius": "[0.125rem]",
    "color": "[var(--demo-coral-fg)]",
    "outline": "[none]",
    "cursor": "[pointer]",
    "transition": "[background 0.15s ease]",
    "& svg": {
      "width": "[0.75rem]",
      "height": "[0.75rem]"
    },
    "&:hover": {
      "background": "[var(--demo-coral-muted)]"
    },
    "&:focus-visible": {
      "background": "[var(--demo-coral-muted)]",
      "boxShadow": "[0 0 0 2px var(--demo-coral-focus-ring)]"
    }
  }
})),
"TableHead": cx("ark-reference-date-picker-TableHead", css({
  "&": {}
})),
"TableRow": cx("ark-reference-date-picker-TableRow", css({
  "&": {}
})),
"TableBody": cx("ark-reference-date-picker-TableBody", css({
  "&": {}
})),
} as const;
export default styles;
