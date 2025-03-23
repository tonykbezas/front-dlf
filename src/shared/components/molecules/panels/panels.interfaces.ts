import { IAccordionTabElementProps } from '@interfaces/global.interface';
import { AccordionProps } from 'primereact/accordion';

export interface AccordionPanelComponentElementProps {
  AccordionElementProps?: AccordionProps;
  panelsData: IAccordionTabElementProps[];
}
