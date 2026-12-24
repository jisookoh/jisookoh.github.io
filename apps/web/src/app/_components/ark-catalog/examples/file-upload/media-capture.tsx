'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { FileUpload } from '@repo/ui/file-upload';
import { CameraIcon, FileIcon, XIcon } from '@repo/ui/icons';
export const MediaCapture = () => (
  <FileUpload.Root capture="environment">
    <FileUpload.Label>사진 촬영</FileUpload.Label>
    <FileUpload.Trigger>
      <CameraIcon
        className={css({
          width: '[1rem]',
          height: '[1rem]',
        } as SystemStyleObject)}
      />
      카메라 열기
    </FileUpload.Trigger>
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
