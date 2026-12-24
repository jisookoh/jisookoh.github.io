'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { FileUpload } from '@repo/ui/file-upload';
import { PaperclipIcon, XIcon } from '@repo/ui/icons';
import styles from '../../styles/file-upload';
export const ClearTrigger = () => (
  <FileUpload.Root maxFiles={5} accept="image/png,image/jpeg">
    <FileUpload.Label>파일 업로드</FileUpload.Label>
    <div className={styles.Actions}>
      <FileUpload.Trigger>
        <PaperclipIcon /> 파일 선택
      </FileUpload.Trigger>
      <FileUpload.ClearTrigger>파일 지우기</FileUpload.ClearTrigger>
    </div>
    <FileUpload.ItemGroup>
      <FileUpload.Context>
        {({ acceptedFiles }) =>
          acceptedFiles.map((file) => (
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
          ))
        }
      </FileUpload.Context>
    </FileUpload.ItemGroup>
    <FileUpload.HiddenInput />
  </FileUpload.Root>
);
