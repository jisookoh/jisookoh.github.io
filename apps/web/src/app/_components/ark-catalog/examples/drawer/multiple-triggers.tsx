'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Drawer } from '@repo/ui/drawer';
import { XIcon } from '@repo/ui/icons';
import { useId, useState } from 'react';
import { showInteractionResult } from '../../../design-system-showcase/showcase-feedback';
import button from '../../styles/button';
import field from '../../styles/field';
interface User {
  id: string;
  name: string;
  email: string;
}
const users: User[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com' },
  { id: '3', name: 'Carol Davis', email: 'carol@example.com' },
];
export const MultipleTriggers = () => {
  const formId = useId();
  const [userList, setUserList] = useState(users);
  const [activeUser, setActiveUser] = useState<User | null>(null);
  const saveUser = () => {
    if (!activeUser) return;
    setUserList((previous) =>
      previous.map((user) => (user.id === activeUser.id ? activeUser : user)),
    );
    showInteractionResult('drawer', `Saved ${activeUser.name} (${activeUser.email}).`);
  };
  return (
    <Drawer.Root
      swipeDirection="end"
      onTriggerValueChange={(e) => {
        setActiveUser(userList.find((u) => u.id === e.value) ?? null);
      }}
    >
      <div className={button.Group}>
        {userList.map((user) => (
          <Drawer.Trigger
            key={user.id}
            onClick={() => setActiveUser({ ...user })}
            value={user.id}
          >
            편집 {user.name}
          </Drawer.Trigger>
        ))}
      </div>
      <Drawer.Backdrop />
      <Drawer.Positioner>
        <Drawer.Content>
          <Drawer.Grabber>
            <Drawer.GrabberIndicator />
          </Drawer.Grabber>
          <Drawer.Title>사용자 수정</Drawer.Title>
          {activeUser && (
            <div className="stack">
              <div className={field.Root}>
                <label htmlFor={`${formId}-name`} className={field.Label}>
                  이름
                </label>
                <input
                  id={`${formId}-name`}
                  autoComplete="name"
                  className={field.Input}
                  value={activeUser.name}
                  onChange={(event) => setActiveUser({ ...activeUser, name: event.target.value })}
                />
              </div>
              <div className={field.Root}>
                <label htmlFor={`${formId}-email`} className={field.Label}>
                  이메일
                </label>
                <input
                  id={`${formId}-email`}
                  type="email"
                  autoComplete="email"
                  className={field.Input}
                  value={activeUser.email}
                  onChange={(event) => setActiveUser({ ...activeUser, email: event.target.value })}
                />
              </div>
              <div className={button.Group}>
                <Drawer.CloseTrigger>취소</Drawer.CloseTrigger>
                <Drawer.CloseTrigger
                  data-variant="solid"
                  onClick={saveUser}
                >
                  변경 사항 저장
                </Drawer.CloseTrigger>
              </div>
            </div>
          )}
          <Drawer.CloseTrigger aria-label="닫기">
            <XIcon />
          </Drawer.CloseTrigger>
        </Drawer.Content>
      </Drawer.Positioner>
    </Drawer.Root>
  );
};
