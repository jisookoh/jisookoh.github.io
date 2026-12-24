import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { Marquee as PublicMarquee } from '@repo/ui';
import { Marquee, MarqueeRoot, marqueeRecipe } from './index';
import type { MarqueeRootProps } from './index';
const example: MarqueeRootProps = { defaultPaused: true, translations: { root: 'Latest updates' } };
void example;
describe('Marquee', () => {
  it('exposes a labelled paused marquee region and preserves item content', () => {
    render(
      <Marquee.Root defaultPaused translations={{ root: 'Latest updates' }}>
        <Marquee.Viewport>
          <Marquee.Content>
            <Marquee.Item>Network status</Marquee.Item>
          </Marquee.Content>
        </Marquee.Viewport>
      </Marquee.Root>,
    );
    const root = screen.getByRole('region', { name: 'Latest updates' });
    expect(root.getAttribute('data-state')).toBe('paused');
    expect(screen.getAllByText('Network status')[0]?.getAttribute('data-part')).toBe('item');
  });
  it('supports controlled paused state', () => {
    const { rerender } = render(<Marquee.Root paused translations={{ root: 'Updates' }} />);
    expect(screen.getByRole('region').getAttribute('data-paused')).toBe('');
    rerender(<Marquee.Root paused={false} translations={{ root: 'Updates' }} />);
    expect(screen.getByRole('region').hasAttribute('data-paused')).toBe(false);
  });
  it('forwards refs, variants and public import', () => {
    const ref = createRef<HTMLDivElement>();
    const expected = marqueeRecipe({ size: 'sm', variant: 'subtle' }).root;
    render(
      <MarqueeRoot
        ref={ref}
        size="sm"
        variant="subtle"
        className="consumer-class"
        translations={{ root: 'Updates' }}
      />,
    );
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current?.className).toContain(expected);
    expect(ref.current?.className).toContain('consumer-class');
    expect(PublicMarquee.Root).toBe(Marquee.Root);
  });
  it('throws outside Root', () => {
    expect(() => render(<Marquee.Item />)).toThrow(
      'Marquee compound components must be used within Marquee.Root or Marquee.RootProvider.',
    );
  });
});
