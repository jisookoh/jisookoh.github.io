'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { RatingGroup, useRatingGroup } from '@repo/ui/rating-group';
import { StarIcon } from '@repo/ui/icons';
import styles from '../../styles/rating-group';
export const RootProvider = () => {
  const ratingGroup = useRatingGroup({ count: 5, defaultValue: 3 });
  return (
    <div className="stack">
      <output>값: {ratingGroup.value}</output>
      <RatingGroup.RootProvider value={ratingGroup}>
        <RatingGroup.Label>만족도</RatingGroup.Label>
        <RatingGroup.Control>
          <RatingGroup.Context>
            {({ items }) =>
              items.map((item) => (
                <RatingGroup.Item key={item} index={item}>
                  <RatingGroup.ItemContext>
                    {({ highlighted }) => (
                      <span
                        className={styles.ItemIndicator}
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
      </RatingGroup.RootProvider>
    </div>
  );
};
