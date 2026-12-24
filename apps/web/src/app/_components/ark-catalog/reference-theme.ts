// Official Ark UI demo tokens, isolated by --demo-* variable names.
import { defineGlobalStyles, defineKeyframes } from '@pandacss/dev';
export const referenceGlobalCss = defineGlobalStyles({
  ":root": {
    "--demo-bg": "white",
    "--demo-bg-default": "white",
    "--demo-border-default": "var(--demo-border)",
    "--demo-neutral-bg-subtle": "var(--demo-neutral-subtle)",
    "--demo-coral-solid": "#65a30d",
    "--demo-coral-emphasized": "#4d7c0f",
    "--demo-coral-muted": "#d4eeac",
    "--demo-coral-subtle": "#f4fbea",
    "--demo-coral-fg": "#3f6212",
    "--demo-coral-contrast": "#ffffff",
    "--demo-coral-focus-ring": "#84cc16",
    "--demo-neutral-solid": "#8d8d86",
    "--demo-neutral-emphasized": "#82827c",
    "--demo-neutral-muted": "#e2e1de",
    "--demo-neutral-subtle": "#f1f0ef",
    "--demo-neutral-fg": "#21201c",
    "--demo-neutral-fg-muted": "#61605b",
    "--demo-neutral-contrast": "white",
    "--demo-neutral-focus-ring": "#bcbbb5",
    "--demo-border": "#e9e8e6",
    "--demo-border-muted": "#f9f9f8",
    "--demo-border-emphasized": "#dad9d6",
    "--demo-error": "#ff4444",
    "--demo-bg-popover": "white",
    "--demo-bg-thumb": "white",
    "--demo-bg-checkbox": "white",
    "--demo-popover-z-index": "1400",
    "--demo-backdrop": "rgb(0 0 0 / 0.4)",
    "--demo-shadow-xs": "0 1px 2px 0 rgb(0 0 0 / 0.05)",
    "--demo-shadow-sm": "0 1px 3px 0 rgb(0 0 0 / 0.08), 0 1px 2px -1px rgb(0 0 0 / 0.08)",
    "--demo-shadow-md": "0 4px 6px -1px rgb(0 0 0 / 0.08), 0 2px 4px -2px rgb(0 0 0 / 0.06)",
    "--demo-shadow-lg": "0 10px 15px -3px rgb(0 0 0 / 0.08), 0 4px 6px -4px rgb(0 0 0 / 0.04)",
    "--demo-shadow-xl": "0 20px 25px -5px rgb(0 0 0 / 0.08), 0 8px 10px -6px rgb(0 0 0 / 0.04)",
    "--demo-shadow-2xl": "0 25px 50px -12px rgb(0 0 0 / 0.15)",
    "--demo-json-string": "#205dcc",
    "--demo-json-number": "#0550ae",
    "--demo-json-boolean": "#b35900",
    "--demo-json-key": "#116329",
    "--demo-json-accent": "#6f42c1"
  },
  "[data-theme=\"dark\"]": {
    "--demo-bg": "#111110",
    "--demo-bg-default": "#111110",
    "--demo-backdrop": "rgb(0 0 0 / 0.7)",
    "--demo-coral-solid": "#a3e635",
    "--demo-coral-emphasized": "#bef264",
    "--demo-coral-muted": "#3a4f28",
    "--demo-coral-subtle": "#212b1a",
    "--demo-coral-fg": "#a3e635",
    "--demo-coral-contrast": "#111410",
    "--demo-coral-focus-ring": "#84cc16",
    "--demo-neutral-solid": "#6f6d66",
    "--demo-neutral-emphasized": "#7c7b74",
    "--demo-neutral-muted": "#31312e",
    "--demo-neutral-subtle": "#222221",
    "--demo-neutral-fg": "#eeeeec",
    "--demo-neutral-fg-muted": "#a9a9a3",
    "--demo-neutral-contrast": "white",
    "--demo-neutral-focus-ring": "#62605b",
    "--demo-border": "#2a2a28",
    "--demo-border-muted": "#191918",
    "--demo-border-emphasized": "#3b3a37",
    "--demo-error": "#ff4444",
    "--demo-bg-popover": "#111110",
    "--demo-bg-thumb": "#111110",
    "--demo-bg-checkbox": "#111110",
    "--demo-shadow-xs": "0 1px 2px 0 rgb(0 0 0 / 0.15)",
    "--demo-shadow-sm": "0 1px 3px 0 rgb(0 0 0 / 0.2), 0 1px 2px -1px rgb(0 0 0 / 0.15)",
    "--demo-shadow-md": "0 4px 6px -1px rgb(0 0 0 / 0.2), 0 2px 4px -2px rgb(0 0 0 / 0.12)",
    "--demo-shadow-lg": "0 10px 15px -3px rgb(0 0 0 / 0.2), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
    "--demo-shadow-xl": "0 20px 25px -5px rgb(0 0 0 / 0.25), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
    "--demo-shadow-2xl": "0 25px 50px -12px rgb(0 0 0 / 0.35)",
    "--demo-json-string": "#ff7b72",
    "--demo-json-number": "#79c0ff",
    "--demo-json-boolean": "#ffa657",
    "--demo-json-key": "#7ee787",
    "--demo-json-accent": "#d2a8ff"
  }
});
export const referenceKeyframes=defineKeyframes({
  "ark-reference-accordion-expand-height": {
    "from": {
      "height": "0"
    },
    "to": {
      "height": "var(--height)"
    }
  },
  "ark-reference-accordion-expand-width": {
    "from": {
      "width": "0"
    },
    "to": {
      "width": "var(--width)"
    }
  },
  "ark-reference-accordion-collapse-width": {
    "from": {
      "width": "var(--width)"
    },
    "to": {
      "width": "0"
    }
  },
  "ark-reference-accordion-collapse-height": {
    "from": {
      "height": "var(--height)"
    },
    "to": {
      "height": "0"
    }
  },
  "ark-reference-accordion-fade-in": {
    "from": {
      "opacity": "0"
    },
    "to": {
      "opacity": "1"
    }
  },
  "ark-reference-accordion-fade-out": {
    "from": {
      "opacity": "1"
    },
    "to": {
      "opacity": "0"
    }
  },
  "ark-reference-collapsible-expand-height": {
    "from": {
      "height": "var(--collapsed-height, 0)"
    },
    "to": {
      "height": "var(--height)"
    }
  },
  "ark-reference-collapsible-collapse-height": {
    "from": {
      "height": "var(--height)"
    },
    "to": {
      "height": "var(--collapsed-height, 0)"
    }
  },
  "ark-reference-collapsible-fade-in": {
    "from": {
      "opacity": "0"
    },
    "to": {
      "opacity": "1"
    }
  },
  "ark-reference-collapsible-fade-out": {
    "from": {
      "opacity": "1"
    },
    "to": {
      "opacity": "0"
    }
  },
  "ark-reference-color-picker-scale-fade-in": {
    "from": {
      "opacity": "0",
      "transform": "scale(0.95)"
    },
    "to": {
      "opacity": "1",
      "transform": "scale(1)"
    }
  },
  "ark-reference-color-picker-scale-fade-out": {
    "from": {
      "opacity": "1",
      "transform": "scale(1)"
    },
    "to": {
      "opacity": "0",
      "transform": "scale(0.95)"
    }
  },
  "ark-reference-combobox-spin": {
    "from": {
      "transform": "rotate(0deg)"
    },
    "to": {
      "transform": "rotate(360deg)"
    }
  },
  "ark-reference-combobox-scale-fade-in": {
    "from": {
      "opacity": "0",
      "transform": "scale(0.95)"
    },
    "to": {
      "opacity": "1",
      "transform": "scale(1)"
    }
  },
  "ark-reference-combobox-scale-fade-out": {
    "from": {
      "opacity": "1",
      "transform": "scale(1)"
    },
    "to": {
      "opacity": "0",
      "transform": "scale(0.95)"
    }
  },
  "ark-reference-date-picker-datepicker-fade-in": {
    "from": {
      "opacity": "0",
      "transform": "translateY(-4px)"
    },
    "to": {
      "opacity": "1",
      "transform": "translateY(0)"
    }
  },
  "ark-reference-date-picker-datepicker-fade-out": {
    "from": {
      "opacity": "1",
      "transform": "translateY(0)"
    },
    "to": {
      "opacity": "0",
      "transform": "translateY(-4px)"
    }
  },
  "ark-reference-dialog-fade-in": {
    "from": {
      "opacity": "0"
    },
    "to": {
      "opacity": "1"
    }
  },
  "ark-reference-dialog-fade-out": {
    "from": {
      "opacity": "1"
    },
    "to": {
      "opacity": "0"
    }
  },
  "ark-reference-dialog-scale-fade-in": {
    "from": {
      "opacity": "0",
      "transform": "scale(0.95)"
    },
    "to": {
      "opacity": "1",
      "transform": "scale(1)"
    }
  },
  "ark-reference-dialog-scale-fade-out": {
    "from": {
      "opacity": "1",
      "transform": "scale(1)"
    },
    "to": {
      "opacity": "0",
      "transform": "scale(0.95)"
    }
  },
  "ark-reference-drawer-indent-indent-fade-in": {
    "from": {
      "opacity": "0"
    },
    "to": {
      "opacity": "1"
    }
  },
  "ark-reference-drawer-indent-indent-fade-out": {
    "from": {
      "opacity": "1"
    },
    "to": {
      "opacity": "0"
    }
  },
  "ark-reference-drawer-indent-indent-slide-in": {
    "from": {
      "transform": "translate3d(0, 100%, 0)"
    },
    "to": {
      "transform": "translate3d(var(--drawer-translate-x, 0), var(--drawer-translate-y, 0), 0)"
    }
  },
  "ark-reference-drawer-indent-indent-slide-out": {
    "from": {
      "transform": "translate3d(var(--drawer-translate-x, 0), var(--drawer-translate-y, 0), 0)"
    },
    "to": {
      "transform": "translate3d(0, 100%, 0)"
    }
  },
  "ark-reference-drawer-fade-in": {
    "from": {
      "opacity": "0"
    },
    "to": {
      "opacity": "1"
    }
  },
  "ark-reference-drawer-fade-out": {
    "from": {
      "opacity": "1"
    },
    "to": {
      "opacity": "0"
    }
  },
  "ark-reference-drawer-slide-in-bottom": {
    "from": {
      "transform": "translate3d(0, 100%, 0)"
    },
    "to": {
      "transform": "translate3d(var(--drawer-translate-x, 0), var(--drawer-translate-y, 0), 0)"
    }
  },
  "ark-reference-drawer-slide-out-bottom": {
    "from": {
      "transform": "translate3d(var(--drawer-translate-x, 0), var(--drawer-translate-y, 0), 0)"
    },
    "to": {
      "transform": "translate3d(0, 100%, 0)"
    }
  },
  "ark-reference-drawer-slide-in-top": {
    "from": {
      "transform": "translate3d(0, -100%, 0)"
    },
    "to": {
      "transform": "translate3d(var(--drawer-translate-x, 0), var(--drawer-translate-y, 0), 0)"
    }
  },
  "ark-reference-drawer-slide-out-top": {
    "from": {
      "transform": "translate3d(var(--drawer-translate-x, 0), var(--drawer-translate-y, 0), 0)"
    },
    "to": {
      "transform": "translate3d(0, -100%, 0)"
    }
  },
  "ark-reference-drawer-slide-in-left": {
    "from": {
      "transform": "translate3d(-100%, 0, 0)"
    },
    "to": {
      "transform": "translate3d(var(--drawer-translate-x, 0), var(--drawer-translate-y, 0), 0)"
    }
  },
  "ark-reference-drawer-slide-out-left": {
    "from": {
      "transform": "translate3d(var(--drawer-translate-x, 0), var(--drawer-translate-y, 0), 0)"
    },
    "to": {
      "transform": "translate3d(-100%, 0, 0)"
    }
  },
  "ark-reference-drawer-slide-in-right": {
    "from": {
      "transform": "translate3d(100%, 0, 0)"
    },
    "to": {
      "transform": "translate3d(var(--drawer-translate-x, 0), var(--drawer-translate-y, 0), 0)"
    }
  },
  "ark-reference-drawer-slide-out-right": {
    "from": {
      "transform": "translate3d(var(--drawer-translate-x, 0), var(--drawer-translate-y, 0), 0)"
    },
    "to": {
      "transform": "translate3d(100%, 0, 0)"
    }
  },
  "ark-reference-hover-card-scale-fade-in": {
    "from": {
      "opacity": "0",
      "transform": "scale(0.96)"
    },
    "to": {
      "opacity": "1",
      "transform": "scale(1)"
    }
  },
  "ark-reference-hover-card-scale-fade-out": {
    "from": {
      "opacity": "1",
      "transform": "scale(1)"
    },
    "to": {
      "opacity": "0",
      "transform": "scale(0.96)"
    }
  },
  "ark-reference-marquee-marqueeX": {
    "0%": {
      "transform": "translateX(0%)"
    },
    "100%": {
      "transform": "translateX(var(--marquee-translate))"
    }
  },
  "ark-reference-marquee-marqueeY": {
    "0%": {
      "transform": "translateY(0%)"
    },
    "100%": {
      "transform": "translateY(var(--marquee-translate))"
    }
  },
  "ark-reference-menu-scale-fade-in": {
    "from": {
      "opacity": "0",
      "transform": "scale(0.96)"
    },
    "to": {
      "opacity": "1",
      "transform": "scale(1)"
    }
  },
  "ark-reference-menu-scale-fade-out": {
    "from": {
      "opacity": "1",
      "transform": "scale(1)"
    },
    "to": {
      "opacity": "0",
      "transform": "scale(0.96)"
    }
  },
  "ark-reference-navigation-menu-vertical-scale-in": {
    "from": {
      "opacity": "0",
      "transform": "scale(0.95)"
    },
    "to": {
      "opacity": "1",
      "transform": "scale(1)"
    }
  },
  "ark-reference-navigation-menu-vertical-scale-out": {
    "from": {
      "opacity": "1",
      "transform": "scale(1)"
    },
    "to": {
      "opacity": "0",
      "transform": "scale(0.97)"
    }
  },
  "ark-reference-navigation-menu-viewport-scale-in": {
    "from": {
      "opacity": "0",
      "transform": "rotateX(-20deg) scale(0.96)"
    },
    "to": {
      "opacity": "1",
      "transform": "rotateX(0deg) scale(1)"
    }
  },
  "ark-reference-navigation-menu-viewport-scale-out": {
    "from": {
      "opacity": "1",
      "transform": "rotateX(0deg) scale(1)"
    },
    "to": {
      "opacity": "0",
      "transform": "rotateX(-8deg) scale(0.98)"
    }
  },
  "ark-reference-navigation-menu-viewport-fade-in": {
    "from": {
      "opacity": "0"
    },
    "to": {
      "opacity": "1"
    }
  },
  "ark-reference-navigation-menu-viewport-fade-out": {
    "from": {
      "opacity": "1"
    },
    "to": {
      "opacity": "0"
    }
  },
  "ark-reference-navigation-menu-viewport-from-right": {
    "from": {
      "transform": "translate3d(1.5rem, 0, 0)",
      "opacity": "0"
    },
    "to": {
      "transform": "translate3d(0, 0, 0)",
      "opacity": "1"
    }
  },
  "ark-reference-navigation-menu-viewport-from-left": {
    "from": {
      "transform": "translate3d(-1.5rem, 0, 0)",
      "opacity": "0"
    },
    "to": {
      "transform": "translate3d(0, 0, 0)",
      "opacity": "1"
    }
  },
  "ark-reference-navigation-menu-viewport-to-right": {
    "from": {
      "transform": "translate3d(0, 0, 0)",
      "opacity": "1"
    },
    "to": {
      "transform": "translate3d(1.5rem, 0, 0)",
      "opacity": "0"
    }
  },
  "ark-reference-navigation-menu-viewport-to-left": {
    "from": {
      "transform": "translate3d(0, 0, 0)",
      "opacity": "1"
    },
    "to": {
      "transform": "translate3d(-1.5rem, 0, 0)",
      "opacity": "0"
    }
  },
  "ark-reference-navigation-menu-fade-in": {
    "from": {
      "opacity": "0"
    },
    "to": {
      "opacity": "1"
    }
  },
  "ark-reference-navigation-menu-scale-in": {
    "from": {
      "opacity": "0",
      "transform": "rotateX(-30deg) scale(0.9)"
    },
    "to": {
      "opacity": "1",
      "transform": "rotateX(0deg) scale(1)"
    }
  },
  "ark-reference-navigation-menu-scale-out": {
    "from": {
      "opacity": "1",
      "transform": "rotateX(0deg) scale(1)"
    },
    "to": {
      "opacity": "0",
      "transform": "rotateX(-10deg) scale(0.95)"
    }
  },
  "ark-reference-popover-scale-fade-in": {
    "from": {
      "opacity": "0",
      "transform": "scale(0.96)"
    },
    "to": {
      "opacity": "1",
      "transform": "scale(1)"
    }
  },
  "ark-reference-popover-scale-fade-out": {
    "from": {
      "opacity": "1",
      "transform": "scale(1)"
    },
    "to": {
      "opacity": "0",
      "transform": "scale(0.96)"
    }
  },
  "ark-reference-progress-circular-circle-spin": {
    "from": {
      "transform": "rotate(0deg)"
    },
    "to": {
      "transform": "rotate(360deg)"
    }
  },
  "ark-reference-progress-circular-circle-range-indeterminate": {
    "0%": {
      "strokeDasharray": "1px 181px",
      "strokeDashoffset": "0"
    },
    "50%": {
      "strokeDasharray": "91px 91px",
      "strokeDashoffset": "-45px"
    },
    "100%": {
      "strokeDasharray": "91px 91px",
      "strokeDashoffset": "-182px"
    }
  },
  "ark-reference-progress-indeterminate": {
    "0%": {
      "transform": "translateX(-100%)"
    },
    "100%": {
      "transform": "translateX(200%)"
    }
  },
  "ark-reference-select-scale-fade-in": {
    "from": {
      "opacity": "0",
      "transform": "scale(0.95)"
    },
    "to": {
      "opacity": "1",
      "transform": "scale(1)"
    }
  },
  "ark-reference-select-scale-fade-out": {
    "from": {
      "opacity": "1",
      "transform": "scale(1)"
    },
    "to": {
      "opacity": "0",
      "transform": "scale(0.95)"
    }
  },
  "ark-reference-toast-spin": {
    "from": {
      "transform": "rotate(0deg)"
    },
    "to": {
      "transform": "rotate(360deg)"
    }
  },
  "ark-reference-toc-fade-in": {
    "from": {
      "opacity": "0"
    },
    "to": {
      "opacity": "1"
    }
  },
  "ark-reference-toc-fade-out": {
    "from": {
      "opacity": "1"
    },
    "to": {
      "opacity": "0"
    }
  },
  "ark-reference-toc-scale-in": {
    "from": {
      "transform": "scale(0)"
    },
    "to": {
      "transform": "scale(1)"
    }
  },
  "ark-reference-toc-scale-out": {
    "from": {
      "transform": "scale(1)"
    },
    "to": {
      "transform": "scale(0)"
    }
  },
  "ark-reference-tooltip-scale-fade-in": {
    "from": {
      "opacity": "0",
      "transform": "scale(0.96)"
    },
    "to": {
      "opacity": "1",
      "transform": "scale(1)"
    }
  },
  "ark-reference-tooltip-scale-fade-out": {
    "from": {
      "opacity": "1",
      "transform": "scale(1)"
    },
    "to": {
      "opacity": "0",
      "transform": "scale(0.96)"
    }
  },
  "ark-reference-tour-scale-fade-in": {
    "from": {
      "opacity": "0",
      "transform": "scale(0.96)"
    },
    "to": {
      "opacity": "1",
      "transform": "scale(1)"
    }
  },
  "ark-reference-tour-scale-fade-out": {
    "from": {
      "opacity": "1",
      "transform": "scale(1)"
    },
    "to": {
      "opacity": "0",
      "transform": "scale(0.96)"
    }
  },
  "ark-reference-tree-view-expand-height": {
    "from": {
      "height": "0"
    },
    "to": {
      "height": "var(--height)"
    }
  },
  "ark-reference-tree-view-collapse-height": {
    "from": {
      "height": "var(--height)"
    },
    "to": {
      "height": "0"
    }
  },
  "ark-reference-tree-view-fade-in": {
    "from": {
      "opacity": "0"
    },
    "to": {
      "opacity": "1"
    }
  },
  "ark-reference-tree-view-fade-out": {
    "from": {
      "opacity": "1"
    },
    "to": {
      "opacity": "0"
    }
  },
  "ark-reference-tree-view-spin": {
    "from": {
      "transform": "rotate(0deg)"
    },
    "to": {
      "transform": "rotate(360deg)"
    }
  }
});
