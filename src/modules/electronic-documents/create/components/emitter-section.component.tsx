import { DefaultValues } from '@constants/app.constants';
import {
  IEmissionPointProps,
} from '@core/emission-point/emissionpoint.interface.domain';
import { IEstablishmentProps } from '@core/establishment/establishment.interface.domain';
import { ITransmitterUserProps } from '@core/transmitter-user/transmitter-user.interface.domain';
import TitleDescriptionComponent from '@molecules/textset/title-description.component';

const EmitterSectionComponent = ({
  isWebPlatform,
  emissionPointSelected,
  establishmentSelected,
  transmitterUserSelected,
}: {
  isWebPlatform: boolean;
  transmitterUserSelected?: ITransmitterUserProps;
  establishmentSelected?: IEstablishmentProps;
  emissionPointSelected?: IEmissionPointProps;
}): JSX.Element => {
  return (
    <div className={isWebPlatform ? 'panel-container' : 'flex flex-col gap4'}>
      <div className={isWebPlatform ? 'grid-row-columns' : 'flex flex-col gap-4 p-4 px-6'}>
        <TitleDescriptionComponent
          titleDescriptionContainerProps={{ className: isWebPlatform ? undefined : '' }}
          titleTextComponentProps={{
            text: 'RUC:',
          }}
          descriptionTextComponentProps={{
            text:
              transmitterUserSelected?.transmitter?.rucNumber ||
              DefaultValues.DEFAULT_DESCRIPTION_TEXT,
          }}
        />
        <TitleDescriptionComponent
          titleDescriptionContainerProps={{ className: isWebPlatform ? undefined : '' }}
          titleTextComponentProps={{
            text: 'Razón social:',
          }}
          descriptionTextComponentProps={{
            text:
              transmitterUserSelected?.transmitter?.tradename ||
              DefaultValues.DEFAULT_DESCRIPTION_TEXT,
          }}
        />
        <TitleDescriptionComponent
          titleDescriptionContainerProps={{ className: isWebPlatform ? undefined : '' }}
          titleTextComponentProps={{
            text: 'Nombre comercial:',
          }}
          descriptionTextComponentProps={{
            text:
              transmitterUserSelected?.transmitter?.businessName ||
              DefaultValues.DEFAULT_DESCRIPTION_TEXT,
          }}
        />
        <TitleDescriptionComponent
          titleDescriptionContainerProps={{ className: isWebPlatform ? undefined : '' }}
          titleTextComponentProps={{
            text: 'Dirección matriz:',
          }}
          descriptionTextComponentProps={{
            text:
              (transmitterUserSelected?.transmitter?.contact &&
                transmitterUserSelected?.transmitter?.contact[0]?.location?.completeAddress) ||
              DefaultValues.DEFAULT_DESCRIPTION_TEXT,
          }}
        />
        <TitleDescriptionComponent
          titleDescriptionContainerProps={{ className: isWebPlatform ? undefined : '' }}
          titleTextComponentProps={{
            text: 'Contribuyente especial:',
          }}
          descriptionTextComponentProps={{
            text: transmitterUserSelected?.transmitter?.obligedAccounting ? 'Si' : 'No',
          }}
        />
        <TitleDescriptionComponent
          titleDescriptionContainerProps={{ className: isWebPlatform ? undefined : '' }}
          titleTextComponentProps={{
            text: 'Nombre establecimiento:',
          }}
          descriptionTextComponentProps={{
            text: establishmentSelected?.name || DefaultValues.DEFAULT_DESCRIPTION_TEXT,
          }}
        />
        <TitleDescriptionComponent
          titleDescriptionContainerProps={{ className: isWebPlatform ? undefined : '' }}
          titleTextComponentProps={{
            text: 'Dirección establecimiento:',
          }}
          descriptionTextComponentProps={{
            text:
              establishmentSelected?.location?.completeAddress ||
              DefaultValues.DEFAULT_DESCRIPTION_TEXT,
          }}
        />
        <TitleDescriptionComponent
          titleDescriptionContainerProps={{ className: isWebPlatform ? undefined : '' }}
          titleTextComponentProps={{
            text: 'Código establecimiento:',
          }}
          descriptionTextComponentProps={{
            text: establishmentSelected?.code || DefaultValues.DEFAULT_DESCRIPTION_TEXT,
          }}
        />
        <TitleDescriptionComponent
          titleDescriptionContainerProps={{ className: isWebPlatform ? undefined : '' }}
          titleTextComponentProps={{
            text: 'Punto de emisión:',
          }}
          descriptionTextComponentProps={{
            text: emissionPointSelected?.code || DefaultValues.DEFAULT_DESCRIPTION_TEXT,
          }}
        />
      </div>
    </div>
  );
};

export default EmitterSectionComponent;
