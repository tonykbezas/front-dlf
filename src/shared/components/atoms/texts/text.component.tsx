import { ITextComponentProps } from './texts.interfaces';
import { Link } from 'konsta/react';
import { ILinkElementProps } from '@interfaces/global.interface';

const TextComponent: React.FC<ITextComponentProps> = ({ textType, text, textProps }) => {
  const TextTag = `${textType}` as keyof JSX.IntrinsicElements;
  return (
    textType && (
      <>
        {textType !== 'Link' && (
          <TextTag {...(textProps as ITextComponentProps)}>{text || ''}</TextTag>
        )}
        {textType === 'Link' && <Link {...(textProps as ILinkElementProps)}>{text || ''}</Link>}
      </>
    )
  );
};

export default TextComponent;
