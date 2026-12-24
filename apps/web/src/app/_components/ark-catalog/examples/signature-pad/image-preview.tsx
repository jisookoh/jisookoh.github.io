'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { SignaturePad } from '@repo/ui/signature-pad';
import { RotateCcwIcon } from '@repo/ui/icons';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { appToast } from '../../../app-toast-provider';
import styles from '../../styles/signature-pad';
export const ImagePreview = () => {
  const [imageUrl, setImageUrl] = useState('');
  const revision = useRef(0);
  useEffect(
    () => () => {
      revision.current += 1;
    },
    [],
  );
  return (
    <div className="stack">
      <SignaturePad.Root
        onDrawEnd={(details) => {
          const currentRevision = ++revision.current;
          void details
            .getDataUrl('image/png')
            .then((url) => {
              if (revision.current === currentRevision) setImageUrl(url);
            })
            .catch(() => {
              if (revision.current === currentRevision)
                appToast.error({
                  title: '서명 패드',
                  description: '서명 미리보기를 생성하지 못했습니다. 다시 그려 주세요.',
                  closable: true,
                });
            });
        }}
      >
        <SignaturePad.Label>아래에 서명하세요</SignaturePad.Label>
        <SignaturePad.Control>
          <SignaturePad.Segment />
          <SignaturePad.ClearTrigger
            aria-label="서명과 미리보기 지우기"
            onClick={() => {
              revision.current += 1;
              setImageUrl('');
            }}
          >
            <RotateCcwIcon />
          </SignaturePad.ClearTrigger>
          <SignaturePad.Guide />
        </SignaturePad.Control>
      </SignaturePad.Root>

      <div className="stack">
        <span>이미지 미리보기</span>
        {imageUrl && (
          <Image
            src={imageUrl}
            alt="서명"
            width={640}
            height={320}
            unoptimized
            className={styles.Image}
          />
        )}
      </div>
    </div>
  );
};
