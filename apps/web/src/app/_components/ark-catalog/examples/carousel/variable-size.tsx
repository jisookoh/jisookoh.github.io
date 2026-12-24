'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css, cx } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { Carousel } from '@repo/ui/carousel';
import { ArrowLeftIcon, ArrowRightIcon } from '@repo/ui/icons';
import styles from '../../styles/carousel';
const items = [
  { id: '1', width: '120px', label: '작게' },
  { id: '2', width: '200px', label: '보통 크기' },
  { id: '3', width: '80px', label: '아주 작게' },
  { id: '4', width: '250px', label: '큰 콘텐츠' },
  { id: '5', width: '150px', label: '기본' },
];
export const VariableSize = () => {
  return (
    <Carousel.Root slideCount={items.length} autoSize spacing="8px">
      <Carousel.Control>
        <Carousel.PrevTrigger>
          <ArrowLeftIcon />
        </Carousel.PrevTrigger>
        <Carousel.NextTrigger>
          <ArrowRightIcon />
        </Carousel.NextTrigger>
      </Carousel.Control>
      <Carousel.ItemGroup>
        {items.map((item, index) => (
          <Carousel.Item key={item.id} index={index} snapAlign="center">
            <div
              className={cx(
                styles.Slide,
                css({
                  height: '[6rem]',
                } as SystemStyleObject),
              )}
              style={{
                width: item.width,
              }}
            >
              {item.label}
            </div>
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
