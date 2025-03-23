import { IImageComponentProps } from '@atoms/multimedia/multimedia.interfaces';
import { IDivElementProps, IMainElementProps } from '@interfaces/global.interface';
import { MainHeaderComponentProps } from '@organisms/headers/headers.interfaces';

export interface MainLayoutComponentProps {
  layoutContainerProps?: IDivElementProps;
  backgroundImageComponentProps?: IImageComponentProps;
  mainContainerProps?: IDivElementProps;
  mainElementProps?: IMainElementProps;
  mainHeaderProps?: MainHeaderComponentProps;
  children?: React.ReactNode;
}
