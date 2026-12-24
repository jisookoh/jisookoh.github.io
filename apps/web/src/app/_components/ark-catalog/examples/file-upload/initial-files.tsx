'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { FileUpload } from '@repo/ui/file-upload';
import { FileIcon, PaperclipIcon, XIcon } from '@repo/ui/icons';
import { useState } from 'react';
import styles from '../../styles/file-upload';
export const InitialFiles = () => {
  const [initialFiles] = useState(() => [
    new File(['Welcome to Ark UI React'], 'README.md', { type: 'text/plain' }),
  ]);
  return (
    <FileUpload.Root defaultAcceptedFiles={initialFiles}>
      <FileUpload.Label>파일 업로드</FileUpload.Label>
      <FileUpload.Trigger>
        <PaperclipIcon /> 파일 선택
      </FileUpload.Trigger>
      <FileUpload.ItemGroup>
        <FileUpload.Context>
          {({ acceptedFiles }) =>
            acceptedFiles.map((file) => (
              <FileUpload.Item key={file.name} file={file}>
                <div className={styles.ItemPreview}>
                  <FileIcon />
                </div>
                <FileUpload.ItemName />
                <FileUpload.ItemSizeText />
                <FileUpload.ItemDeleteTrigger>
                  <XIcon />
                </FileUpload.ItemDeleteTrigger>
              </FileUpload.Item>
            ))
          }
        </FileUpload.Context>
      </FileUpload.ItemGroup>
      <FileUpload.HiddenInput />
    </FileUpload.Root>
  );
};
