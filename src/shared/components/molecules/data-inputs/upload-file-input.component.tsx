import FileInputComponent from '@molecules/data-inputs/file-input.component';
import ImageUploadComponent from '@molecules/data-inputs/image-input.component';
import { UploadFileInputComponentProps } from './data-input.interfaces';

export const UploadFileInputComponent: React.FC<UploadFileInputComponentProps> = ({
  type,
  fileInputProps,
  imageUploadProps,
}) => {
  if (type === 'image') {
    return imageUploadProps && <ImageUploadComponent {...imageUploadProps} />;
  }
  return fileInputProps && <FileInputComponent {...fileInputProps} />;
};
