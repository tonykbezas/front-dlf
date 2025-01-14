import { Accordion, AccordionTab } from 'primereact/accordion';
import { AccordionPanelComponentElementProps } from './panels.interfaces';
import { IAccordionTabElementProps } from '@interfaces/global.interface';

const AccordionPanelComponent = ({
  AccordionElementProps = { multiple: true, activeIndex: [0] },
  panelsData,
}: AccordionPanelComponentElementProps) => {
  return (
    <Accordion key={AccordionElementProps?.key || 'accordion'} {...AccordionElementProps}>
      {panelsData?.map((item: IAccordionTabElementProps, index: number) => {
        return <AccordionTab key={item?.key || 'tab-' + index} {...item} />;
      })}
    </Accordion>
  );
};

export default AccordionPanelComponent;
