'use client';
import { useTranslations } from 'next-intl';

import { useEffect, useState } from 'react';
import { css } from '@repo/styled-system/css';
import { ChevronDown } from '@repo/ui/icons';

const hintButton = css({
  position: 'fixed',
  bottom: { base: '5', md: '6' },
  left: '[50%]',
  transform: '[translateX(-50%)]',
  zIndex: '[40]',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '1.5',
  px: '4',
  py: '2.5',
  borderRadius: 'full',
  bg: '[var(--catalog-accent)]',
  color: '[var(--catalog-accent-fg)]',
  fontSize: 'xs',
  fontWeight: 'bold',
  letterSpacing: '[-.01em]',
  boxShadow: '[0 10px 28px rgba(0, 0, 0, 0.18)]',
  border: '[none]',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
  transition: '[opacity .3s ease, transform .3s ease]',
  _hover: {
    opacity: '0.92',
  },
  _focusVisible: {
    boxShadow: 'focus',
    outline: 'none',
  },
  '& svg': {
    color: '[var(--catalog-accent-fg)]',
    animation: '[scrollHintBounce 1.4s ease-in-out infinite]',
    _motionReduce: { animation: '[none]' },
  },
  '&[data-visible="false"]': {
    opacity: '0',
    pointerEvents: 'none',
    transform: '[translate(-50%, 10px)]',
  },
});

const MIN_OVERFLOW = 40;
const SCROLL_THRESHOLD = 200;

export function ScrollHint() {
  const t = useTranslations('page');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function updateVisibility() {
      const hasMoreBelow =
        document.documentElement.scrollHeight > window.innerHeight + MIN_OVERFLOW;
      setVisible(hasMoreBelow && window.scrollY <= SCROLL_THRESHOLD);
    }

    updateVisibility();
    const observer = new ResizeObserver(updateVisibility);
    observer.observe(document.body);
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, []);

  function handleClick() {
    const target = document.getElementById('component-guide');
    if (target instanceof HTMLElement) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollBy({ top: Math.round(window.innerHeight * 0.75), behavior: 'smooth' });
    }
    setVisible(false);
  }

  return (
    <button
      type="button"
      className={hintButton}
      data-visible={visible ? 'true' : 'false'}
      onClick={handleClick}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      aria-label={t('scroll')}
    >
      {t('see')}
      <ChevronDown size={15} aria-hidden />
    </button>
  );
}
