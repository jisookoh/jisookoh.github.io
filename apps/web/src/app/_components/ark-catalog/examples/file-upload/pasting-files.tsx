'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { FileUpload, useFileUpload } from '@repo/ui/file-upload';
import { ClipboardIcon, XIcon } from '@repo/ui/icons';
import field from '../../styles/field';
export const PastingFiles = () => {
  const fileUpload = useFileUpload({ maxFiles: 3, accept: 'image/*' });
  return (
    <FileUpload.RootProvider value={fileUpload}>
      <FileUpload.Label>
        <ClipboardIcon
          className={css({
            width: '[1rem]',
            height: '[1rem]',
            display: '[inline]',
            marginRight: '[0.25rem]',
            verticalAlign: '[middle]',
          } as SystemStyleObject)}
        />
        붙여넣기로 업로드
      </FileUpload.Label>
      <textarea
        className={field.Textarea}
        placeholder="여기에 이미지 붙여넣기 (Ctrl/Cmd + V)"
        onPaste={(e) => {
          fileUpload.setClipboardFiles(e.clipboardData);
        }}
      />
      <FileUpload.ItemGroup>
        {fileUpload.acceptedFiles.map((file) => (
          <FileUpload.Item key={file.name} file={file}>
            <FileUpload.ItemPreview type="image/*">
              <FileUpload.ItemPreviewImage />
            </FileUpload.ItemPreview>
            <FileUpload.ItemName />
            <FileUpload.ItemSizeText />
            <FileUpload.ItemDeleteTrigger>
              <XIcon />
            </FileUpload.ItemDeleteTrigger>
          </FileUpload.Item>
        ))}
      </FileUpload.ItemGroup>
      <FileUpload.HiddenInput />
    </FileUpload.RootProvider>
  );
};
