'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Menu } from '@repo/ui/menu';
import { Portal } from '@ark-ui/react/portal';
import { ChevronDownIcon } from '@repo/ui/icons';
import { showInteractionResult } from '../../../design-system-showcase/showcase-feedback';
export const Nested = () => (
  <Menu.Root onSelect={({ value }) => showInteractionResult('Menu', `Selected ${value}.`)}>
    <Menu.Trigger>
      파일
      <Menu.Indicator>
        <ChevronDownIcon />
      </Menu.Indicator>
    </Menu.Trigger>
    <Portal>
      <Menu.Positioner>
        <Menu.Content>
          <Menu.Item value="new">
            새 파일
          </Menu.Item>
          <Menu.Item value="open">
            열기…
          </Menu.Item>
          <Menu.Separator />
          <Menu.Root onSelect={({ value }) => showInteractionResult('Menu', `Selected ${value}.`)}>
            <Menu.TriggerItem>공유</Menu.TriggerItem>
            <Portal>
              <Menu.Positioner>
                <Menu.Content>
                  <Menu.Item value="email">
                    이메일
                  </Menu.Item>
                  <Menu.Item value="message">
                    메시지
                  </Menu.Item>
                  <Menu.Item value="airdrop">
                    AirDrop
                  </Menu.Item>
                  <Menu.Item value="test1">
                    Test1
                  </Menu.Item>
                  <Menu.Item value="test2">
                    Test2
                  </Menu.Item>
                  <Menu.Item value="test3">
                    Test3
                  </Menu.Item>
                  <Menu.Item value="test4">
                    Test4
                  </Menu.Item>
                </Menu.Content>
              </Menu.Positioner>
            </Portal>
          </Menu.Root>
          <Menu.Root onSelect={({ value }) => showInteractionResult('Menu', `Selected ${value}.`)}>
            <Menu.TriggerItem>내보내기</Menu.TriggerItem>
            <Portal>
              <Menu.Positioner>
                <Menu.Content>
                  <Menu.Item value="pdf">
                    PDF
                  </Menu.Item>
                  <Menu.Item value="png">
                    PNG
                  </Menu.Item>
                  <Menu.Item value="svg">
                    SVG
                  </Menu.Item>
                </Menu.Content>
              </Menu.Positioner>
            </Portal>
          </Menu.Root>
          <Menu.Root onSelect={({ value }) => showInteractionResult('Menu', `Selected ${value}.`)}>
            <Menu.TriggerItem>공유</Menu.TriggerItem>
            <Portal>
              <Menu.Positioner>
                <Menu.Content>
                  <Menu.Item value="email">
                    이메일
                  </Menu.Item>
                  <Menu.Item value="message">
                    메시지
                  </Menu.Item>
                  <Menu.Item value="airdrop">
                    AirDrop
                  </Menu.Item>
                  <Menu.Item value="test1">
                    Test1
                  </Menu.Item>
                  <Menu.Item value="test2">
                    Test2
                  </Menu.Item>
                  <Menu.Item value="test3">
                    Test3
                  </Menu.Item>
                  <Menu.Item value="test4">
                    Test4
                  </Menu.Item>
                </Menu.Content>
              </Menu.Positioner>
            </Portal>
          </Menu.Root>
          <Menu.Root onSelect={({ value }) => showInteractionResult('Menu', `Selected ${value}.`)}>
            <Menu.TriggerItem>공유</Menu.TriggerItem>
            <Portal>
              <Menu.Positioner>
                <Menu.Content>
                  <Menu.Item value="email">
                    이메일
                  </Menu.Item>
                  <Menu.Item value="message">
                    메시지
                  </Menu.Item>
                  <Menu.Item value="airdrop">
                    AirDrop
                  </Menu.Item>
                  <Menu.Item value="test1">
                    Test1
                  </Menu.Item>
                  <Menu.Item value="test2">
                    Test2
                  </Menu.Item>
                  <Menu.Item value="test3">
                    Test3
                  </Menu.Item>
                  <Menu.Item value="test4">
                    Test4
                  </Menu.Item>
                </Menu.Content>
              </Menu.Positioner>
            </Portal>
          </Menu.Root>
          <Menu.Separator />
          <Menu.Item value="print">
            인쇄…
          </Menu.Item>
        </Menu.Content>
      </Menu.Positioner>
    </Portal>
  </Menu.Root>
);
