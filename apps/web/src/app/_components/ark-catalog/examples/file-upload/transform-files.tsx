'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { FileUpload } from '@repo/ui/file-upload';
import { compressAccurately } from 'image-conversion';
import { ImageIcon, XIcon } from '@repo/ui/icons';
import { appToast } from '../../../app-toast-provider';
export const TransformFiles = () => {
  const transformFiles = async (files: File[]) => {
    return Promise.all(
      files.map(async (file) => {
        if (file.type.startsWith('image/')) {
          try {
            const blob = await compressAccurately(file, 200);
            return new File([blob], file.name, { type: blob.type });
          } catch {
            appToast.error({
              title: '파일 업로드',
              description: `${file.name}: 이미지 변환 실패로 원본을 사용합니다.`,
              closable: true,
            });
            return file;
          }
        }
        return file;
      }),
    );
  };
  return (
    <FileUpload.Root
      accept="image/*"
      maxFiles={5}
      transformFiles={transformFiles}
    >
      <FileUpload.Label>압축 후 업로드</FileUpload.Label>
      <FileUpload.Trigger>
        <ImageIcon
          className={css({
            width: '[1rem]',
            height: '[1rem]',
          } as SystemStyleObject)}
        />
        이미지 선택
      </FileUpload.Trigger>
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
};
