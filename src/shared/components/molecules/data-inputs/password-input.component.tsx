import { InputText, InputTextProps } from 'primereact/inputtext';
import TextComponent from '@atoms/texts/text.component';
import { IDataInputComponentProps } from './data-input.interfaces';
import ErrorMessageComponent from '@molecules/error-message/error-message.component';
import { Password, PasswordProps } from 'primereact/password';

const PasswordInputComponent = ({
  componentContainerProps,
  titleTextComponentProps,
  inputDataComponentProps,
  errorComponentProps,
  onlyInput,
}: IDataInputComponentProps<PasswordProps>): JSX.Element => {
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
      <Password
        {...inputDataComponentProps}
        className={
          (errorComponentProps?.text ? 'input-error ' : ' ') +
          (inputDataComponentProps?.className || 'w-full')
        }
        promptLabel={inputDataComponentProps?.promptLabel || 'Ingresa una contraseña'}
        weakLabel={inputDataComponentProps?.weakLabel || 'Contraseña insegura'}
        mediumLabel={inputDataComponentProps?.mediumLabel || 'Contraseña medianamente segura'}
        strongLabel={inputDataComponentProps?.strongLabel || 'Contraseña aceptable'}
      />
      <ErrorMessageComponent {...errorComponentProps} />
    </div>
  );
};

export default PasswordInputComponent;
