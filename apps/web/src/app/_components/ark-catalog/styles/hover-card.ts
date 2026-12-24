// Ark UI example styles translated to Panda CSS. MIT; see THIRD_PARTY_NOTICES.md.
import {css,cx} from '@repo/styled-system/css';
const styles={
"Trigger": cx("ark-reference-hover-card-Trigger", css({
  "&": {
    "display": "[inline-flex]",
    "alignItems": "[center]",
    "gap": "[0.25rem]",
    "color": "[var(--demo-coral-fg)]",
    "textDecoration": "[underline]",
    "textDecorationColor": "[var(--demo-coral-muted)]",
    "textUnderlineOffset": "[2px]",
    "cursor": "[pointer]",
    "fontWeight": "[500]",
    "transition": "[text-decoration-color 150ms, color 150ms]",
    "&:hover": {
      "textDecorationColor": "[var(--demo-coral-fg)]"
    },
    "&:focus-visible": {
      "outline": "[2px solid var(--demo-coral-focus-ring)]",
      "outlineOffset": "[2px]",
      "borderRadius": "[2px]"
    },
    "& svg": {
      "width": "[1em]",
      "height": "[1em]"
    }
  }
})),
"Content": cx("ark-reference-hover-card-Content", css({
  "&": {
    "--arrow-background": "var(--demo-bg-popover)",
    "--arrow-size": "10px",
    "position": "[relative]",
    "display": "[flex]",
    "flexDirection": "[column]",
    "background": "[var(--demo-bg-popover)]",
    "border": "[1px solid var(--demo-border)]",
    "padding": "[1rem]",
    "borderRadius": "[12px]",
    "boxShadow": "[var(--demo-shadow-lg)]",
    "width": "[300px]",
    "outline": "[none]",
    "zIndex": "[calc(var(--demo-popover-z-index) + var(--layer-index, 0))]",
    "transformOrigin": "[var(--transform-origin)]",
    "&[data-state='open']": {
      "animation": "[ark-reference-hover-card-scale-fade-in 0.15s ease-out]"
    },
    "&[data-state='closed']": {
      "animation": "[ark-reference-hover-card-scale-fade-out 0.1s ease-in]"
    }
  }
})),
"Arrow": cx("ark-reference-hover-card-Arrow", css({
  "&": {
    "--arrow-background": "var(--demo-bg-popover)",
    "--arrow-shadow-color": "var(--demo-border)"
  }
})),
"ArrowTip": cx("ark-reference-hover-card-ArrowTip", css({
  "&": {
    "borderTop": "[1px solid var(--demo-border)]",
    "borderLeft": "[1px solid var(--demo-border)]"
  }
})),
"Avatar": cx("ark-reference-hover-card-Avatar", css({
  "&": {
    "width": "[64px]",
    "height": "[64px]",
    "borderRadius": "[50%]",
    "objectFit": "[cover]"
  }
})),
"AvatarFallback": cx("ark-reference-hover-card-AvatarFallback", css({
  "&": {
    "width": "[64px]",
    "height": "[64px]",
    "borderRadius": "[50%]",
    "background": "[var(--demo-coral-subtle)]",
    "color": "[var(--demo-coral-fg)]",
    "display": "[flex]",
    "alignItems": "[center]",
    "justifyContent": "[center]",
    "fontWeight": "[600]",
    "fontSize": "[1.25rem]"
  }
})),
"Header": cx("ark-reference-hover-card-Header", css({
  "&": {
    "display": "[flex]",
    "justifyContent": "[space-between]",
    "alignItems": "[flex-start]",
    "gap": "[0.75rem]"
  }
})),
"Body": cx("ark-reference-hover-card-Body", css({
  "&": {
    "display": "[flex]",
    "flexDirection": "[column]",
    "gap": "[0.75rem]"
  }
})),
"Name": cx("ark-reference-hover-card-Name", css({
  "&": {
    "margin": "[0]",
    "fontSize": "[15px]",
    "fontWeight": "[700]",
    "lineHeight": "[1.25]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"Username": cx("ark-reference-hover-card-Username", css({
  "&": {
    "margin": "[0]",
    "fontSize": "[14px]",
    "color": "[var(--demo-neutral-emphasized)]"
  }
})),
"Bio": cx("ark-reference-hover-card-Bio", css({
  "&": {
    "margin": "[0]",
    "fontSize": "[14px]",
    "lineHeight": "[1.4]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"Stats": cx("ark-reference-hover-card-Stats", css({
  "&": {
    "display": "[flex]",
    "gap": "[1rem]",
    "fontSize": "[14px]"
  }
})),
"Stat": cx("ark-reference-hover-card-Stat", css({
  "&": {
    "display": "[flex]",
    "gap": "[0.25rem]"
  }
})),
"StatValue": cx("ark-reference-hover-card-StatValue", css({
  "&": {
    "fontWeight": "[700]",
    "color": "[var(--demo-neutral-fg)]"
  }
})),
"StatLabel": cx("ark-reference-hover-card-StatLabel", css({
  "&": {
    "color": "[var(--demo-neutral-emphasized)]"
  }
})),
"FollowButton": cx("ark-reference-hover-card-FollowButton", css({
  "&": {
    "padding": "[0.5rem 1rem]",
    "fontSize": "[14px]",
    "fontWeight": "[600]",
    "borderRadius": "[9999px]",
    "border": "[none]",
    "background": "[var(--demo-neutral-fg)]",
    "color": "[var(--demo-neutral-contrast)]",
    "cursor": "[pointer]",
    "transition": "[opacity 150ms]",
    "&:hover": {
      "opacity": "[0.9]"
    }
  }
})),
"Paragraph": cx("ark-reference-hover-card-Paragraph", css({
  "&": {
    "fontSize": "[0.875rem]",
    "lineHeight": "[1.75]",
    "color": "[var(--demo-neutral-fg)]",
    "maxWidth": "[32rem]"
  }
})),
} as const;
export default styles;
