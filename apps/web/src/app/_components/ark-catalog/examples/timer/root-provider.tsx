'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Timer, useTimer } from '@repo/ui/timer';
import { PauseIcon, PlayIcon, RotateCcwIcon } from '@repo/ui/icons';
import styles from '../../styles/timer';
export const RootProvider = () => {
  const timer = useTimer({ targetMs: 60 * 60 * 1000 });
  return (
    <div className="stack">
      <output>타이머: {JSON.stringify(timer.time)}</output>
      <Timer.RootProvider value={timer}>
        <Timer.Area>
          <div className={styles.ItemGroup}>
            <Timer.Item type="hours" />
            <span className={styles.ItemLabel}>시간</span>
          </div>
          <Timer.Separator>:</Timer.Separator>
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
          <Timer.ActionTrigger action="resume">
            <PlayIcon aria-hidden="true" size={18} /> 계속
          </Timer.ActionTrigger>
          <Timer.ActionTrigger action="pause">
            <PauseIcon aria-hidden="true" size={18} /> 일시 정지
          </Timer.ActionTrigger>
          <Timer.ActionTrigger action="reset">
            <RotateCcwIcon aria-hidden="true" size={18} /> 초기화
          </Timer.ActionTrigger>
        </Timer.Control>
      </Timer.RootProvider>
    </div>
  );
};
