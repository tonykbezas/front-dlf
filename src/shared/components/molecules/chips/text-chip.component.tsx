import TextComponent from '@atoms/texts/text.component';
import { ITitleDescriptionComponentProps } from '@molecules/textset/textset.interface';

const TextChipComponent = ({
  titleDescriptionContainerProps,
  titleTextComponentProps,
  // chipComponentProps
}: Partial<ITitleDescriptionComponentProps>): JSX.Element => {
  return (
    <div
      {...titleDescriptionContainerProps}
      className={titleDescriptionContainerProps?.className || 'grid-column flex flex-col gap-1'}
    >
      <TextComponent
        {...titleTextComponentProps}
        textType={titleTextComponentProps?.textType || 'label'}
        textProps={titleTextComponentProps?.textProps || { className: 'font-bold' }}
      />
      {/* <Chip {...chipComponentProps}/> */}
    </div>
  );
};
export default TextChipComponent;
