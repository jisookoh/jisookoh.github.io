'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { ImageCropper, useImageCropper } from '@repo/ui/image-cropper';
import { CropIcon } from '@repo/ui/icons';
import { css, cx } from '@repo/styled-system/css';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { showInteractionResult } from '../../../design-system-showcase/showcase-feedback';
import button from '../../styles/button';
import styles from '../../styles/image-cropper';
export const CropPreview = () => {
  const imageCropper = useImageCropper();
  const [preview, setPreview] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const mounted = useRef(false);
  const busy = useRef(false);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  const handleCrop = async () => {
    if (busy.current) return;
    busy.current = true;
    setPending(true);
    setError(null);
    try {
      const result = await imageCropper.getCroppedImage({
        output: 'dataUrl',
        maxSize: { width: 1024, height: 1024 },
      });
      if (!mounted.current) return;
      if (typeof result !== 'string') throw new Error('Load an image before cropping.');
      setPreview(result);
      showInteractionResult('Image Cropper', 'Cropped image preview ready');
    } catch (cause) {
      if (mounted.current)
        setError(cause instanceof Error ? cause.message : 'The image could not be cropped.');
    } finally {
      busy.current = false;
      if (mounted.current) setPending(false);
    }
  };
  return (
    <div className={styles.Layout}>
      <div className={button.Group}>
        <button
          type="button"
          className={button.Root}
          data-variant="solid"
          disabled={pending}
          aria-busy={pending}
          onClick={handleCrop}
        >
          <CropIcon aria-hidden="true" size={18} />
          {pending ? 'Cropping…' : 'Crop Image'}
        </button>
      </div>

      <ImageCropper.RootProvider value={imageCropper}>
        <ImageCropper.Viewport>
          <ImageCropper.Image
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800"
            alt="예시"
            crossOrigin="anonymous"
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

      <div className={styles.Preview}>
        <span className={styles.PreviewLabel}>미리보기</span>
        {error && <p role="alert">{error}</p>}
        {preview && (
          <Image
            src={preview}
            alt="자른 이미지"
            width={120}
            height={120}
            unoptimized
            className={cx(styles.PreviewImage, css({ objectFit: '[contain]' }))}
          />
        )}
      </div>
    </div>
  );
};
