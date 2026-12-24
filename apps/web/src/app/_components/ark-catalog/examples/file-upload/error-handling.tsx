'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { FileUpload, type FileUploadFileError } from '@repo/ui/file-upload';
import { AlertCircleIcon, CheckCircleIcon, FileIcon, UploadIcon, XIcon } from '@repo/ui/icons';
import styles from '../../styles/file-upload';
const errorMessages: Record<FileUploadFileError, string> = {
  TOO_MANY_FILES: 'Too many files selected (max 3 allowed)',
  FILE_INVALID_TYPE: 'Invalid file type (only images and PDFs allowed)',
  FILE_TOO_LARGE: 'File too large (max 1MB)',
  FILE_TOO_SMALL: 'File too small (min 1KB)',
  FILE_INVALID: 'Invalid file',
  FILE_EXISTS: 'File already exists',
};
export const ErrorHandling = () => (
  <FileUpload.Root
    maxFiles={3}
    maxFileSize={1024 * 1024}
    minFileSize={1024}
    accept="image/*,application/pdf"
  >
    <FileUpload.Label>문서 업로드</FileUpload.Label>
    <FileUpload.Dropzone>
      <UploadIcon className={styles.DropzoneIcon} />
      <div className={styles.DropzoneContent}>
        <span className={styles.DropzoneTitle}>여기에 파일을 놓으세요</span>
        <span className={styles.DropzoneDescription}>이미지와 PDF, 파일당 최대 1MB</span>
      </div>
    </FileUpload.Dropzone>

    <FileUpload.Context>
      {({ acceptedFiles, rejectedFiles }) => (
        <>
          {acceptedFiles.length > 0 && (
            <div className={styles.Section}>
              <div className={styles.SectionTitle} data-status="accepted">
                <CheckCircleIcon
                  className={css({
                    width: '[0.875rem]',
                    height: '[0.875rem]',
                    display: '[inline]',
                    marginRight: '[0.25rem]',
                    verticalAlign: '[middle]',
                  } as SystemStyleObject)}
                />
                허용된 파일
              </div>
              <FileUpload.ItemGroup>
                {acceptedFiles.map((file) => (
                  <FileUpload.Item key={file.name} file={file}>
                    <FileUpload.ItemPreview type="image/*">
                      <FileUpload.ItemPreviewImage />
                    </FileUpload.ItemPreview>
                    <FileUpload.ItemPreview type="application/pdf">
                      <FileIcon />
                    </FileUpload.ItemPreview>
                    <FileUpload.ItemName />
                    <FileUpload.ItemSizeText />
                    <FileUpload.ItemDeleteTrigger>
                      <XIcon />
                    </FileUpload.ItemDeleteTrigger>
                  </FileUpload.Item>
                ))}
              </FileUpload.ItemGroup>
            </div>
          )}

          {rejectedFiles.length > 0 && (
            <div className={styles.Section}>
              <div className={styles.SectionTitle} data-status="rejected">
                <AlertCircleIcon
                  className={css({
                    width: '[0.875rem]',
                    height: '[0.875rem]',
                    display: '[inline]',
                    marginRight: '[0.25rem]',
                    verticalAlign: '[middle]',
                  } as SystemStyleObject)}
                />
                거부된 파일
              </div>
              <FileUpload.ItemGroup>
                {rejectedFiles.map((fileRejection) => (
                  <FileUpload.Item
                    key={fileRejection.file.name}
                    file={fileRejection.file}
                    data-rejected
                  >
                    <div className={styles.ItemPreview}>
                      <AlertCircleIcon />
                    </div>
                    <FileUpload.ItemName />
                    <FileUpload.ItemSizeText />
                    <div className={styles.ErrorList}>
                      {fileRejection.errors.map((error, index) => (
                        <div key={index} className={styles.ErrorItem}>
                          {errorMessages[error as FileUploadFileError] || error}
                        </div>
                      ))}
                    </div>
                  </FileUpload.Item>
                ))}
              </FileUpload.ItemGroup>
            </div>
          )}
        </>
      )}
    </FileUpload.Context>

    <FileUpload.HiddenInput />
  </FileUpload.Root>
);
