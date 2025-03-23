import TextComponent from '@atoms/texts/text.component';
import IconComponent from './icon.component';
import { IIconTextComponentProps } from './icons.interfaces';

const IconTextComponent: React.FC<IIconTextComponentProps> = ({
  iconTextContainerProps,
  iconComponentProps,
  textComponentProps,
}) => {
  return (
    <div {...iconTextContainerProps} className={iconTextContainerProps?.className || ''}>
      {(iconComponentProps?.iconElementProps?.iconName) && (
        <IconComponent {...iconComponentProps} />
      )}
      {textComponentProps?.text && (
        <TextComponent {...textComponentProps} textType={textComponentProps?.textType || 'label'} />
      )}
    </div>
  );
};

export default IconTextComponent;
