import IconTextComponent from '@atoms/icons/icon-text.component';
import { ICustomButtonComponentProps } from './buttons.interfaces';
import { Button } from 'primereact/button';

const CustomButtonComponent: React.FC<ICustomButtonComponentProps> = ({
  customButtonContainerProps,
  buttonProps,
  iconTextComponentProps,
}) => (
  <div {...customButtonContainerProps}>
    <Button
      {...buttonProps}
      className={
        (buttonProps?.className || '') + (iconTextComponentProps ? ' custom-button-icon ' : '')
      }
    >
      {iconTextComponentProps && <IconTextComponent {...iconTextComponentProps} />}
    </Button>
  </div>
);

export default CustomButtonComponent;
