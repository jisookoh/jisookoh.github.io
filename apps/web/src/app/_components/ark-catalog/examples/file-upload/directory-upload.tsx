'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { FileUpload } from '@repo/ui/file-upload';
import { FileIcon, FolderIcon, XIcon } from '@repo/ui/icons';
import styles from '../../styles/file-upload';
export const DirectoryUpload = () => (
  <FileUpload.Root directory>
    <FileUpload.Label>폴더 업로드</FileUpload.Label>
    <FileUpload.Trigger>
      <FolderIcon
        className={css({
          width: '[1rem]',
          height: '[1rem]',
        } as SystemStyleObject)}
      />
      폴더 선택
    </FileUpload.Trigger>
    <FileUpload.ItemGroup>
      <FileUpload.Context>
        {({ acceptedFiles }) =>
          acceptedFiles.map((file) => (
            <FileUpload.Item key={file.name} file={file}>
              <div className={styles.ItemPreview}>
                <FileIcon />
              </div>
              <FileUpload.ItemName>
                {file.webkitRelativePath || file.name}
              </FileUpload.ItemName>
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
