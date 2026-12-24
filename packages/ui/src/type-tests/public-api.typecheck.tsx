import {
  Accordion,
  Button,
  ChevronDown,
  Dialog,
  Tabs,
  X,
  type AccordionRootProps,
  type ButtonRootProps,
  type DialogRootProps,
  type TabsRootProps,
} from '@repo/ui';
import { Circle as CircleFromIconsSubpath } from '@repo/ui/icons';
import { createRef } from 'react';

const accordionProps = {
  defaultValue: ['account'],
  size: 'md',
  variant: 'outline',
} satisfies AccordionRootProps;

const dialogProps = {
  defaultOpen: false,
  size: 'sm',
} satisfies DialogRootProps;

const tabsProps = {
  defaultValue: 'profile',
  size: 'lg',
  variant: 'enclosed',
} satisfies TabsRootProps;

const buttonProps = {
  isLoading: false,
  size: 'md',
  type: 'button',
  visual: 'solid',
} satisfies ButtonRootProps;

const accordionRootRef = createRef<HTMLDivElement>();
const buttonRef = createRef<HTMLButtonElement>();
const dialogContentRef = createRef<HTMLDivElement>();
const tabsTriggerRef = createRef<HTMLButtonElement>();

export const publicApiTypeExample = (
  <>
    <CircleFromIconsSubpath aria-label="Icon subpath type example" />
    <Button {...buttonProps} ref={buttonRef}>
      Save
    </Button>
    <Button.Root visual="outline">Cancel</Button.Root>
    <Button.Root visual="primary">Continue</Button.Root>
    <Button.Root visual="success">Complete</Button.Root>
    <Accordion.Root {...accordionProps} ref={accordionRootRef}>
      <Accordion.Item value="account">
        <Accordion.ItemTrigger>
          Account
          <Accordion.ItemIndicator>
            <ChevronDown aria-hidden />
          </Accordion.ItemIndicator>
        </Accordion.ItemTrigger>
        <Accordion.ItemContent>Account details</Accordion.ItemContent>
      </Accordion.Item>
    </Accordion.Root>

    <Dialog.Root {...dialogProps}>
      <Dialog.Trigger>Open</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content ref={dialogContentRef}>
            <Dialog.Title>Title</Dialog.Title>
            <Dialog.Description>Description</Dialog.Description>
            <Dialog.CloseTrigger aria-label="Close">
              <X aria-hidden />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Dialog.Portal>
    </Dialog.Root>

    <Tabs.Root {...tabsProps}>
      <Tabs.List aria-label="Profile settings">
        <Tabs.Trigger ref={tabsTriggerRef} value="profile">
          Profile
        </Tabs.Trigger>
        <Tabs.Indicator />
      </Tabs.List>
      <Tabs.Content value="profile">Profile details</Tabs.Content>
    </Tabs.Root>
  </>
);
