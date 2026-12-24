import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';

import { Chips as PublicChips } from '@repo/ui';

import { Chips, ChipsRoot, chipsRecipe } from './index';
import type { ChipsRootProps } from './index';

const typeExample = {
  children: '완료',
  size: 'lg',
  tone: 'success',
} satisfies ChipsRootProps;
void typeExample;

describe('Chips', () => {
  it('renders label text in an inline span', () => {
    render(<Chips>대기중</Chips>);

    expect(screen.getByText('대기중').tagName).toBe('SPAN');
  });

  it('forwards refs, applies variants and exposes the compound root alias', () => {
    const ref = createRef<HTMLSpanElement>();
    const expectedClass = chipsRecipe({ size: 'lg', tone: 'success' });
    render(
      <ChipsRoot ref={ref} className="consumer-class" size="lg" tone="success">
        완료
      </ChipsRoot>,
    );

    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
    expect(ref.current?.className).toContain(expectedClass);
    expect(ref.current?.className).toContain('consumer-class');
    expect(Chips.Root).toBe(ChipsRoot);
    expect(PublicChips.Root).toBe(Chips.Root);
  });

  it.each(['success', 'error', 'warning', 'info'] as const)('applies the %s tone', (tone) => {
    const expectedClass = chipsRecipe({ tone });
    render(<Chips tone={tone}>상태</Chips>);

    expect(screen.getByText('상태').className).toContain(expectedClass);
  });

  it.each(['sm', 'md', 'lg'] as const)('applies the %s size', (size) => {
    const expectedClass = chipsRecipe({ size });
    render(<Chips size={size}>상태</Chips>);

    expect(screen.getByText('상태').className).toContain(expectedClass);
  });
});
