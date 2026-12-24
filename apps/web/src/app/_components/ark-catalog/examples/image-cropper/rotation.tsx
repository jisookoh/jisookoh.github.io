'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { ImageCropper } from '@repo/ui/image-cropper';
import { RotateCcwIcon, RotateCwIcon } from '@repo/ui/icons';
import { useState } from 'react';
import button from '../../styles/button';
import styles from '../../styles/image-cropper';
export const Rotation = () => {
  const [rotation, setRotation] = useState(0);
  return (
    <div className={styles.Layout}>
      <div className={button.Group}>
        <button
          type="button"
          aria-label="반시계 방향 회전"
          className={button.Root}
          onClick={() => setRotation(rotation - 90)}
        >
          <RotateCcwIcon aria-hidden="true" size={18} />
        </button>
        <button
          type="button"
          aria-label="시계 방향 회전"
          className={button.Root}
          onClick={() => setRotation(rotation + 90)}
        >
          <RotateCwIcon aria-hidden="true" size={18} />
        </button>
        <span
          className={css({
            fontSize: '[0.875rem]',
            padding: '[0 0.5rem]',
          } as SystemStyleObject)}
        >
          {rotation}°
        </span>
      </div>

      <ImageCropper.Root
        rotation={rotation}
        onRotationChange={(e) => setRotation(e.rotation)}
      >
        <ImageCropper.Viewport>
          <ImageCropper.Image
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800"
            alt="예시"
          />
          <ImageCropper.Selection
            aria-label="자르기 영역입니다. 방향키로 이동하고 Alt와 방향키로 크기를 조절하세요."
          >
            {ImageCropper.handles.map((position) => (
              <ImageCropper.Handle key={position} position={position}>
                <div />
              </ImageCropper.Handle>
            ))}
            <ImageCropper.Grid axis="horizontal" />
            <ImageCropper.Grid axis="vertical" />
          </ImageCropper.Selection>
        </ImageCropper.Viewport>
      </ImageCropper.Root>
    </div>
  );
};
