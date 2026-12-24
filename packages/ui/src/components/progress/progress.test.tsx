import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { Progress as PublicProgress } from '@repo/ui';

import { Progress, ProgressRange, ProgressRoot, progressRecipe, useProgress } from './index';
import type { ProgressRootProps } from './index';

const progressTypeExample: ProgressRootProps = { defaultValue: 40, max: 100 };
void progressTypeExample;

function ProgressFixture({ value = 40 }: { value?: number | null }) {
  return (
    <Progress.Root max={100} value={value} variant="success">
      <Progress.Label>Upload progress</Progress.Label>
      <Progress.Track>
        <Progress.Range />
      </Progress.Track>
      <Progress.ValueText />
    </Progress.Root>
  );
}

function ControlledProgressFixture({ onValueChange }: { onValueChange: (value: number) => void }) {
  const progress = useProgress({
    onValueChange: (details) => onValueChange(details.value ?? 0),
    value: 20,
  });

  return (
    <>
      <button onClick={() => progress.setValue(30)} type="button">
        Set controlled progress
      </button>
      <Progress.RootProvider value={progress}>
        <Progress.Label>Controlled progress</Progress.Label>
        <Progress.Track>
          <Progress.Range />
        </Progress.Track>
      </Progress.RootProvider>
    </>
  );
}

describe('Progress', () => {
  it('renders a labelled determinate progressbar with value semantics', () => {
    render(<ProgressFixture />);

    const progressbar = screen.getByRole('progressbar');
    expect(progressbar.getAttribute('aria-valuemin')).toBe('0');
    expect(progressbar.getAttribute('aria-valuemax')).toBe('100');
    expect(progressbar.getAttribute('aria-valuenow')).toBe('40');
    expect(progressbar.getAttribute('data-state')).toBe('loading');
  });

  it('represents an indeterminate value without an aria-valuenow', () => {
    render(<ProgressFixture value={null} />);

    const progressbar = screen.getByRole('progressbar');
    expect(progressbar.hasAttribute('aria-valuenow')).toBe(false);
    expect(progressbar.getAttribute('data-state')).toBe('indeterminate');
  });

  it('keeps controlled value ownership with the caller-owned Ark hook', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<ControlledProgressFixture onValueChange={onValueChange} />);

    await user.click(screen.getByRole('button', { name: 'Set controlled progress' }));

    expect(onValueChange).toHaveBeenCalledWith(30);
    expect(screen.getByRole('progressbar').getAttribute('aria-valuenow')).toBe('20');
  });

  it('forwards refs, preserves recipe variants and is publicly importable', () => {
    const rootRef = createRef<HTMLDivElement>();
    const rangeRef = createRef<HTMLDivElement>();
    const expectedClass = progressRecipe({ size: 'sm', variant: 'warning' }).root;

    render(
      <ProgressRoot ref={rootRef} size="sm" variant="warning" className="consumer-class">
        <Progress.Track>
          <ProgressRange ref={rangeRef} />
        </Progress.Track>
      </ProgressRoot>,
    );

    expect(rootRef.current).toBeInstanceOf(HTMLDivElement);
    expect(rangeRef.current).toBeInstanceOf(HTMLDivElement);
    expect(rootRef.current?.className).toContain(expectedClass);
    expect(rootRef.current?.className).toContain('consumer-class');
    expect(PublicProgress.Root).toBe(Progress.Root);
  });

  it('throws a clear error when a styled part is rendered outside Root', () => {
    expect(() => render(<Progress.Range />)).toThrow(
      'Progress compound components must be used within Progress.Root or Progress.RootProvider.',
    );
  });
});
