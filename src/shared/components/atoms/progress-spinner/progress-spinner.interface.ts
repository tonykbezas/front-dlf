import { IDivElementProps } from '@interfaces/global.interface';
import { ITitleDescriptionComponentProps } from '@molecules/textset/textset.interface';

export interface LoadingProps {
  component?: string;
  colors?: {
    iconIos?: string;
    iconMaterial?: string;
  };
  size?: string;
}

export interface ILoadingElementProps extends Omit<React.HTMLAttributes<HTMLElement>, keyof LoadingProps> {}
export interface IPreloaderProps extends ILoadingElementProps {}

export interface IProgressSpinnerComponentProps {
  progressSpinnerContainerProps?: IDivElementProps;
  progressSpinnerProps?: IPreloaderProps;
  progressSpinnerMessageProps?: ITitleDescriptionComponentProps;
  showMessage?: boolean;
}
