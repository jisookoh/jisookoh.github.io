import { fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { ScrollArea as PublicScrollArea } from '@repo/ui';
import { ScrollArea, ScrollAreaRoot, scrollAreaRecipe } from './index';
import type { ScrollAreaRootProps } from './index';
const example: ScrollAreaRootProps = {};
void example;
describe('ScrollArea', () => {
  it('renders the Ark viewport and custom scrollbar anatomy', () => {
    render(
      <ScrollArea.Root>
        <ScrollArea.Viewport tabIndex={0}>
          <ScrollArea.Content>Scrollable content</ScrollArea.Content>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar orientation="vertical">
          <ScrollArea.Thumb />
        </ScrollArea.Scrollbar>
        <ScrollArea.Corner />
      </ScrollArea.Root>,
    );
    const viewport = screen.getByText('Scrollable content').parentElement;
    expect(viewport?.getAttribute('data-part')).toBe('viewport');
    expect(
      screen
        .getByText('Scrollable content')
        .parentElement?.parentElement?.getAttribute('data-part'),
    ).toBe('root');
    fireEvent.keyDown(viewport as HTMLElement, { key: 'PageDown' });
  });
  it('forwards refs, recipe variants and public import', () => {
    const ref = createRef<HTMLDivElement>();
    const expected = scrollAreaRecipe({ size: 'sm', variant: 'subtle' }).root;
    render(<ScrollAreaRoot ref={ref} size="sm" variant="subtle" className="consumer-class" />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current?.className).toContain(expected);
    expect(ref.current?.className).toContain('consumer-class');
    expect(PublicScrollArea.Root).toBe(ScrollArea.Root);
  });
  it('throws outside Root', () => {
    expect(() => render(<ScrollArea.Viewport />)).toThrow(
      'ScrollArea compound components must be used within ScrollArea.Root or ScrollArea.RootProvider.',
    );
  });
});
