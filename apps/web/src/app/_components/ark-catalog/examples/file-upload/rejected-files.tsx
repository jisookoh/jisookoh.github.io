'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { FileUpload } from '@repo/ui/file-upload';
import { AlertCircleIcon, CheckCircleIcon, UploadIcon, XIcon } from '@repo/ui/icons';
import { appToast } from '../../../app-toast-provider';
import styles from '../../styles/file-upload';
export const RejectedFiles = () => (
  <FileUpload.Root
    maxFiles={2}
    onFileReject={(details) => {
      appToast.error({
        title: '파일 업로드',
        description: `거부된 파일: ${details.files.map(({ file }) => file.name).join(', ')}`,
        closable: true,
      });
    }}
  >
    <FileUpload.Label>파일 업로드 (최대 2개)</FileUpload.Label>
    <FileUpload.Dropzone>
      <UploadIcon className={styles.DropzoneIcon} />
      <div className={styles.DropzoneContent}>
        <span className={styles.DropzoneTitle}>여기에 파일을 놓으세요</span>
        <span className={styles.DropzoneDescription}>파일은 최대 2개까지 추가할 수 있습니다.</span>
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
              <FileUpload.ItemGroup type="accepted">
                {acceptedFiles.map((file) => (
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
              <FileUpload.ItemGroup type="rejected">
                {rejectedFiles.map(({ file, errors }) => (
                  <FileUpload.Item
                    key={file.name}
                    file={file}
                    data-rejected
                  >
                    <div className={styles.ItemPreview}>
                      <AlertCircleIcon />
                    </div>
                    <FileUpload.ItemName />
                    <FileUpload.ItemSizeText />
                    <div className={styles.ErrorList}>
                      {errors.map((error, index) => (
                        <span key={index} className={styles.ErrorItem}>
                          {error}
                        </span>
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
