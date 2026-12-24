import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';

import { Timer as PublicTimer } from '@repo/ui';

import { Timer, TimerRoot, timerRecipe } from './index';
import type { TimerRootProps } from './index';

const timerTypeExample: TimerRootProps = { autoStart: false, startMs: 30_000 };
void timerTypeExample;

function TimerFixture() {
  return (
    <Timer.Root
      autoStart={false}
      startMs={30_000}
      translations={{ areaLabel: () => 'Elapsed duration' }}
    >
      <Timer.Area>
        <Timer.Item type="minutes">00</Timer.Item>
        <Timer.Separator>:</Timer.Separator>
        <Timer.Item type="seconds">30</Timer.Item>
      </Timer.Area>
      <Timer.Control>
        <Timer.ActionTrigger action="start">Start timer</Timer.ActionTrigger>
        <Timer.ActionTrigger action="pause">Pause timer</Timer.ActionTrigger>
        <Timer.ActionTrigger action="reset">Reset timer</Timer.ActionTrigger>
      </Timer.Control>
    </Timer.Root>
  );
}

describe('Timer', () => {
  it('renders the named timer area and exposes semantic timer parts', () => {
    render(<TimerFixture />);

    expect(
      screen.getByRole('timer', { name: 'Elapsed duration' }).getAttribute('aria-atomic'),
    ).toBe('true');
    expect(screen.getByText('00').getAttribute('data-type')).toBe('minutes');
    expect(screen.getByText(':').getAttribute('aria-hidden')).toBe('true');
  });

  it('activates start and pause through the keyboard-accessible Ark action triggers', async () => {
    const user = userEvent.setup();
    render(<TimerFixture />);

    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Start timer' }));
    await user.keyboard('{Enter}');

    expect(screen.queryByRole('button', { name: 'Start timer' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Pause timer' })).toBeInstanceOf(HTMLButtonElement);

    await user.keyboard('{Enter}');
    expect(screen.getByRole('button', { name: 'Reset timer' })).toBeInstanceOf(HTMLButtonElement);
  });

  it('forwards refs, preserves recipe variants and is publicly importable', () => {
    const rootRef = createRef<HTMLDivElement>();
    const expectedClass = timerRecipe({ size: 'sm', variant: 'subtle' }).root;

    render(<TimerRoot ref={rootRef} size="sm" variant="subtle" className="consumer-class" />);

    expect(rootRef.current).toBeInstanceOf(HTMLDivElement);
    expect(rootRef.current?.className).toContain(expectedClass);
    expect(rootRef.current?.className).toContain('consumer-class');
    expect(PublicTimer.Root).toBe(Timer.Root);
  });

  it('throws a clear error when a styled part is rendered outside Root', () => {
    expect(() => render(<Timer.Area />)).toThrow(
      'Timer compound components must be used within Timer.Root or Timer.RootProvider.',
    );
  });
});
