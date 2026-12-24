'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Switch, useSwitch } from '@repo/ui/switch';
import button from '../../styles/button';
export const RootProvider = () => {
  const _switch = useSwitch();
  return (
    <div className="stack">
      <button className={button.Root} onClick={() => _switch.toggleChecked()}>
        전환
      </button>

      <Switch.RootProvider value={_switch}>
        <Switch.Control>
          <Switch.Thumb />
        </Switch.Control>
        <Switch.Label>알림 받기</Switch.Label>
        <Switch.HiddenInput />
      </Switch.RootProvider>
    </div>
  );
};
