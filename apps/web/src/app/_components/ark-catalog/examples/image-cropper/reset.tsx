'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { ImageCropper, useImageCropper } from '@repo/ui/image-cropper';
import {
  FlipHorizontalIcon,
  RotateCwIcon,
  RotateCcwIcon,
  RefreshCwIcon,
  ZoomInIcon,
  ZoomOutIcon,
} from '@repo/ui/icons';
import button from '../../styles/button';
import styles from '../../styles/image-cropper';
export const Reset = () => {
  const imageCropper = useImageCropper();
  return (
    <div className={styles.Layout}>
      <div className={button.Group}>
        <button
          type="button"
          aria-label="축소"
          className={button.Root}
          onClick={() => imageCropper.zoomBy(-0.1)}
        >
          <ZoomOutIcon aria-hidden="true" size={18} />
        </button>
        <button
          type="button"
          aria-label="확대"
          className={button.Root}
          onClick={() => imageCropper.zoomBy(0.1)}
        >
          <ZoomInIcon aria-hidden="true" size={18} />
        </button>
        <button
          type="button"
          aria-label="반시계 방향 회전"
          className={button.Root}
          onClick={() => imageCropper.rotateBy(-90)}
        >
          <RotateCcwIcon aria-hidden="true" size={18} />
        </button>
        <button
          type="button"
          aria-label="시계 방향 회전"
          className={button.Root}
          onClick={() => imageCropper.rotateBy(90)}
        >
          <RotateCwIcon aria-hidden="true" size={18} />
        </button>
        <button
          type="button"
          aria-label="좌우 반전"
          className={button.Root}
          onClick={() => imageCropper.flipHorizontally()}
        >
          <FlipHorizontalIcon aria-hidden="true" size={18} />
        </button>
        <button
          type="button"
          className={button.Root}
          data-variant="surface"
          onClick={() => imageCropper.reset()}
        >
          <RefreshCwIcon aria-hidden="true" size={18} />
          초기화
        </button>
      </div>

      <ImageCropper.RootProvider value={imageCropper}>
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
      </ImageCropper.RootProvider>
    </div>
  );
};
