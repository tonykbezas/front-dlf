import { IProgressSpinnerComponentProps } from './progress-spinner.interface';
import TitleDescriptionComponent from '@molecules/textset/title-description.component';
import { Preloader } from 'konsta/react';

const ProgressSpinnerComponent: React.FC<IProgressSpinnerComponentProps> = ({
  progressSpinnerContainerProps,
  progressSpinnerProps,
  progressSpinnerMessageProps,
  showMessage,
}) => {
  return (
    <div
      {...progressSpinnerContainerProps}
      className={
        progressSpinnerContainerProps?.className ||
        'w-full h-full flex justify-center aling-items-center'
      }
    >
      <Preloader {...progressSpinnerProps} />
      {showMessage && (
        <TitleDescriptionComponent
          titleDescriptionContainerProps={
            progressSpinnerMessageProps?.titleDescriptionContainerProps ?? { className: '' }
          }
          titleTextComponentProps={
            progressSpinnerMessageProps?.titleTextComponentProps || {
              text: 'Cargando',
              textProps: { className: 'font-bold' },
            }
          }
          descriptionTextComponentProps={
            progressSpinnerMessageProps?.descriptionTextComponentProps || {}
          }
        />
      )}
    </div>
  );
};

export default ProgressSpinnerComponent;
