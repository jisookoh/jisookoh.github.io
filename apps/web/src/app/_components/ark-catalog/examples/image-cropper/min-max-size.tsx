'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { ImageCropper } from '@repo/ui/image-cropper';
import styles from '../../styles/image-cropper';
export const MinMaxSize = () => {
  return (
    <div className={styles.Layout}>
      <p className={styles.Description}>자르기 영역은 80~200px입니다.</p>

      <ImageCropper.Root
        minWidth={80}
        minHeight={80}
        maxWidth={200}
        maxHeight={200}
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
