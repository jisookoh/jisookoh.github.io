import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { ChevronLeft, ChevronRight } from '../../icons';
import { Steps, StepsRoot, stepsRecipe } from './index';
import type { StepsRootProps } from './index';

const stepsTypeExample: StepsRootProps = { count: 2, defaultStep: 0 };
void stepsTypeExample;

function StepsFixture({ linear = false }: { linear?: boolean }) {
  return (
    <Steps.Root count={3} defaultStep={0} linear={linear}>
      <Steps.List aria-label="Account setup">
        <Steps.Item index={0}>
          <Steps.Trigger>
            <Steps.Indicator>1</Steps.Indicator>Profile
          </Steps.Trigger>
          <Steps.Separator />
        </Steps.Item>
        <Steps.Item index={1}>
          <Steps.Trigger>
            <Steps.Indicator>2</Steps.Indicator>Verification
          </Steps.Trigger>
          <Steps.Separator />
        </Steps.Item>
        <Steps.Item index={2}>
          <Steps.Trigger>
            <Steps.Indicator>3</Steps.Indicator>Review
          </Steps.Trigger>
        </Steps.Item>
      </Steps.List>
      <Steps.Content index={0}>Profile content</Steps.Content>
      <Steps.Content index={1}>Verification content</Steps.Content>
      <Steps.Content index={2}>Review content</Steps.Content>
      <Steps.PrevTrigger aria-label="Previous step">
        <ChevronLeft aria-hidden />
      </Steps.PrevTrigger>
      <Steps.NextTrigger aria-label="Next step">
        <ChevronRight aria-hidden />
      </Steps.NextTrigger>
    </Steps.Root>
  );
}

describe('Steps', () => {
  it('supports uncontrolled navigation and exposes current-state data attributes', async () => {
    const user = userEvent.setup();
    render(<StepsFixture />);

    const verification = screen.getByRole('tab', { name: /Verification/ });
    verification.focus();
    await user.keyboard('{Enter}');

    expect(verification.hasAttribute('data-current')).toBe(true);
    expect(verification.getAttribute('aria-selected')).toBe('true');
    expect(
      screen
        .getByText('Verification content')
        .closest('[data-part="content"]')
        ?.getAttribute('data-state'),
    ).toBe('open');
  });

  it('uses disabled navigation controls when no prior step is available', () => {
    render(<StepsFixture />);

    expect(screen.getByRole('button', { name: 'Previous step' }).hasAttribute('disabled')).toBe(
      true,
    );
  });

  it('reports controlled changes without changing caller-owned state', async () => {
    const user = userEvent.setup();
    const onStepChange = vi.fn();
    render(
      <Steps.Root count={2} step={0} onStepChange={onStepChange}>
        <Steps.List>
          <Steps.Item index={0}>
            <Steps.Trigger>Profile</Steps.Trigger>
          </Steps.Item>
          <Steps.Item index={1}>
            <Steps.Trigger>Verification</Steps.Trigger>
          </Steps.Item>
        </Steps.List>
      </Steps.Root>,
    );

    await user.click(screen.getByRole('tab', { name: 'Verification' }));

    expect(onStepChange).toHaveBeenCalledWith(expect.objectContaining({ step: 1 }));
    expect(screen.getByRole('tab', { name: 'Profile' }).hasAttribute('data-current')).toBe(true);
  });

  it('forwards refs and preserves recipe and consumer classes', () => {
    const rootRef = createRef<HTMLDivElement>();
    const expectedClass = stepsRecipe({ size: 'sm', variant: 'enclosed' }).root;
    render(
      <StepsRoot ref={rootRef} count={1} size="sm" variant="enclosed" className="consumer-class" />,
    );

    expect(rootRef.current).toBeInstanceOf(HTMLDivElement);
    expect(rootRef.current?.className).toContain(expectedClass);
    expect(rootRef.current?.className).toContain('consumer-class');
  });

  it('throws a clear error when a styled part is outside Root', () => {
    expect(() => render(<Steps.List />)).toThrow(
      'Steps compound components must be used within Steps.Root or Steps.RootProvider.',
    );
  });
});
