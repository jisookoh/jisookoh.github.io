import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { Avatar as PublicAvatar } from '@repo/ui';

import { Avatar, AvatarImage, AvatarRoot, avatarRecipe } from './index';
import type { AvatarRootProps } from './index';

const avatarTypeExample: AvatarRootProps = { id: 'account-avatar' };
void avatarTypeExample;

function AvatarFixture({ onStatusChange }: { onStatusChange?: (status: string) => void }) {
  return (
    <Avatar.Root onStatusChange={(details) => onStatusChange?.(details.status)}>
      <Avatar.Image alt="Jane Doe" src="/jane.png" />
      <Avatar.Fallback>JD</Avatar.Fallback>
    </Avatar.Root>
  );
}

describe('Avatar', () => {
  it('keeps a readable fallback until the meaningful image has loaded', () => {
    render(<AvatarFixture />);

    const image = screen.getByAltText('Jane Doe');
    expect(image.hasAttribute('hidden')).toBe(true);
    expect(screen.getByText('JD').hasAttribute('hidden')).toBe(false);
  });

  it('switches between image and fallback for load and error status', async () => {
    const onStatusChange = vi.fn();
    render(<AvatarFixture onStatusChange={onStatusChange} />);

    const image = screen.getByAltText('Jane Doe');
    fireEvent.load(image);
    await waitFor(() => {
      expect(image.hasAttribute('hidden')).toBe(false);
      expect(screen.getByText('JD').hasAttribute('hidden')).toBe(true);
      expect(onStatusChange).toHaveBeenCalledWith('loaded');
    });

    fireEvent.error(image);
    await waitFor(() => {
      expect(image.hasAttribute('hidden')).toBe(true);
      expect(screen.getByText('JD').hasAttribute('hidden')).toBe(false);
      expect(onStatusChange).toHaveBeenCalledWith('error');
    });
  });

  it('forwards refs, preserves recipe variants and is publicly importable', () => {
    const rootRef = createRef<HTMLDivElement>();
    const imageRef = createRef<HTMLImageElement>();
    const expectedClass = avatarRecipe({ shape: 'rounded', size: 'sm' }).root;

    render(
      <AvatarRoot ref={rootRef} shape="rounded" size="sm" className="consumer-class">
        <AvatarImage alt="Ref avatar" ref={imageRef} src="/ref.png" />
        <Avatar.Fallback>RA</Avatar.Fallback>
      </AvatarRoot>,
    );

    expect(rootRef.current).toBeInstanceOf(HTMLDivElement);
    expect(imageRef.current).toBeInstanceOf(HTMLImageElement);
    expect(rootRef.current?.className).toContain(expectedClass);
    expect(rootRef.current?.className).toContain('consumer-class');
    expect(PublicAvatar.Root).toBe(Avatar.Root);
  });

  it('throws a clear error when a styled part is rendered outside Root', () => {
    expect(() => render(<Avatar.Fallback>JD</Avatar.Fallback>)).toThrow(
      'Avatar compound components must be used within Avatar.Root or Avatar.RootProvider.',
    );
  });
});
