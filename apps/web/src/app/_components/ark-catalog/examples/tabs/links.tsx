'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Tabs } from '@repo/ui/tabs';
export const Links = () => (
  <Tabs.Root defaultValue="account">
    <Tabs.List>
      <Tabs.Trigger value="account" asChild>
        <a href="#account">계정</a>
      </Tabs.Trigger>
      <Tabs.Trigger value="password" asChild>
        <a href="#password">비밀번호</a>
      </Tabs.Trigger>
      <Tabs.Trigger value="billing" asChild>
        <a href="#billing">결제</a>
      </Tabs.Trigger>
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
