'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { FileUpload, useFileUpload } from '@repo/ui/file-upload';
import { FileIcon, UploadIcon, XIcon } from '@repo/ui/icons';
import button from '../../styles/button';
import styles from '../../styles/file-upload';
export const RootProvider = () => {
  const fileUpload = useFileUpload({ maxFiles: 5 });
  return (
    <div className="stack">
      <button className={button.Root} onClick={() => fileUpload.clearFiles()}>
        파일 지우기
      </button>
      <FileUpload.RootProvider value={fileUpload}>
        <FileUpload.Label>파일 업로드</FileUpload.Label>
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
        <FileUpload.HiddenInput />
      </FileUpload.RootProvider>
    </div>
  );
};
