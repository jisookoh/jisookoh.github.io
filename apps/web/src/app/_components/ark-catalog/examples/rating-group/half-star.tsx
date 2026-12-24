'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { RatingGroup } from '@repo/ui/rating-group';
import { StarIcon } from '@repo/ui/icons';
import styles from '../../styles/rating-group';
export const HalfStar = () => (
  <RatingGroup.Root defaultValue={2.5} allowHalf>
    <RatingGroup.Label>만족도</RatingGroup.Label>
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
