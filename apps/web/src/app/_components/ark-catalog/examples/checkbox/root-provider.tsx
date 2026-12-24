'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Checkbox, useCheckbox } from '@repo/ui/checkbox';
import { CheckIcon } from '@repo/ui/icons';
import button from '../../styles/button';
export const RootProvider = () => {
  const checkbox = useCheckbox();
  return (
    <div className="vstack">
      <Checkbox.RootProvider value={checkbox}>
        <Checkbox.Control>
          <Checkbox.Indicator>
            <CheckIcon />
          </Checkbox.Indicator>
        </Checkbox.Control>
        <Checkbox.Label>체크박스</Checkbox.Label>
        <Checkbox.HiddenInput />
      </Checkbox.RootProvider>

      {checkbox.checked ? (
        <button type="button" onClick={() => checkbox.setChecked(false)} className={button.Root}>
          선택 해제
        </button>
      ) : (
        <button type="button" onClick={() => checkbox.setChecked(true)} className={button.Root}>
          선택
        </button>
      )}
    </div>
  );
};
