'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { ImageCropper } from '@repo/ui/image-cropper';
import { FlipHorizontalIcon, FlipVerticalIcon } from '@repo/ui/icons';
import { useState } from 'react';
import button from '../../styles/button';
import styles from '../../styles/image-cropper';
export const Flip = () => {
  const [flip, setFlip] = useState({ horizontal: false, vertical: false });
  return (
    <div className={styles.Layout}>
      <div className={button.Group}>
        <button
          type="button"
          aria-label="좌우 반전"
          className={button.Root}
          data-variant={flip.horizontal ? 'solid' : undefined}
          onClick={() => setFlip({ ...flip, horizontal: !flip.horizontal })}
        >
          <FlipHorizontalIcon aria-hidden="true" size={18} />
          가로
        </button>
        <button
          type="button"
          aria-label="상하 반전"
          className={button.Root}
          data-variant={flip.vertical ? 'solid' : undefined}
          onClick={() => setFlip({ ...flip, vertical: !flip.vertical })}
        >
          <FlipVerticalIcon aria-hidden="true" size={18} />
          세로
        </button>
      </div>

      <ImageCropper.Root flip={flip} onFlipChange={(e) => setFlip(e.flip)}>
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
