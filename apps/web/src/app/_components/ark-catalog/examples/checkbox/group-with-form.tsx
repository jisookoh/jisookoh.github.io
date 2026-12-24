'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Checkbox } from '@repo/ui/checkbox';
import { CheckIcon } from '@repo/ui/icons';
import { showInteractionResult } from '../../../design-system-showcase/showcase-feedback';
import button from '../../styles/button';
export const GroupWithForm = () => (
  <form
    className="vstack"
    onSubmit={(e) => {
      e.preventDefault();
      showInteractionResult(
        '체크박스 그룹',
        `선택한 값: ${new FormData(e.currentTarget).getAll('framework').join(', ') || '없음'}`,
      );
    }}
  >
    <Checkbox.Group defaultValue={['react']} name="framework">
      {items.map((item) => (
        <Checkbox.Root value={item.value} key={item.value}>
          <Checkbox.Control>
            <Checkbox.Indicator>
              <CheckIcon />
            </Checkbox.Indicator>
          </Checkbox.Control>
          <Checkbox.Label>{item.label}</Checkbox.Label>
          <Checkbox.HiddenInput />
        </Checkbox.Root>
      ))}
    </Checkbox.Group>
    <button className={button.Root} type="submit">
      제출
    </button>
  </form>
);
const items = [
  { label: 'React', value: 'react' },
  { label: 'Solid', value: 'solid' },
  { label: 'Vue', value: 'vue' },
];
