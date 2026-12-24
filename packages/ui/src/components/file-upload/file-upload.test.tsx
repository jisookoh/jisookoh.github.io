import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act, createRef } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { FileUpload as PublicFileUpload } from '@repo/ui';

import { FileUpload, FileUploadRoot, fileUploadRecipe } from './index';
import type { FileUploadItemProps, FileUploadRootProps } from './index';

const typeFile = new File(['typed'], 'typed.txt', { type: 'text/plain' });
const rootTypeExample: FileUploadRootProps = {
  accept: ['text/plain'],
  defaultAcceptedFiles: [typeFile],
  maxFiles: 2,
};
const itemTypeExample: FileUploadItemProps = { file: typeFile };
void rootTypeExample;
void itemTypeExample;

interface FileUploadFixtureProps extends Pick<
  FileUploadRootProps,
  | 'acceptedFiles'
  | 'defaultAcceptedFiles'
  | 'disabled'
  | 'invalid'
  | 'onFileChange'
  | 'onFileReject'
  | 'readOnly'
> {
  maxFileSize?: number;
  name?: string;
  withPreview?: boolean;
}

function FileUploadFixture({
  acceptedFiles,
  defaultAcceptedFiles,
  disabled,
  invalid,
  maxFileSize,
  name,
  onFileChange,
  onFileReject,
  readOnly,
  withPreview = false,
}: FileUploadFixtureProps) {
  return (
    <FileUpload.Root
      accept={['text/plain']}
      acceptedFiles={acceptedFiles}
      defaultAcceptedFiles={defaultAcceptedFiles}
      disabled={disabled}
      invalid={invalid}
      maxFileSize={maxFileSize}
      maxFiles={2}
      name={name}
      onFileChange={onFileChange}
      onFileReject={onFileReject}
      readOnly={readOnly}
    >
      <FileUpload.Label>Documents</FileUpload.Label>
      <FileUpload.Dropzone>Drop documents here</FileUpload.Dropzone>
      <FileUpload.Trigger>Select files</FileUpload.Trigger>
      <FileUpload.HiddenInput />
      <FileUpload.Context>
        {(context) => (
          <FileUpload.ItemGroup>
            {context.acceptedFiles.map((file) => (
              <FileUpload.Item key={file.name} file={file}>
                {withPreview ? (
                  <FileUpload.ItemPreview type="image/.*">
                    <FileUpload.ItemPreviewImage />
                  </FileUpload.ItemPreview>
                ) : null}
                <FileUpload.ItemName>{file.name}</FileUpload.ItemName>
                <FileUpload.ItemSizeText>{context.getFileSize(file)}</FileUpload.ItemSizeText>
                <FileUpload.ItemDeleteTrigger>Delete</FileUpload.ItemDeleteTrigger>
              </FileUpload.Item>
            ))}
          </FileUpload.ItemGroup>
        )}
      </FileUpload.Context>
      <FileUpload.ClearTrigger>Clear files</FileUpload.ClearTrigger>
    </FileUpload.Root>
  );
}

