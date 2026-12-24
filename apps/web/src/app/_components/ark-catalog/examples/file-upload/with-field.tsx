'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Field } from '@repo/ui/field';
import { FileUpload } from '@repo/ui/file-upload';
import { FileIcon, UploadIcon, XIcon } from '@repo/ui/icons';
import styles from '../../styles/file-upload';
export const WithField = () => (
  <Field.Root>
    <FileUpload.Root maxFiles={5}>
      <FileUpload.Label>첨부 파일</FileUpload.Label>
      <FileUpload.Dropzone>
        <UploadIcon className={styles.DropzoneIcon} />
        <div className={styles.DropzoneContent}>
          <span className={styles.DropzoneTitle}>여기에 파일을 놓으세요</span>
          <span className={styles.DropzoneDescription}>또는 눌러서 선택하세요</span>
        </div>
      </FileUpload.Dropzone>
      <FileUpload.ItemGroup>
        <FileUpload.Context>
          {({ acceptedFiles }) =>
            acceptedFiles.map((file) => (
              <FileUpload.Item key={file.name} file={file}>
                <FileUpload.ItemPreview type="image/*">
                  <FileUpload.ItemPreviewImage />
                </FileUpload.ItemPreview>
                <FileUpload.ItemPreview type=".*">
                  <FileIcon />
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
      <FileUpload.HiddenInput data-testid="input" />
    </FileUpload.Root>
    <Field.HelperText>
      파일을 최대 5개까지 업로드하세요.
    </Field.HelperText>
    <Field.ErrorText>파일을 하나 이상 선택하세요.</Field.ErrorText>
  </Field.Root>
);
