'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { ImageCropper } from '@repo/ui/image-cropper';
import { ZoomInIcon, ZoomOutIcon } from '@repo/ui/icons';
import { useState } from 'react';
import button from '../../styles/button';
import styles from '../../styles/image-cropper';
export const ZoomLimits = () => {
  const [zoom, setZoom] = useState(1);
  const minZoom = 0.5;
  const maxZoom = 2;
  return (
    <div className={styles.Layout}>
      <div className={button.Group}>
        <button
          type="button"
          aria-label="축소"
          className={button.Root}
          onClick={() => setZoom(Math.max(minZoom, zoom - 0.1))}
        >
          <ZoomOutIcon aria-hidden="true" size={18} />
        </button>
        <span
          className={css({
            fontSize: '[0.875rem]',
            padding: '[0 0.5rem]',
            minWidth: '[3rem]',
            textAlign: '[center]',
          } as SystemStyleObject)}
        >
          {zoom.toFixed(1)}x
        </span>
        <button
          type="button"
          aria-label="확대"
          className={button.Root}
          onClick={() => setZoom(Math.min(maxZoom, zoom + 0.1))}
        >
          <ZoomInIcon aria-hidden="true" size={18} />
        </button>
      </div>

      <p className={styles.Description}>
        확대 범위 {minZoom}배 ~ {maxZoom}x
      </p>

      <ImageCropper.Root
        zoom={zoom}
        onZoomChange={(e) => setZoom(e.zoom)}
        minZoom={minZoom}
        maxZoom={maxZoom}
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
