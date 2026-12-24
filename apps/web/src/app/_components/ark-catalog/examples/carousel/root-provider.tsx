'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Carousel, useCarousel } from '@repo/ui/carousel';
import { ArrowLeftIcon, ArrowRightIcon } from '@repo/ui/icons';
import Image from 'next/image';
const images = [
  { src: 'https://picsum.photos/seed/1/500/300', alt: '자연 풍경' },
  { src: 'https://picsum.photos/seed/2/500/300', alt: '도시 전경' },
  { src: 'https://picsum.photos/seed/3/500/300', alt: '산 풍경' },
  { src: 'https://picsum.photos/seed/4/500/300', alt: '바다의 노을' },
  { src: 'https://picsum.photos/seed/5/500/300', alt: '숲길' },
];
export const RootProvider = () => {
  const carousel = useCarousel({ slideCount: images.length });
  return (
    <div className="vstack">
      <output>페이지: {carousel.page}</output>
      <Carousel.RootProvider value={carousel}>
        <Carousel.Control>
          <Carousel.PrevTrigger>
            <ArrowLeftIcon />
          </Carousel.PrevTrigger>
          <Carousel.ItemGroup>
            {images.map((image, index) => (
              <Carousel.Item key={index} index={index}>
                <Image unoptimized src={image.src} alt={image.alt} width={500} height={300} />
              </Carousel.Item>
            ))}
          </Carousel.ItemGroup>
          <Carousel.NextTrigger>
            <ArrowRightIcon />
          </Carousel.NextTrigger>
        </Carousel.Control>
        <Carousel.IndicatorGroup>
          {images.map((_, index) => (
            <Carousel.Indicator key={index} index={index} />
          ))}
        </Carousel.IndicatorGroup>
      </Carousel.RootProvider>
    </div>
  );
};
