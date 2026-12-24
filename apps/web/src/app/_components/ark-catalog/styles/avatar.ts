// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Root": cx("ark-reference-avatar-Root", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "fontWeight": "[500]",
    "position": "[relative]",
    "verticalAlign": "[top]",
    "flexShrink": "[0]",
    "userSelect": "[none]",
    "borderRadius": "[9999px]",
    "background": "[var(--demo-neutral-subtle)]",
    "color": "[var(--demo-neutral-fg)]",
    "fontSize": "[1rem]",
    "width": "[3rem]",
    "height": "[3rem]"
  }
})),
"Image": cx("ark-reference-avatar-Image", css({
  "&": {
    "objectFit": "[cover]",
    "width": "[100%]",
    "height": "[100%]",
    "borderRadius": "[inherit]"
  }
})),
"Fallback": cx("ark-reference-avatar-Fallback", css({
  "&": {
    "borderRadius": "[inherit]",
    "lineHeight": "[1]",
    "textTransform": "[uppercase]",
    "fontWeight": "[500]",
    "fontSize": "[inherit]"
  }
})),
"Overlay": cx("ark-reference-avatar-Overlay", css({
  "&": {
    "position": "[absolute]",
    "top": "[48px]",
    "left": "[0px]"
  }
})),
} as const;
export default styles;
