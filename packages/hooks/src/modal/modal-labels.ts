export interface ModalLabels {
  readonly cancel: string;
  readonly confirm: string;
}

let labels: ModalLabels = { cancel: '취소', confirm: '확인' };

/** Configure the app's translated defaults without changing caller-provided labels. */
export function configureModalLabels(nextLabels: ModalLabels): () => void {
  const previous = labels;
  labels = nextLabels;
  return () => {
    if (labels === nextLabels) labels = previous;
  };
}

export function getModalLabels(): ModalLabels {
  return labels;
}
