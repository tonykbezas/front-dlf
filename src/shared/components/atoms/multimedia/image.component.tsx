import { Image } from 'primereact/image';
import { IImageComponentProps } from './multimedia.interfaces';

const ImageComponent: React.FC<IImageComponentProps> = ({ imageContainerProps, imageProps }) => {
  return <div {...imageContainerProps}>{imageProps?.src && <Image {...imageProps} />}</div>;
};

export default ImageComponent;
