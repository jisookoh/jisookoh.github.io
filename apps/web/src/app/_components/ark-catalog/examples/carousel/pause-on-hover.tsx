'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Carousel } from '@repo/ui/carousel';
import { useRef } from 'react';
import { PauseIcon, PlayIcon } from '@repo/ui/icons';
import Image from 'next/image';
import styles from '../../styles/carousel';
const images = [
  { src: 'https://picsum.photos/seed/1/500/300', alt: '자연 풍경' },
  { src: 'https://picsum.photos/seed/2/500/300', alt: '도시 전경' },
  { src: 'https://picsum.photos/seed/3/500/300', alt: '산 풍경' },
  { src: 'https://picsum.photos/seed/4/500/300', alt: '바다의 노을' },
  { src: 'https://picsum.photos/seed/5/500/300', alt: '숲길' },
];
export const PauseOnHover = () => {
  const resumeOnLeave = useRef(false);
  return (
    <Carousel.Root slideCount={images.length} autoplay={false} loop>
      <Carousel.Control>
        <Carousel.Context>
          {({ isPlaying }) => (
            <span className={styles.StatusText}>자동 재생: {isPlaying ? 'playing' : 'paused'}</span>
          )}
        </Carousel.Context>
        <Carousel.AutoplayTrigger>
          <Carousel.AutoplayIndicator fallback={<PlayIcon />}>
            <PauseIcon />
          </Carousel.AutoplayIndicator>
        </Carousel.AutoplayTrigger>
      </Carousel.Control>
      <Carousel.Context>
        {(api) => (
          <Carousel.ItemGroup
            onPointerEnter={() => {
              resumeOnLeave.current = api.isPlaying;
              api.pause();
            }}
            onPointerLeave={() => {
              if (resumeOnLeave.current) api.play();
              resumeOnLeave.current = false;
            }}
          >
            {images.map((image, index) => (
              <Carousel.Item key={index} index={index}>
                <Image unoptimized src={image.src} alt={image.alt} width={500} height={300} />
              </Carousel.Item>
            ))}
          </Carousel.ItemGroup>
        )}
      </Carousel.Context>
      <Carousel.IndicatorGroup>
        {images.map((_, index) => (
          <Carousel.Indicator key={index} index={index} />
        ))}
      </Carousel.IndicatorGroup>
    </Carousel.Root>
  );
};
