'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Dialog } from '@repo/ui/dialog';
import { Portal } from '@ark-ui/react/portal';
import { XIcon } from '@repo/ui/icons';
import { useId, useState } from 'react';
import { showInteractionResult } from '../../../design-system-showcase/showcase-feedback';
import button from '../../styles/button';
import styles from '../../styles/dialog';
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
    showInteractionResult('dialog', `Saved ${activeUser.name} (${activeUser.email}).`);
  };
  return (
    <Dialog.Root
      onTriggerValueChange={(e) => {
        setActiveUser(userList.find((u) => u.id === e.value) ?? null);
      }}
    >
      <div className={button.Group}>
        {userList.map((user) => (
          <Dialog.Trigger
            key={user.id}
            onClick={() => setActiveUser({ ...user })}
            value={user.id}
          >
            편집 {user.name}
          </Dialog.Trigger>
        ))}
      </div>
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Title>사용자 수정</Dialog.Title>
            <Dialog.Description>
              사용자 정보를 수정하세요.
            </Dialog.Description>
            {activeUser && (
              <>
                <div className={styles.Body}>
                  <div className={field.Root}>
                    <label htmlFor={`${formId}-name`} className={field.Label}>
                      이름
                    </label>
                    <input
                      id={`${formId}-name`}
                      autoComplete="name"
                      className={field.Input}
                      value={activeUser.name}
                      onChange={(event) =>
                        setActiveUser({ ...activeUser, name: event.target.value })
                      }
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
                      onChange={(event) =>
                        setActiveUser({ ...activeUser, email: event.target.value })
                      }
                    />
                  </div>
                </div>
                <div className={styles.Actions}>
                  <Dialog.CloseTrigger>취소</Dialog.CloseTrigger>
                  <Dialog.CloseTrigger
                    data-variant="solid"
                    onClick={saveUser}
                  >
                    변경 사항 저장
                  </Dialog.CloseTrigger>
                </div>
              </>
            )}
            <Dialog.CloseTrigger aria-label="닫기">
              <XIcon />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
};
