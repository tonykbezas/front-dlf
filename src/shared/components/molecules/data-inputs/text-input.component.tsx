import { InputText, InputTextProps } from 'primereact/inputtext';
import TextComponent from '@atoms/texts/text.component';
import { IDataInputComponentProps } from './data-input.interfaces';
import ErrorMessageComponent from '@molecules/error-message/error-message.component';

const TextInputComponent = ({
  componentContainerProps,
  titleTextComponentProps,
  inputDataComponentProps,
  errorComponentProps,
  onlyInput,
}: IDataInputComponentProps<InputTextProps>): JSX.Element => {
  return (
    <div
      {...componentContainerProps}
      className={
        componentContainerProps?.className || `${!onlyInput ? 'grid-column ' : ' '} flex flex-col gap-px`
      }
    >
      <TextComponent
        {...titleTextComponentProps}
        textType={titleTextComponentProps?.textType || 'label'}
        textProps={titleTextComponentProps?.textProps || { className: 'font-bold' }}
      />
      <InputText
        {...inputDataComponentProps}
        className={
          (errorComponentProps?.text ? 'input-error ' : '- ') +
          (inputDataComponentProps?.className || 'w-full')
        }
        type={inputDataComponentProps?.type || 'text'}
      />
      <ErrorMessageComponent {...errorComponentProps} />
    </div>
  );
};

export default TextInputComponent;
