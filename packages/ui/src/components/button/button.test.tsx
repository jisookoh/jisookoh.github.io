import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { Button as PublicButton } from '@repo/ui';

import { Button, ButtonRoot, buttonRecipe } from './index';
import type { ButtonRootProps } from './index';

const typeExample = {
  children: 'Save',
  size: 'lg',
  type: 'submit',
  visual: 'solid',
} satisfies ButtonRootProps;
void typeExample;

describe('Button', () => {
  it('renders a native button with a safe default type', () => {
    render(<Button>Save</Button>);

    expect(screen.getByRole('button', { name: 'Save' }).getAttribute('type')).toBe('button');
  });

  it('supports keyboard activation and disabled state', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const { rerender } = render(<Button onClick={onClick}>Save</Button>);

    const button = screen.getByRole('button', { name: 'Save' });
    button.focus();
    await user.keyboard('{Enter}');

    expect(onClick).toHaveBeenCalledTimes(1);

    rerender(
      <Button disabled onClick={onClick}>
        Save
      </Button>,
    );

    await user.click(screen.getByRole('button', { name: 'Save' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('renders a loading spinner and disables interaction while loading', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button isLoading onClick={onClick}>
        Save
      </Button>,
    );

    const button = screen.getByRole('button', { name: 'Save' });

    expect(button.getAttribute('aria-busy')).toBe('true');
    expect(button.hasAttribute('disabled')).toBe(true);
    expect(button.querySelector('[data-part="spinner"]')).toBeTruthy();
    expect(button.lastElementChild?.getAttribute('data-part')).toBe('spinner');

    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('forwards refs, applies variants and exposes the compound root alias', () => {
    const ref = createRef<HTMLButtonElement>();
    const expectedClass = buttonRecipe({ size: 'lg', visual: 'outline' });
    render(
      <ButtonRoot ref={ref} size="lg" visual="outline" className="consumer-class">
        Save
      </ButtonRoot>,
    );

    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    expect(ref.current?.className).toContain(expectedClass);
    expect(ref.current?.className).toContain('consumer-class');
    expect(Button.Root).toBe(ButtonRoot);
    expect(PublicButton.Root).toBe(Button.Root);
  });

  it.each(['ghost', 'danger', 'primary', 'success'] as const)(
    'applies the %s visual variant',
    (visual) => {
      const expectedClass = buttonRecipe({ size: 'md', visual });
      render(
        <Button size="md" visual={visual}>
          Save
        </Button>,
      );

      expect(screen.getByRole('button', { name: 'Save' }).className).toContain(expectedClass);
    },
  );
});
