import { Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { LocaleProvider } from '@ark-ui/react/locale';
import { ToastViewport } from '../app-toast-provider';
import { getExample } from './example-components';
import type { exampleLoaders } from './example-loaders';
import type { ExampleOptions } from './options';
import { exampleStyles } from './example.styles';

export function mount(
  host: HTMLElement,
  example: keyof typeof exampleLoaders,
  options: ExampleOptions = {},
  locale: 'ko' | 'en' | 'zh' = 'ko',
) {
  const { Demo } = getExample(example, locale);
  const [loading, region, close] = (
    {
      ko: ['불러오는 중…', '알림', '알림 닫기'],
      en: ['Loading…', 'Notifications', 'Close notification'],
      zh: ['加载中…', '通知', '关闭通知'],
    } as const
  )[locale];
  const root = createRoot(host);
  root.render(
    <LocaleProvider locale={locale}>
      <div className={'design-system-ui ' + exampleStyles}>
        <Suspense fallback={<p role="status">{loading}</p>}>
          <Demo {...options} />
        </Suspense>
      </div>
      <ToastViewport region={region} close={close} />
    </LocaleProvider>,
  );
  return () => root.unmount();
}
