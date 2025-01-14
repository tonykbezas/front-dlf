import { IImageElementProps } from '@interfaces/global.interface';
import { ICostumIconComponentProps } from './icons.interfaces';
import useSvgImport from '@utils/helpers/use-svg-Import.hooks';
import { Image } from 'primereact/image';

const CustomSvgIconComponent: React.FC<
  ICostumIconComponentProps<IImageElementProps | any>
> = ({ iconName, iconProps }) => {
  const { SvgIcon } = useSvgImport(iconName);
  return (
    SvgIcon && (
      <Image
        {...iconProps}
        width={iconProps?.width ?? 30}
        height={iconProps?.height ?? 30}
        alt={'Icono: ' + iconName}
        src={SvgIcon}
        priority
      />
    )
  );
};

export default CustomSvgIconComponent;
