import { IDataInputComponentProps, ISwitchComponentProps } from './data-input.interfaces';
import { InputSwitch } from 'primereact/inputswitch';
import TextComponent from '@atoms/texts/text.component';
import ErrorMessageComponent from '@molecules/error-message/error-message.component';

const SwitchInputComponent = ({
  componentContainerProps,
  titleTextComponentProps,
  inputDataComponentProps,
  onlyInput,
  errorComponentProps,
}: IDataInputComponentProps<ISwitchComponentProps>): JSX.Element => {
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
      <div
        {...inputDataComponentProps?.componentContainerProps}
        className={
          inputDataComponentProps?.componentContainerProps?.className || 'flex gap-4 content-center'
        }
      >
        <TextComponent
          {...inputDataComponentProps?.negationTextComponentProps}
          text={inputDataComponentProps?.negationTextComponentProps?.text || 'No'}
          textType={inputDataComponentProps.negationTextComponentProps?.textType || 'label'}
          textProps={
            inputDataComponentProps?.negationTextComponentProps?.textProps || {
              className: 'font-bold translate-y-1',
            }
          }
        />
        <InputSwitch
          {...inputDataComponentProps?.switchComponentProps}
          className={
            (errorComponentProps?.text ? 'input-error ' : '- ') +
            (inputDataComponentProps?.switchComponentProps?.className)
          }
        />
        <TextComponent
          {...inputDataComponentProps?.afirmationTextComponentProps}
          text={inputDataComponentProps?.negationTextComponentProps?.text || 'Si'}
          textType={inputDataComponentProps.afirmationTextComponentProps?.textType || 'label'}
          textProps={
            inputDataComponentProps?.afirmationTextComponentProps?.textProps || {
              className: 'font-bold translate-y-1',
            }
          }
        />
      </div>
      <ErrorMessageComponent {...errorComponentProps} />
    </div>
  );
};

export default SwitchInputComponent;
