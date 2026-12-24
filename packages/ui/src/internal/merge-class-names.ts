import { cx } from '@repo/styled-system/css';

export type ClassNameValue = string | false | null | undefined;

export function mergeClassNames(...classNames: ReadonlyArray<ClassNameValue>): string {
  return cx(...classNames);
}
