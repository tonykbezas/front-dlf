import { ITextComponentProps } from '@atoms/texts/texts.interfaces';
import {
  IDivElementProps,
  IIconElementProps,
} from '@interfaces/global.interface';

export interface ICostumIconComponentProps<_IconProps> {
  iconName?: string;
  containerIconProps?: IDivElementProps;
  iconProps?: _IconProps;
}

export interface IIconComponentProps {
  iconElementProps?: ICostumIconComponentProps<IIconElementProps>;
  // customSvgIconComponentProps?: ICostumIconComponentProps<IAddicionalNextImageElementProps | any>;
}

export interface IIconTextComponentProps {
  iconTextContainerProps?: IDivElementProps;
  iconComponentProps?: IIconComponentProps;
  textComponentProps?: ITextComponentProps;
}

export interface SvgIconsSpriteProps {
  id: string;
  width?: number;
  height?: number;
  className?: string;
}
