import { Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { LocaleProvider } from '@ark-ui/react/locale';
import { ToastViewport } from '../app-toast-provider';
import { getExampleComponent } from './example-components';
import type { exampleLoaders } from './example-loaders';
import type { ExampleOptions } from './options';
import { exampleStyles } from './example.styles';

export function mount(
  host: HTMLElement,
  example: keyof typeof exampleLoaders,
  options: ExampleOptions = {},
) {
  const Demo = getExampleComponent(example);
  const root = createRoot(host);
  root.render(
    <LocaleProvider locale="ko-KR">
      <div className={'design-system-ui ' + exampleStyles}>
        <Suspense fallback={<p role="status">불러오는 중…</p>}>
          <Demo {...options} />
        </Suspense>
      </div>
      <ToastViewport region="알림" close="알림 닫기" />
    </LocaleProvider>,
  );
  return () => root.unmount();
}
