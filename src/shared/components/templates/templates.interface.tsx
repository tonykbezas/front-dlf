import { IImageComponentProps } from '@atoms/multimedia/multimedia.interfaces';
import { IDivElementProps, IMainElementProps } from '@interfaces/global.interface';
import { MainHeaderComponentProps } from '@organisms/headers/headers.interfaces';

export interface ISafeArea {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface MainLayoutComponentProps {
  layoutContainerProps?: IDivElementProps;
  backgroundImageComponentProps?: IImageComponentProps;
  mainContainerProps?: IDivElementProps;
  mainElementProps?: IMainElementProps;
  mainHeaderProps?: MainHeaderComponentProps;
  children?: React.ReactNode;
  ionPageClass?: string;
  insets: ISafeArea;
}
