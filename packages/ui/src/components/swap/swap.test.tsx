import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { Swap as PublicSwap } from '@repo/ui';
import { Swap, SwapRoot, swapRecipe } from './index';
import type { SwapRootProps } from './index';
const example: SwapRootProps = { swap: true };
void example;
describe('Swap', () => {
  it('reflects the controlled swap state through Ark data attributes', () => {
    const { rerender } = render(
      <Swap.Root swap={false}>
        <Swap.Indicator type="off">Off</Swap.Indicator>
        <Swap.Indicator type="on">On</Swap.Indicator>
      </Swap.Root>,
    );
    const root = screen.getByText('Off').parentElement;
    expect(root?.getAttribute('data-swap')).toBe('off');
    expect(screen.getByText('Off').getAttribute('data-type')).toBe('off');
    rerender(
      <Swap.Root swap>
        <Swap.Indicator type="off">Off</Swap.Indicator>
        <Swap.Indicator type="on">On</Swap.Indicator>
      </Swap.Root>,
    );
    expect(root?.getAttribute('data-swap')).toBe('on');
    expect(screen.getByText('On').getAttribute('data-type')).toBe('on');
  });
  it('forwards refs, recipe variants and public import', () => {
    const ref = createRef<HTMLSpanElement>();
    const expected = swapRecipe({ size: 'sm' }).root;
    render(<SwapRoot ref={ref} size="sm" className="consumer-class" />);
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
    expect(ref.current?.className).toContain(expected);
    expect(ref.current?.className).toContain('consumer-class');
    expect(PublicSwap.Root).toBe(Swap.Root);
  });
  it('throws outside Root', () => {
    expect(() => render(<Swap.Indicator type="on">On</Swap.Indicator>)).toThrow(
      'Swap compound components must be used within Swap.Root or Swap.RootProvider.',
    );
  });
});
