import { IDivElementProps } from '@interfaces/global.interface';

export interface IInfoIconComponentProps {
  containerProps?: IDivElementProps;
  tooltipText: string;
  tooltipPosition?: 'top' | 'bottom' | 'left' | 'right';
}
