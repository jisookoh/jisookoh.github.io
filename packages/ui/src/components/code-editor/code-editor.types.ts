import type { ComponentPropsWithoutRef, CSSProperties } from 'react';

export type CodeEditorCssLength = CSSProperties['width'];

export interface CodeEditorRootProps extends ComponentPropsWithoutRef<'div'> {
  minWidth?: CodeEditorCssLength;
}

export type CodeEditorHeaderProps = ComponentPropsWithoutRef<'div'>;
export type CodeEditorMetaProps = ComponentPropsWithoutRef<'div'>;
export type CodeEditorWindowControlsProps = Omit<ComponentPropsWithoutRef<'span'>, 'children'>;
export type CodeEditorLanguageProps = ComponentPropsWithoutRef<'span'>;
export type CodeEditorActionsProps = ComponentPropsWithoutRef<'div'>;

export interface CodeEditorViewProps extends Omit<ComponentPropsWithoutRef<'pre'>, 'children'> {
  code: string;
  label: string;
}
