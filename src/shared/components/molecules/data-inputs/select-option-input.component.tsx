import TextComponent from '@atoms/texts/text.component';
import { Dropdown, DropdownProps } from 'primereact/dropdown';
import { IDataInputComponentProps } from './data-input.interfaces';
import ErrorMessageComponent from '@molecules/error-message/error-message.component';

const SelectOptionInputComponent = ({
  componentContainerProps,
  titleTextComponentProps,
  inputDataComponentProps,
  errorComponentProps,
  onlyInput,
}: IDataInputComponentProps<DropdownProps>) => {
  const originalConsoleError = console.error;

  // console.error = (message, ...args) => {
  //   if (typeof message === 'string' && args.includes('useOptionAsValue')) {
  //     return;
  //   }
  //   originalConsoleError(message, ...args);
  // };

  return (
    <div
      {...componentContainerProps}
      className={
        componentContainerProps?.className || `${!onlyInput && 'grid-column '} flex flex-col gap-px`
      }
    >
      <TextComponent
        {...titleTextComponentProps}
        textType={titleTextComponentProps?.textType || 'label'}
        textProps={titleTextComponentProps?.textProps || { className: 'font-bold' }}
      />
      <Dropdown
        {...inputDataComponentProps}
        
        emptyFilterMessage={inputDataComponentProps.emptyFilterMessage || 'No se encontraron resultados'}
        emptyMessage={inputDataComponentProps.emptyMessage || 'No se encontraron resultados'}
        className={
          (errorComponentProps?.text ? 'input-error ' : ' ') +
          (inputDataComponentProps?.className || 'w-full')
        }
      />
      <ErrorMessageComponent {...errorComponentProps} />
    </div>
  );
};

export default SelectOptionInputComponent;
