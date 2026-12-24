import { defineSlotRecipe } from '@pandacss/dev';

export const avatarSlotRecipe = defineSlotRecipe({
  className: 'avatar',
  slots: ['root', 'image', 'fallback'],
  base: {
    root: {
      alignItems: 'center',
      bg: 'elevatedSurface',
      borderColor: 'border',
      borderStyle: 'solid',
      borderWidth: '1px',
      color: 'mutedText',
      display: 'inline-flex',
      flexShrink: '0',
      justifyContent: 'center',
      overflow: 'hidden',
    },
    image: { height: 'full', objectFit: 'cover', width: 'full' },
    fallback: {
      alignItems: 'center',
      display: 'inline-flex',
      fontWeight: 'semibold',
      height: 'full',
      justifyContent: 'center',
      width: 'full',
    },
  },
  variants: {
    size: {
      sm: { root: { height: '8', width: '8' }, fallback: { fontSize: 'xs' } },
      md: { root: { height: '10', width: '10' }, fallback: { fontSize: 'sm' } },
      lg: { root: { height: '14', width: '14' }, fallback: { fontSize: 'lg' } },
    },
    shape: {
      circle: { root: { borderRadius: 'full' } },
      rounded: { root: { borderRadius: 'md' } },
    },
  },
  defaultVariants: { size: 'md', shape: 'circle' },
});
