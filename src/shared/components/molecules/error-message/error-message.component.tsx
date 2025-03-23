import TextComponent from '@atoms/texts/text.component';
import { ITextErrorComponentProps } from '@atoms/texts/texts.interfaces';

const ErrorMessageComponent = ({ text, textProps, textType }: ITextErrorComponentProps) => {
  return (
    text && (
      <TextComponent
        text={text as string}
        textProps={{
          ...textProps,
          className: textProps?.className || 'text-[--red-color]',
        }}
        textType={textType || 'label'}
      />
    )
  );
};

export default ErrorMessageComponent;
