'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Carousel } from '@repo/ui/carousel';
import { ArrowLeftIcon, ArrowRightIcon, PlusIcon } from '@repo/ui/icons';
import { useState } from 'react';
import button from '../../styles/button';
import styles from '../../styles/carousel';
export const DynamicSlides = () => {
  const [slides, setSlides] = useState([0, 1, 2, 3, 4]);
  const [page, setPage] = useState(0);
  const addSlide = () => {
    setSlides((prevSlides) => {
      if (prevSlides.length >= 12) return prevSlides;
      const max = Math.max(...prevSlides);
      return [...prevSlides, max + 1];
    });
  };
  return (
    <div className="stack">
      <Carousel.Root
        slideCount={slides.length}
        page={page}
        onPageChange={(details) => setPage(details.page)}
      >
        <Carousel.ItemGroup>
          {slides.map((slide, index) => (
            <Carousel.Item key={index} index={index}>
              <div className={styles.Slide}>슬라이드 {slide + 1}</div>
            </Carousel.Item>
          ))}
        </Carousel.ItemGroup>
        <Carousel.Control>
          <Carousel.PrevTrigger>
            <ArrowLeftIcon />
          </Carousel.PrevTrigger>
          <Carousel.IndicatorGroup>
            {slides.map((_, index) => (
              <Carousel.Indicator key={index} index={index} />
            ))}
          </Carousel.IndicatorGroup>
          <Carousel.NextTrigger>
            <ArrowRightIcon />
          </Carousel.NextTrigger>
        </Carousel.Control>
      </Carousel.Root>
      <button
        type="button"
        className={button.Root}
        disabled={slides.length >= 12}
        onClick={addSlide}
      >
        <PlusIcon />
        슬라이드 추가
      </button>
    </div>
  );
};
