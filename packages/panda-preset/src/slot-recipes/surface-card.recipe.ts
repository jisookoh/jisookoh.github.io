import { defineSlotRecipe } from '@pandacss/dev';

export const surfaceCardSlotRecipe = defineSlotRecipe({
  className: 'surface-card',
  slots: ['root', 'header', 'title', 'description', 'content'],
  base: {
    root: {
      bg: 'surface',
      borderColor: 'border',
      borderRadius: 'xl',
      borderStyle: 'solid',
      borderWidth: '1px',
      boxShadow: 'md',
      display: 'grid',
      gap: '6',
      maxW: 'lg',
      p: { base: '6', md: '8' },
      width: 'full',
    },
    header: {
      display: 'grid',
      gap: '2',
    },
    title: {
      color: 'text',
      fontSize: { base: '2xl', md: '3xl' },
      fontWeight: 'bold',
      letterSpacing: 'tighter',
      lineHeight: 'tight',
    },
    description: {
      color: 'mutedText',
      fontSize: 'md',
      lineHeight: 'relaxed',
    },
    content: {
      alignItems: 'center',
      display: 'flex',
      gap: '3',
    },
  },
});
