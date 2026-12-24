'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Menu } from '@repo/ui/menu';
import { ChevronDownIcon } from '@repo/ui/icons';
import { showInteractionResult } from '../../../design-system-showcase/showcase-feedback';
export const Links = () => (
  <Menu.Root onSelect={({ value }) => showInteractionResult('Menu', `Selected ${value}.`)}>
    <Menu.Trigger>
      도움말
      <Menu.Indicator>
        <ChevronDownIcon />
      </Menu.Indicator>
    </Menu.Trigger>
    <Menu.Positioner>
      <Menu.Content>
        <Menu.Item value="docs" asChild>
          <a href="https://ark-ui.com">문서</a>
        </Menu.Item>
        <Menu.Item value="github" asChild>
          <a href="https://github.com/chakra-ui/ark">GitHub</a>
        </Menu.Item>
        <Menu.Separator />
        <Menu.Item value="changelog" asChild>
          <a href="https://github.com/chakra-ui/ark/releases">변경 기록</a>
        </Menu.Item>
      </Menu.Content>
    </Menu.Positioner>
  </Menu.Root>
);
