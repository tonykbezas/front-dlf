import { ITextComponentProps } from '@atoms/texts/texts.interfaces';
import {
  IDivElementProps,
} from '@interfaces/global.interface';

export interface ITitleDescriptionComponentProps {
  titleDescriptionContainerProps?: IDivElementProps;
  titleTextComponentProps: ITextComponentProps;
  descriptionTextComponentProps: ITextComponentProps;
}

export interface ITitleActionComponentProps {
  titleDescriptionContainerProps?: IDivElementProps;
  titleTextComponentProps: ITextComponentProps;
  actionButtons: React.ReactNode;
  titleActionsContainerProps?: IDivElementProps;
}