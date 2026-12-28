'use client';
import { useTranslations } from 'next-intl';

import { lazy, Suspense, useState, type ReactNode, type RefObject } from 'react';
import { Button } from '@repo/ui/button';
import { Field } from '@repo/ui/field';
import { Search, X } from '@repo/ui/icons';
import { catalogStyles as s } from './catalog.styles';

const MoreSuggestions = lazy(() => import('./more-suggestions'));

export function CatalogHero({
  query,
  inputRef,
  art,
  onSearch,
  onSubmit,
}: {
  query: string;
  inputRef: RefObject<HTMLInputElement | null>;
  art: ReactNode;
  onSearch: (value: string) => void;
  onSubmit: () => void;
}) {
  const t = useTranslations('page');
  const [showSuggestions, setShowSuggestions] = useState(false);
  return (
    <section className={s.hero}>
      <div className={s.finder}>
        <h1 className={s.heading}>
          {t('find')}
          <br />
          {t('use')} <span>{t('guide')}</span>
        </h1>
        <form
          role="search"
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit();
          }}
        >
          <Field.Root className={s.search}>
            <Search aria-hidden size={18} />
            <Field.Input
              ref={inputRef}
              type="search"
              aria-label={t('search')}
              placeholder={t('placeholder')}
              value={query}
              onChange={(event) => onSearch(event.currentTarget.value)}
            />
            {query ? (
              <button
                type="button"
                aria-label={t('clear')}
                onClick={() => {
                  onSearch('');
                  inputRef.current?.focus();
                }}
              >
                <X size={16} />
              </button>
            ) : (
              <kbd>/</kbd>
            )}
          </Field.Root>
        </form>
        <div className={s.hints}>
          <div className={s.hintsGroup}>
            <span>{t('try')}</span>
            {t('suggestions')
              .split(',')
              .map((word) => (
                <Button
                  type="button"
                  size="sm"
                  visual="ghost"
                  key={word}
                  onClick={() => onSearch(word)}
                >
                  {word}
                </Button>
              ))}
          </div>
          {showSuggestions ? (
            <Suspense
              fallback={
                <button type="button" className={s.moreHintBtn} aria-busy="true">
                  {t('loading')}
                </button>
              }
            >
              <MoreSuggestions
                onSelect={(word) => {
                  onSearch(word);
                  inputRef.current?.focus();
                }}
              />
            </Suspense>
          ) : (
            <button
              type="button"
              className={s.moreHintBtn}
              aria-haspopup="dialog"
              onClick={() => setShowSuggestions(true)}
            >
              {t('more')}
            </button>
          )}
        </div>
      </div>
      <div className={s.art}>{art}</div>
    </section>
  );
}
