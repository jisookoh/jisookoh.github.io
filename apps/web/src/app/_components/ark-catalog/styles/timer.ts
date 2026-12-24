// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-timer-Root", css({
  "&": {
    "color": "[var(--demo-neutral-fg)]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "alignItems": "[flex-start]",
    "gap": "[1rem]"
  }
})),
"Area": cx("ark-reference-timer-Area", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "gap": "[0.5rem]"
  }
})),
"ItemGroup": cx("ark-reference-timer-ItemGroup", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "alignItems": "[center]",
    "gap": "[0]"
  }
})),
"Item": cx("ark-reference-timer-Item", css({
  "&": {
    "fontSize": "[1.5rem]",
    "fontWeight": "[600]",
    "fontVariantNumeric": "[tabular-nums]",
    "color": "[var(--demo-neutral-fg)]",
    "minWidth": "[2ch]",
    "textAlign": "[center]"
  }
})),
"ItemLabel": cx("ark-reference-timer-ItemLabel", css({
  "&": {
    "fontSize": "[0.75rem]",
    "color": "[var(--demo-neutral-emphasized)]"
  }
})),
"Separator": cx("ark-reference-timer-Separator", css({
  "&": {
    "fontSize": "[1.5rem]",
    "fontWeight": "[600]",
    "color": "[var(--demo-neutral-emphasized)]"
  }
})),
} as const;
export default styles;
