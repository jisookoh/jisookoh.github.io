'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { RatingGroup } from '@repo/ui/rating-group';
import { StarIcon } from '@repo/ui/icons';
import styles from '../../styles/rating-group';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  variant = 'outline',
  count = 5,
  allowHalf = false,
  disabled = false,
  readOnly = false,
  required = false,
  label = '평점',
}: ExampleOptions = {}) {
  return (
    <RatingGroup.Root
      size={size}
      variant={variant === 'subtle' ? 'subtle' : 'outline'}
      count={count}
      allowHalf={allowHalf}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      defaultValue={3}
    >
      <RatingGroup.Label>{label}</RatingGroup.Label>
      <RatingGroup.Control>
        <RatingGroup.Context>
          {({ items }) =>
            items.map((item) => (
              <RatingGroup.Item key={item} index={item}>
                <RatingGroup.ItemContext>
                  {({ half, highlighted }) => (
                    <span
                      className={styles.ItemIndicator}
                      data-half={half ? '' : undefined}
                      data-highlighted={highlighted ? '' : undefined}
                    >
                      <StarIcon data-bg="" />
                      <StarIcon data-fg="" fill="currentColor" />
                    </span>
                  )}
                </RatingGroup.ItemContext>
              </RatingGroup.Item>
            ))
          }
        </RatingGroup.Context>
        <RatingGroup.HiddenInput />
      </RatingGroup.Control>
    </RatingGroup.Root>
  );
}
