import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';

import { Skeleton as PublicSkeleton } from '@repo/ui';
import { Skeleton as SubpathSkeleton } from '@repo/ui/skeleton';

import { Skeleton, SkeletonRoot, skeletonRecipe } from './index';
import type { SkeletonRootProps } from './index';

const typeExample = {
  animation: 'pulse',
  shape: 'circle',
} satisfies SkeletonRootProps;
void typeExample;

describe('Skeleton', () => {
  it('renders a decorative placeholder with the default rounded shape', () => {
    const expectedClass = skeletonRecipe({ animation: 'pulse', shape: 'rounded' });
    render(<Skeleton data-testid="skeleton" className="consumer-class" />);

    const skeleton = screen.getByTestId('skeleton');
    expect(skeleton.tagName).toBe('DIV');
    expect(skeleton.className).toContain(expectedClass);
    expect(skeleton.className).toContain('consumer-class');
    expect(skeleton.getAttribute('aria-hidden')).toBe('true');
    expect(skeleton.getAttribute('data-loading')).toBe('true');
    expect(skeleton.hasAttribute('inert')).toBe(true);
  });

  it('uses a single child as the rendered element so its dimensions and shape are preserved', () => {
    const ref = createRef<HTMLDivElement>();
    const expectedClass = skeletonRecipe({ animation: 'pulse', shape: 'rounded' });
    render(
      <SkeletonRoot asChild ref={ref}>
        <div
          className="child-class"
          data-testid="child"
          style={{ borderRadius: '9999px', height: 48, width: 48 }}
        >
          사용자
        </div>
      </SkeletonRoot>,
    );

    const child = screen.getByTestId('child');
    expect(child).toBe(ref.current);
    expect(child.className).toContain(expectedClass);
    expect(child.className).toContain('child-class');
    expect(child.style.borderRadius).toBe('9999px');
    expect(child.style.height).toBe('48px');
    expect(child.style.width).toBe('48px');
    expect(child.getAttribute('aria-hidden')).toBe('true');
  });

  it('reveals wrapped content without loading-only accessibility attributes', () => {
    render(
      <Skeleton asChild loading={false}>
        <button type="button">계속</button>
      </Skeleton>,
    );

    const button = screen.getByRole('button', { name: '계속' });
    expect(button.hasAttribute('aria-hidden')).toBe(false);
    expect(button.hasAttribute('data-loading')).toBe(false);
    expect(button.hasAttribute('inert')).toBe(false);
    expect(Skeleton.Root).toBe(SkeletonRoot);
    expect(PublicSkeleton.Root).toBe(Skeleton.Root);
    expect(SubpathSkeleton.Root).toBe(Skeleton.Root);
  });

  it.each(['square', 'rounded', 'circle'] as const)('applies the %s shape', (shape) => {
    const expectedClass = skeletonRecipe({ shape });
    render(<Skeleton data-testid={`skeleton-${shape}`} shape={shape} />);

    expect(screen.getByTestId(`skeleton-${shape}`).className).toContain(expectedClass);
  });
});
