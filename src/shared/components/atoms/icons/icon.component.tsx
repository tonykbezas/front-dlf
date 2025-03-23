import { IIconComponentProps } from './icons.interfaces';

const IconComponent: React.FC<IIconComponentProps> = ({
  iconElementProps,
}) => {
  return (
    <div {...(iconElementProps?.containerIconProps || {})}>
      {iconElementProps?.iconName && (
        <i
          {...iconElementProps.iconProps}
          className={
            iconElementProps?.iconProps?.className || `pi pi-${iconElementProps?.iconName}`
          }
        ></i>
      )}
    </div>
  );
};

export default IconComponent;
