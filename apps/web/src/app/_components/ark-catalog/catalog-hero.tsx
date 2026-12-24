'use client';

import { lazy, Suspense, useState, type ReactNode, type RefObject } from 'react';
import { Button } from '@repo/ui/button';
import { Field } from '@repo/ui/field';
import { Search, X } from '@repo/ui/icons';
import { catalogStyles as s } from './catalog.styles';

const suggestions = ['말풍선', '전자 서명', '잠깐 뜨는 알림'] as const;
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
  const [showSuggestions, setShowSuggestions] = useState(false);
  return (
    <section className={s.hero}>
      <div className={s.finder}>
        <h1 className={s.heading}>
          찾고, 만지고,
          <br />
          바로 쓰는 <span>UI 도감</span>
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
              aria-label="컴포넌트 검색"
              placeholder="이름이나 생김새로 검색해 보세요"
              value={query}
              onChange={(event) => onSearch(event.currentTarget.value)}
            />
            {query ? (
              <button
                type="button"
                aria-label="검색어 지우기"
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
            <span>이렇게 찾아봐요</span>
            {suggestions.map((word) => (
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
                  불러오는 중…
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
              더보기 +
            </button>
          )}
        </div>
      </div>
      <div className={s.art}>{art}</div>
    </section>
  );
}
