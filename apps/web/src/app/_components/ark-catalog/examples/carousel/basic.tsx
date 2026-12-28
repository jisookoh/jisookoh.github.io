'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Carousel } from '@repo/ui/carousel';
import { ArrowDownIcon, ArrowLeftIcon, ArrowRightIcon, ArrowUpIcon } from '@repo/ui/icons';
import Image from 'next/image';
import type { ExampleOptions } from '../../options';

const images = [
  { src: 'https://picsum.photos/seed/1/500/300', alt: '자연 풍경' },
  { src: 'https://picsum.photos/seed/2/500/300', alt: '도시 전경' },
  { src: 'https://picsum.photos/seed/3/500/300', alt: '산 풍경' },
  { src: 'https://picsum.photos/seed/4/500/300', alt: '바다의 노을' },
  { src: 'https://picsum.photos/seed/5/500/300', alt: '숲길' },
];

export function Basic({
  size = 'md',
  variant = 'outline',
  orientation = 'horizontal',
  loop = false,
}: ExampleOptions = {}) {
  return (
    <Carousel.Root
      size={size}
      variant={variant === 'subtle' ? 'subtle' : 'outline'}
      orientation={orientation}
      loop={loop}
      slideCount={images.length}
    >
      <Carousel.Control>
        <Carousel.PrevTrigger aria-label="이전 슬라이드">
          {orientation === 'vertical' ? <ArrowUpIcon /> : <ArrowLeftIcon />}
        </Carousel.PrevTrigger>
        <Carousel.ItemGroup>
          {images.map((image, index) => (
            <Carousel.Item key={index} index={index}>
              <Image
                unoptimized
                src={image.src}
                alt={image.alt}
                width={500}
                height={300}
                loading={index === 0 ? 'eager' : 'lazy'}
                fetchPriority={index === 0 ? 'high' : 'low'}
              />
            </Carousel.Item>
          ))}
        </Carousel.ItemGroup>
        <Carousel.NextTrigger aria-label="다음 슬라이드">
          {orientation === 'vertical' ? <ArrowDownIcon /> : <ArrowRightIcon />}
        </Carousel.NextTrigger>
      </Carousel.Control>
      <Carousel.IndicatorGroup>
        {images.map((_, index) => (
          <Carousel.Indicator key={index} index={index} />
        ))}
      </Carousel.IndicatorGroup>
    </Carousel.Root>
  );
}
