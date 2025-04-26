import { ITextComponentProps, ITextErrorComponentProps } from '@atoms/texts/texts.interfaces';
import { IDivElementProps } from '@interfaces/global.interface';
import { InputSwitchProps } from 'primereact/inputswitch';
import { ImageProps } from 'primereact/image';
import { FileUploadProps } from 'primereact/fileupload';

export interface IDataInputComponentProps<_IDataComponentProps> {
  componentContainerProps?: IDivElementProps;
  titleTextComponentProps?: ITextComponentProps;
  inputDataComponentProps: _IDataComponentProps;
  errorComponentProps?: ITextErrorComponentProps
  onlyInput?: boolean;
}

export interface ISwitchComponentProps {
  componentContainerProps?: IDivElementProps;
  afirmationTextComponentProps?: ITextComponentProps;
  negationTextComponentProps?: ITextComponentProps;
  switchComponentProps: InputSwitchProps;
}

export interface IDropdownOptions {
  id?: string;
  name?: string;
  code?: string;
  label: string;
  value: string | number | any;
}
export interface ImageUploadComponentProps {
  imageProps?: ImageProps;
  inputDataComponentProps?: FileUploadProps;
  defaultImageUrl: string | null | undefined;
  onImageUpload?: (file: File | null) => void;
}

export interface UploadFileInputComponentProps {
  type: string;
  fileInputProps?: IDataInputComponentProps<any>;
  imageUploadProps?: ImageUploadComponentProps;
}