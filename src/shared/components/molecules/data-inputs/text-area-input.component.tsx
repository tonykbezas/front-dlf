import TextComponent from '@atoms/texts/text.component';
import { IDataInputComponentProps } from './data-input.interfaces';
import { InputTextarea, InputTextareaProps } from 'primereact/inputtextarea';
import ErrorMessageComponent from '@molecules/error-message/error-message.component';

const TextAreaInputComponent = ({
  componentContainerProps,
  titleTextComponentProps,
  inputDataComponentProps,
  onlyInput,
  errorComponentProps,
}: IDataInputComponentProps<InputTextareaProps>): JSX.Element => {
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
      <InputTextarea
        {...inputDataComponentProps}
        className={
          (errorComponentProps?.text ? 'input-error ' : ' ') +
          (inputDataComponentProps?.className || 'w-full')
        }
        style={{
          ...inputDataComponentProps.style,
          resize: inputDataComponentProps.autoResize
            ? 'block'
            : inputDataComponentProps?.style?.resize
              ? inputDataComponentProps?.style?.resize
              : 'none',
          overflow: 'auto',
        }}
      />
      <ErrorMessageComponent {...errorComponentProps} />
    </div>
  );
};

export default TextAreaInputComponent;
