'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Timer } from '@repo/ui/timer';
import { PauseIcon, PlayIcon, RotateCcwIcon } from '@repo/ui/icons';
import { useState } from 'react';
import styles from '../../styles/timer';
export const Pomodoro = () => {
  const [isWorking, setIsWorking] = useState(true);
  const [cycles, setCycles] = useState(0);
  const handleComplete = () => {
    setIsWorking(!isWorking);
    if (!isWorking) setCycles((c) => c + 1);
  };
  return (
    <Timer.Root
      className="stack"
      startMs={isWorking ? 25 * 60 * 1000 : 5 * 60 * 1000}
      countdown
      onComplete={handleComplete}
    >
      <h2>{isWorking ? 'Work Session' : 'Break Session'}</h2>

      <Timer.Area>
        <div className={styles.ItemGroup}>
          <Timer.Item type="minutes" />
          <span className={styles.ItemLabel}>분</span>
        </div>
        <Timer.Separator>:</Timer.Separator>
        <div className={styles.ItemGroup}>
          <Timer.Item type="seconds" />
          <span className={styles.ItemLabel}>초</span>
        </div>
      </Timer.Area>

      <Timer.Control className="hstack">
        <Timer.ActionTrigger action="start">
          <PlayIcon aria-hidden="true" size={18} /> 시작
        </Timer.ActionTrigger>
        <Timer.ActionTrigger action="pause">
          <PauseIcon aria-hidden="true" size={18} /> 일시 정지
        </Timer.ActionTrigger>
        <Timer.ActionTrigger action="reset">
          <RotateCcwIcon aria-hidden="true" size={18} /> 초기화
        </Timer.ActionTrigger>
      </Timer.Control>

      <output>완료한 주기: {cycles}</output>
    </Timer.Root>
  );
};
