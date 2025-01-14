import { InputNumber, InputNumberProps } from 'primereact/inputnumber';
import { IDataInputComponentProps } from './data-input.interfaces';
import TextComponent from '@atoms/texts/text.component';
import ErrorMessageComponent from '@molecules/error-message/error-message.component';

const NumberInputComponent = ({
  componentContainerProps,
  titleTextComponentProps,
  inputDataComponentProps,
  onlyInput,
  errorComponentProps,
}: IDataInputComponentProps<InputNumberProps>): JSX.Element => {
  return (
    <div
      {...componentContainerProps}
      className={
        componentContainerProps?.className || `${!onlyInput && 'grid-column '} flex flex-col gap-px`
      }
    >
      {titleTextComponentProps?.text && (
        <TextComponent
          {...titleTextComponentProps}
          textType={titleTextComponentProps?.textType || 'label'}
          textProps={titleTextComponentProps?.textProps ?? { className: 'font-bold' }}
        />
      )}
      <InputNumber
        {...inputDataComponentProps}
        className={
          (errorComponentProps?.text ? 'input-error ' : ' ') +
          (inputDataComponentProps?.className || 'w-full')
        }
      />
      <ErrorMessageComponent {...errorComponentProps} />
    </div>
  );
};

export default NumberInputComponent;
