import TextComponent from '@atoms/texts/text.component';
import { ITitleDescriptionComponentProps } from './textset.interface';

const TitleDescriptionComponent = ({
  descriptionTextComponentProps,
  titleDescriptionContainerProps,
  titleTextComponentProps,
}: ITitleDescriptionComponentProps): JSX.Element => {
  return (
    <div {...titleDescriptionContainerProps} className={titleDescriptionContainerProps?.className ?? 'grid-column flex flex-col gap-1'}>
      <TextComponent
        {...titleTextComponentProps}
        textType={titleTextComponentProps?.textType || 'label'}
        textProps={titleTextComponentProps?.textProps || { className: 'font-bold' }}
      />
      <TextComponent
        {...descriptionTextComponentProps}
        textType={descriptionTextComponentProps?.textType || 'p'}
        textProps={descriptionTextComponentProps?.textProps || { className: 'w-auto' }}
      />
    </div>
  );
};

export default TitleDescriptionComponent;