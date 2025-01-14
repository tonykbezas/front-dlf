import TextComponent from '@atoms/texts/text.component';
import { IDataInputComponentProps } from './data-input.interfaces';
import { Calendar, CalendarProps } from 'primereact/calendar';
import ErrorMessageComponent from '@molecules/error-message/error-message.component';

const DateInputComponent = ({
  componentContainerProps,
  titleTextComponentProps,
  inputDataComponentProps,
  errorComponentProps,
  onlyInput,
}: IDataInputComponentProps<CalendarProps>) => {
  return (
    <div
      {...componentContainerProps}
      className={componentContainerProps?.className || `${!onlyInput && 'grid-column '} flex flex-col gap-px`}
    >
      <TextComponent
        {...titleTextComponentProps}
        textType={titleTextComponentProps?.textType || 'label'}
        textProps={titleTextComponentProps?.textProps || { className: 'font-bold' }}
      />
      <Calendar
        {...inputDataComponentProps}
        className={(errorComponentProps?.text ?  'input-error ' : '- ') +  (inputDataComponentProps?.className || 'w-full')}
        showIcon={inputDataComponentProps?.showIcon ?? true}
        placeholder={inputDataComponentProps?.placeholder || 'dd/mm/aaaa'}
      />
      <ErrorMessageComponent {...errorComponentProps} />
    </div>
  );
};

export default DateInputComponent;
