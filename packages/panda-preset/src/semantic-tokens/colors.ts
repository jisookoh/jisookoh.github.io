import { defineSemanticTokens } from '@pandacss/dev';

export const semanticColors = defineSemanticTokens.colors({
  background: {
    value: { base: '{colors.neutral.50}', _dark: '{colors.neutral.950}' },
  },
  surface: {
    value: { base: '{colors.neutral.0}', _dark: '{colors.neutral.900}' },
  },
  subtleSurface: {
    value: { base: '{colors.neutral.100}', _dark: '{colors.neutral.800}' },
  },
  elevatedSurface: {
    value: { base: '{colors.neutral.0}', _dark: '{colors.neutral.800}' },
  },
  inverseSurface: {
    value: { base: '{colors.neutral.900}', _dark: '{colors.neutral.100}' },
  },
  text: {
    value: { base: '{colors.neutral.900}', _dark: '{colors.neutral.50}' },
  },
  inverseText: {
    value: { base: '{colors.neutral.0}', _dark: '{colors.neutral.950}' },
  },
  mutedText: {
    value: { base: '{colors.neutral.600}', _dark: '{colors.neutral.400}' },
  },
  border: {
    value: { base: '{colors.neutral.200}', _dark: '{colors.neutral.700}' },
  },
  focusRing: {
    value: { base: '{colors.primary.500}', _dark: '{colors.primary.400}' },
  },
  interactive: {
    value: { base: '{colors.primary.600}', _dark: '{colors.primary.400}' },
  },
  interactiveHover: {
    value: { base: '{colors.primary.700}', _dark: '{colors.primary.300}' },
  },
  interactivePressed: {
    value: { base: '{colors.primary.800}', _dark: '{colors.primary.200}' },
  },
  onInteractive: {
    value: { base: '{colors.neutral.0}', _dark: '{colors.neutral.950}' },
  },
  disabledBackground: {
    value: { base: '{colors.neutral.200}', _dark: '{colors.neutral.800}' },
  },
  disabledText: {
    value: { base: '{colors.neutral.500}', _dark: '{colors.neutral.500}' },
  },
  skeletonBackground: {
    value: { base: '{colors.neutral.200}', _dark: '{colors.neutral.700}' },
  },
  success: {
    value: { base: '{colors.success.600}', _dark: '{colors.success.500}' },
  },
  successText: {
    value: { base: '{colors.success.700}', _dark: '{colors.success.500}' },
  },
  successSurface: {
    value: { base: '{colors.success.50}', _dark: '{colors.success.900}' },
  },
  warning: {
    value: { base: '{colors.warning.600}', _dark: '{colors.warning.500}' },
  },
  warningText: {
    value: { base: '{colors.warning.700}', _dark: '{colors.warning.500}' },
  },
  warningSurface: {
    value: { base: '{colors.warning.50}', _dark: '{colors.warning.900}' },
  },
  danger: {
    value: { base: '{colors.danger.600}', _dark: '{colors.danger.500}' },
  },
  dangerText: {
    value: { base: '{colors.danger.700}', _dark: '{colors.danger.500}' },
  },
  dangerSurface: {
    value: { base: '{colors.danger.50}', _dark: '{colors.danger.900}' },
  },
  info: {
    value: { base: '{colors.primary.600}', _dark: '{colors.primary.400}' },
  },
  infoText: {
    value: { base: '{colors.primary.700}', _dark: '{colors.primary.300}' },
  },
  infoSurface: {
    value: { base: '{colors.primary.50}', _dark: '{colors.primary.900}' },
  },
});
