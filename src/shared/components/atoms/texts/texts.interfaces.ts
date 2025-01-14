import {
  IHeadingElementProps,
  ILabelElementProps,
  ILinkElementProps,
  IParagraphElementProps,
  ISpanElementProps,
} from '@interfaces/global.interface';
import { FieldError, FieldErrorsImpl, Merge } from 'react-hook-form';

export type textTypes = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'label' | 'p' | 'span' | 'Link';

export interface ITextComponentProps {
  textType?: textTypes;
  text?: string;
  textProps?:
    | IHeadingElementProps
    | ILabelElementProps
    | IParagraphElementProps
    | ISpanElementProps
    | ILinkElementProps;
}

export interface ITextErrorComponentProps extends Omit<ITextComponentProps, 'text'> {
  text?: string | FieldError | Merge<FieldError, FieldErrorsImpl<any>> | undefined;
}
