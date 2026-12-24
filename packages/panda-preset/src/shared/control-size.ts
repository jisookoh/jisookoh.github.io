// Unified sizing scale for interactive form controls (Button, Field, Select,
// NumberInput, PinInput, SegmentGroup, etc.). Height: 36 / 48 / 60px.
// Font size: 16 / 16 / 18px. Excludes Table, which keeps its own scale.
export const controlHeight = { sm: '9', md: '12', lg: '15' } as const;
export const controlFontSize = { sm: 'md', md: 'md', lg: 'lg' } as const;
export const controlPaddingX = { sm: '3', md: '4', lg: '5' } as const;