describe('FileUpload', () => {
  it('is available from the package public API', () => {
    expect(PublicFileUpload.Root).toBe(FileUpload.Root);
  });

  it('accepts a native File and exposes keyboard-operable trigger/dropzone controls', async () => {
    const user = userEvent.setup();
    const onFileChange = vi.fn();
    const { container } = render(<FileUploadFixture onFileChange={onFileChange} />);
    const hiddenInput = container.querySelector('input[type="file"]') as HTMLInputElement;
    const file = new File(['wallet'], 'wallet.txt', { type: 'text/plain' });

    await user.upload(hiddenInput, file);
    expect(onFileChange).toHaveBeenCalledWith(
      expect.objectContaining({ acceptedFiles: [file], rejectedFiles: [] }),
    );
    expect(screen.getByText('wallet.txt')).not.toBeNull();
    expect(screen.getByRole('button', { name: 'dropzone' })).not.toBeNull();
    expect(screen.getByRole('button', { name: 'Select files' })).not.toBeNull();
  });

  it('reports rejected files and leaves the accepted collection unchanged', async () => {
    const user = userEvent.setup();
    const onFileReject = vi.fn();
    const { container } = render(<FileUploadFixture maxFileSize={2} onFileReject={onFileReject} />);
    const hiddenInput = container.querySelector('input[type="file"]') as HTMLInputElement;
    const file = new File(['too-large'], 'large.txt', { type: 'text/plain' });
    await user.upload(hiddenInput, file);

    expect(onFileReject).toHaveBeenCalled();
    expect(screen.queryByText('large.txt')).toBeNull();
  });

  it('supports deletion, clear and caller-owned controlled files', async () => {
    const user = userEvent.setup();
    const first = new File(['one'], 'one.txt', { type: 'text/plain' });
    const second = new File(['two'], 'two.txt', { type: 'text/plain' });
    const onFileChange = vi.fn();
    const { rerender } = render(
      <FileUploadFixture defaultAcceptedFiles={[first, second]} onFileChange={onFileChange} />,
    );
    const firstDeleteTrigger = screen
      .getAllByRole('button', {
        name: /delete file/i,
      })
      .at(0);
    expect(firstDeleteTrigger).toBeDefined();
    if (!firstDeleteTrigger) return;
    await user.click(firstDeleteTrigger);
    expect(screen.queryByText('one.txt')).toBeNull();
    await user.click(screen.getByRole('button', { name: 'Clear files' }));
    expect(screen.queryByText('two.txt')).toBeNull();

    rerender(<FileUploadFixture acceptedFiles={[first]} onFileChange={onFileChange} />);
    await user.click(screen.getByRole('button', { name: /delete file/i }));
    expect(onFileChange).toHaveBeenCalled();
    expect(screen.getByText('one.txt')).not.toBeNull();
  });

  it('preserves form/name and disabled, invalid and read-only states', () => {
    const { container, rerender } = render(
      <form data-testid="file-form">
        <FileUploadFixture disabled invalid name="documents" />
      </form>,
    );
    let input = container.querySelector('input[type="file"]') as HTMLInputElement;
    expect(input.name).toBe('documents');
    expect(input.disabled).toBe(true);
    expect(screen.getByRole('button', { name: 'dropzone' }).hasAttribute('data-invalid')).toBe(
      true,
    );

    rerender(<FileUploadFixture readOnly />);
    input = container.querySelector('input[type="file"]') as HTMLInputElement;
    expect(input.disabled).toBe(true);
    expect(
      container
        .querySelector('[data-scope="file-upload"][data-part="root"]')
        ?.hasAttribute('data-readonly'),
    ).toBe(true);
  });

  it('creates and revokes preview object URLs', async () => {
    const file = new File(['preview'], 'preview.png', { type: 'image/png' });
    const createObjectURL = vi.fn(() => 'blob:preview');
    const revokeObjectURL = vi.fn();
    Object.defineProperty(URL, 'createObjectURL', {
      configurable: true,
      value: createObjectURL,
    });
    Object.defineProperty(URL, 'revokeObjectURL', {
      configurable: true,
      value: revokeObjectURL,
    });
    const { unmount } = render(<FileUploadFixture defaultAcceptedFiles={[file]} withPreview />);
    await waitFor(() => expect(createObjectURL).toHaveBeenCalledWith(file));
    unmount();
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:preview');
  });

  it('forwards refs, applies static recipe variants and hydrates an empty state', async () => {
    const rootRef = createRef<HTMLDivElement>();
    const expectedClass = fileUploadRecipe({ size: 'lg', variant: 'subtle' }).root;
    const { unmount } = render(
      <FileUploadRoot ref={rootRef} size="lg" variant="subtle" className="consumer-class">
        <FileUpload.Dropzone>Drop documents here</FileUpload.Dropzone>
        <FileUpload.HiddenInput />
      </FileUploadRoot>,
    );
    expect(rootRef.current?.className).toContain(expectedClass);
    expect(rootRef.current?.className).toContain('consumer-class');
    unmount();

    const markup = renderToString(<FileUploadFixture />);
    const container = document.createElement('div');
    container.innerHTML = markup;
    document.body.append(container);
    const errors: unknown[][] = [];
    const consoleError = vi.spyOn(console, 'error').mockImplementation((...args: unknown[]) => {
      errors.push(args);
    });
    const root = hydrateRoot(container, <FileUploadFixture />);
    await act(async () => Promise.resolve());
    expect(
      errors.some((args) =>
        args.some(
          (value) => typeof value === 'string' && value.toLowerCase().includes('hydration'),
        ),
      ),
    ).toBe(false);
    await act(async () => root.unmount());
    consoleError.mockRestore();
    container.remove();
  });
});
