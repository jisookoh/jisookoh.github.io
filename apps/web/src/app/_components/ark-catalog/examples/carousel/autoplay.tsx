'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Carousel } from '@repo/ui/carousel';
import { ChevronLeftIcon, ChevronRightIcon, PauseIcon, PlayIcon } from '@repo/ui/icons';
import Image from 'next/image';
const images = [
  { src: 'https://picsum.photos/seed/1/500/300', alt: '자연 풍경' },
  { src: 'https://picsum.photos/seed/2/500/300', alt: '도시 전경' },
  { src: 'https://picsum.photos/seed/3/500/300', alt: '산 풍경' },
  { src: 'https://picsum.photos/seed/4/500/300', alt: '바다의 노을' },
  { src: 'https://picsum.photos/seed/5/500/300', alt: '숲길' },
];
export const Autoplay = () => {
  return (
    <Carousel.Root slideCount={images.length} autoplay={false} loop>
      <Carousel.ItemGroup>
        {images.map((image, index) => (
          <Carousel.Item key={index} index={index}>
            <Image unoptimized src={image.src} alt={image.alt} width={500} height={300} />
          </Carousel.Item>
        ))}
      </Carousel.ItemGroup>
      <Carousel.Control data-justify="center">
        <Carousel.PrevTrigger>
          <ChevronLeftIcon />
        </Carousel.PrevTrigger>
        <Carousel.AutoplayTrigger>
          <Carousel.AutoplayIndicator fallback={<PlayIcon />}>
            <PauseIcon />
          </Carousel.AutoplayIndicator>
        </Carousel.AutoplayTrigger>
        <Carousel.NextTrigger>
          <ChevronRightIcon />
        </Carousel.NextTrigger>
      </Carousel.Control>
    </Carousel.Root>
  );
};
