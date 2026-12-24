import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';

import { Callout as PublicCallout } from '@repo/ui';

import { Callout, calloutRecipe } from './index';

describe('Callout', () => {
  it('renders with an accessible status role by default', () => {
    render(
      <Callout.Root>
        <Callout.Icon>
          <span data-testid="icon" />
        </Callout.Icon>
        <Callout.Title>주의</Callout.Title>
        <Callout.Description>확인이 필요합니다.</Callout.Description>
      </Callout.Root>,
    );

    expect(screen.getByRole('status').textContent).toContain('확인이 필요합니다.');
    expect(screen.getByTestId('icon')).toBeTruthy();
  });

  it('allows overriding the default role', () => {
    render(<Callout.Root role="alert">위험합니다.</Callout.Root>);

    expect(screen.getByRole('alert')).toBeTruthy();
  });

  it('forwards refs and applies tone, visual and size variants', () => {
    const ref = createRef<HTMLDivElement>();
    const expectedClass = calloutRecipe({ size: 'lg', tone: 'danger', visual: 'solid' }).root;

    render(
      <Callout.Root ref={ref} className="consumer-class" size="lg" tone="danger" visual="solid">
        위험합니다.
      </Callout.Root>,
    );

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current?.className).toContain(expectedClass);
    expect(ref.current?.className).toContain('consumer-class');
  });

  it.each(['success', 'warning', 'danger', 'info'] as const)(
    'applies the %s tone across both visual styles',
    (tone) => {
      const solidClass = calloutRecipe({ tone, visual: 'solid' }).root;
      const outlineClass = calloutRecipe({ tone, visual: 'outline' }).root;

      const { rerender } = render(
        <Callout.Root data-testid="callout" tone={tone} visual="solid" />,
      );
      expect(screen.getByTestId('callout').className).toContain(solidClass);

      rerender(<Callout.Root data-testid="callout" tone={tone} visual="outline" />);
      expect(screen.getByTestId('callout').className).toContain(outlineClass);
    },
  );

  it('fails clearly when a styled part is rendered outside Root', () => {
    expect(() => render(<Callout.Title>제목</Callout.Title>)).toThrow(
      'Callout compound components must be used within Callout.Root.',
    );
  });

  it('exports the same namespace from the public root', () => {
    expect(PublicCallout.Root).toBe(Callout.Root);
  });
});
