// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Sandbox": cx("ark-reference-drawer-indent-Sandbox", css({
  "&": {
    "position": "[relative]",
    "width": "[100%]",
    "maxWidth": "[42rem]",
    "minHeight": "[320px]",
    "margin": "[0 auto]",
    "overflow": "[hidden]",
    "borderRadius": "[12px]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "background": "[var(--demo-bg-popover)]",
    "contain": "[layout]"
  }
})),
"IndentBackground": cx("ark-reference-drawer-indent-IndentBackground", css({
  "&": {
    "position": "[absolute]",
    "inset": "[0]",
    "backgroundColor": "[black]"
  }
})),
"Indent": cx("ark-reference-drawer-indent-Indent", css({
  "&": {
    "--indent-radius": "calc(12px * (1 - var(--drawer-swipe-progress, 0)))",
    "--indent-transition": "calc(1 - clamp(0, calc(var(--drawer-swipe-progress, 0) * 100000), 1))",
    "position": "[relative]",
    "zIndex": "[0]",
    "minHeight": "[320px]",
    "background": "[var(--demo-bg-popover)]",
    "color": "[var(--demo-neutral-fg)]",
    "transformOrigin": "[center top]",
    "willChange": "[transform]",
    "transition": "[transform 0.4s cubic-bezier(0.32, 0.72, 0, 1), border-radius 0.25s cubic-bezier(0.32, 0.72, 0, 1)]",
    "transitionDuration": "[calc(400ms * var(--indent-transition)), calc(250ms * var(--indent-transition))]",
    "&[data-active]": {
      "transform": "[scale(calc(0.97 + (0.03 * var(--drawer-swipe-progress, 0)))) translateY(calc(0.5rem * (1 - var(--drawer-swipe-progress, 0))))]",
      "borderTopLeftRadius": "[var(--indent-radius)]",
      "borderTopRightRadius": "[var(--indent-radius)]"
    }
  }
})),
"IndentCenter": cx("ark-reference-drawer-indent-IndentCenter", css({
  "&": {
    "display": "[flex]",
    "minHeight": "[320px]",
    "alignItems": "[center]",
    "justifyContent": "[center]"
  }
})),
"Trigger": cx("ark-reference-drawer-indent-Trigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "height": "[2.5rem]",
    "padding": "[0 1rem]",
    "fontSize": "[0.875rem]",
    "fontWeight": "[500]",
    "borderRadius": "[6px]",
    "border": "[1px solid var(--demo-border-emphasized)]",
    "background": "[var(--demo-bg-popover)]",
    "color": "[var(--demo-neutral-fg)]",
    "cursor": "[pointer]",
    "&:hover": {
      "background": "[var(--demo-neutral-subtle)]",
      "borderColor": "[var(--demo-neutral-muted)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[2px]"
    }
  }
})),
"Backdrop": cx("ark-reference-drawer-indent-Backdrop", css({
  "&": {
    "position": "[absolute]",
    "inset": "[0]",
    "backgroundColor": "[rgba(0, 0, 0, 0.4)]",
    "&[data-state='open']": {
      "animation": "[ark-reference-drawer-indent-indent-fade-in 0.4s cubic-bezier(0.32, 0.72, 0, 1)]"
    },
    "&[data-state='closed']": {
      "animation": "[ark-reference-drawer-indent-indent-fade-out 0.3s cubic-bezier(0.4, 0, 0.2, 1)]"
    }
  }
})),
"Positioner": cx("ark-reference-drawer-indent-Positioner", css({
  "&": {
    "position": "[absolute]",
    "inset": "[0]",
    "display": "[flex]",
    "alignItems": "[flex-end]",
    "justifyContent": "[center]"
  }
})),
"Content": cx("ark-reference-drawer-indent-Content", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "position": "[relative]",
    "width": "[100%]",
    "maxHeight": "[85%]",
    "padding": "[0 1.25rem 1.25rem]",
    "borderTopLeftRadius": "[16px]",
    "borderTopRightRadius": "[16px]",
    "background": "[var(--demo-bg-popover)]",
    "color": "[var(--demo-neutral-fg)]",
    "outline": "[none]",
    "&[data-state='open']": {
      "animation": "[ark-reference-drawer-indent-indent-slide-in 0.4s cubic-bezier(0.32, 0.72, 0, 1)]"
    },
    "&[data-state='closed']": {
      "animation": "[ark-reference-drawer-indent-indent-slide-out 0.3s cubic-bezier(0.4, 0, 0.2, 1)]"
    }
  }
})),
"Grabber": cx("ark-reference-drawer-indent-Grabber", css({
  "&": {
    "display": "[flex]",
    "justifyContent": "[center]",
    "alignItems": "[center]",
    "flexShrink": "[0]",
    "width": "[100%]",
    "padding": "[0.75rem 0]",
    "cursor": "[grab]",
    "touchAction": "[none]",
    "userSelect": "[none]",
    "&:active": {
      "cursor": "[grabbing]"
    }
  }
})),
"GrabberIndicator": cx("ark-reference-drawer-indent-GrabberIndicator", css({
  "&": {
    "width": "[40px]",
    "height": "[4px]",
    "backgroundColor": "[var(--demo-neutral-muted)]",
    "borderRadius": "[1000px]",
    ".ark-reference-drawer-indent-Grabber:hover &": {
      "backgroundColor": "[var(--demo-neutral-emphasized)]"
    }
  }
})),
"Title": cx("ark-reference-drawer-indent-Title", css({
  "&": {
    "margin": "[0 0 0.5rem]",
    "fontSize": "[1.125rem]",
    "fontWeight": "[500]",
    "lineHeight": "[1.75rem]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"Description": cx("ark-reference-drawer-indent-Description", css({
  "&": {
    "margin": "[0]",
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.5]",
    "color": "[var(--demo-neutral-fg-muted)]"
  }
})),
"CloseTrigger": cx("ark-reference-drawer-indent-CloseTrigger", css({
  "&": {
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "position": "[absolute]",
    "top": "[0.75rem]",
    "right": "[0.75rem]",
    "width": "[1.75rem]",
    "height": "[1.75rem]",
    "padding": "[0]",
    "border": "[none]",
    "borderRadius": "[4px]",
    "background": "[transparent]",
    "color": "[var(--demo-neutral-emphasized)]",
    "cursor": "[pointer]",
    "& svg": {
      "width": "[1rem]",
      "height": "[1rem]"
    },
    "&:hover": {
      "background": "[var(--demo-neutral-muted)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[-1px]"
    }
  }
})),
} as const;
export default styles;
