'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { RatingGroup } from '@repo/ui/rating-group';
import { StarIcon } from '@repo/ui/icons';
import { showInteractionResult } from '../../../design-system-showcase/showcase-feedback';
import styles from '../../styles/rating-group';
import button from '../../styles/button';
export const FormUsage = () => (
  <form
    className="stack"
    onSubmit={(e) => {
      e.preventDefault();
      const formData = new FormData(e.currentTarget);
      showInteractionResult('Rating form', `제출한 별점: ${formData.get('review') ?? '없음'}`);
    }}
  >
    <RatingGroup.Root name="review" defaultValue={3}>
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
    </RatingGroup.Root>
    <button type="submit" className={button.Root}>
      제출
    </button>
  </form>
);
