'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Carousel } from '@repo/ui/carousel';
import { ArrowLeftIcon, ArrowRightIcon } from '@repo/ui/icons';
import styles from '../../styles/carousel';
export const SlidesPerPage = () => {
  const slides = Array.from({ length: 6 });
  return (
    <Carousel.Root
      slideCount={slides.length}
      slidesPerPage={2}
      spacing="20px"
    >
      <Carousel.Control>
        <Carousel.PrevTrigger>
          <ArrowLeftIcon />
        </Carousel.PrevTrigger>
        <Carousel.NextTrigger>
          <ArrowRightIcon />
        </Carousel.NextTrigger>
      </Carousel.Control>
      <Carousel.ItemGroup>
        {slides.map((_, index) => (
          <Carousel.Item key={index} index={index}>
            <div className={styles.Slide}>슬라이드 {index + 1}</div>
          </Carousel.Item>
        ))}
      </Carousel.ItemGroup>
      <Carousel.Context>
        {(api) => (
          <Carousel.IndicatorGroup>
            {api.pageSnapPoints.map((_, index) => (
              <Carousel.Indicator key={index} index={index} />
            ))}
          </Carousel.IndicatorGroup>
        )}
      </Carousel.Context>
    </Carousel.Root>
  );
};
