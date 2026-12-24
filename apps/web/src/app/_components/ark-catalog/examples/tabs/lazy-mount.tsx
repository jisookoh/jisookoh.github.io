'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Tabs } from '@repo/ui/tabs';
export const LazyMount = () => (
  <Tabs.Root lazyMount unmountOnExit defaultValue="account">
    <Tabs.List>
      <Tabs.Trigger value="account">
        계정
      </Tabs.Trigger>
      <Tabs.Trigger value="password">
        비밀번호
      </Tabs.Trigger>
      <Tabs.Trigger value="billing">
        결제
      </Tabs.Trigger>
      <Tabs.Indicator />
    </Tabs.List>
    <Tabs.Content value="account">
      계정 정보를 수정하세요.
    </Tabs.Content>
    <Tabs.Content value="password">
      비밀번호를 변경하세요.
    </Tabs.Content>
    <Tabs.Content value="billing">
      결제 수단과 청구 정보를 관리하세요.
    </Tabs.Content>
  </Tabs.Root>
);
