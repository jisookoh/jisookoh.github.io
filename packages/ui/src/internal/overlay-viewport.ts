const viewports = new WeakMap<Document, { count: number; dispose: () => void }>();
const properties = [
  '--overlay-viewport-top',
  '--overlay-viewport-left',
  '--overlay-viewport-height',
  '--overlay-viewport-width',
] as const;

export function retainOverlayViewport(doc: Document) {
  const win = doc.defaultView;
  if (!win) return;

  let state = viewports.get(doc);
  if (!state) {
    const viewport = win.visualViewport;
    const style = doc.documentElement.style;
    const previous = properties.map((name) => ({
      name,
      value: style.getPropertyValue(name),
      priority: style.getPropertyPriority(name),
    }));
    const update = () => {
      const values = [
        viewport?.offsetTop ?? 0,
        viewport?.offsetLeft ?? 0,
        viewport?.height ?? win.innerHeight,
        viewport?.width ?? win.innerWidth,
      ];
      properties.forEach((name, index) => style.setProperty(name, `${values[index]}px`));
    };

    update();
    viewport?.addEventListener('resize', update);
    viewport?.addEventListener('scroll', update);
    win.addEventListener('resize', update);
    state = {
      count: 0,
      dispose() {
        viewport?.removeEventListener('resize', update);
        viewport?.removeEventListener('scroll', update);
        win.removeEventListener('resize', update);
        previous.forEach(({ name, value, priority }) => {
          if (value) style.setProperty(name, value, priority);
          else style.removeProperty(name);
        });
      },
    };
    viewports.set(doc, state);
  }

  const current = state;
  current.count++;
  let released = false;
  return () => {
    if (released) return;
    released = true;
    if (--current.count === 0) {
      current.dispose();
      viewports.delete(doc);
    }
  };
}
