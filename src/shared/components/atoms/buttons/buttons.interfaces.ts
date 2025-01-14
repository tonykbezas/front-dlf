import { IIconTextComponentProps } from '@atoms/icons/icons.interfaces';
import { IDivElementProps } from '@interfaces/global.interface';
import { ButtonProps } from 'primereact/button';

export interface ICustomButtonComponentProps {
  customButtonContainerProps?: IDivElementProps;
  buttonProps?: ButtonProps;
  iconTextComponentProps?: IIconTextComponentProps;
}
