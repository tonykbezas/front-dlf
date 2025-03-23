import CustomButtonComponent from '@atoms/buttons/custom-button.component';
import ProgressSpinnerComponent from '@atoms/progress-spinner/progress-spinner.component';
import TitleActionComponent from '@molecules/textset/title-action.component';
import { useEditEstablishment } from '../hooks/use-edit-establishment.hook';
import { IEstablishmentPayload } from '@core/establishment/establishment.interface.domain';
import { useParams } from 'react-router';
import { EstablishmentSharedContainer } from '@modules/establishments/shared/containers/establishment-shared.container';

export const EstablishmentEditContainer = () => {
  // const router = useRouter();
  const params = useParams<{id: string}>();
  const {
    establishment,
    isPendingEstablishment,
    mutateUpdateEstablishment,
    useFormEditEstablishment,
  } = useEditEstablishment(String(params?.id));
  return (
    <div>
      <TitleActionComponent
        titleTextComponentProps={{ text: 'Información del establecimiento' }}
        actionButtons={
          <CustomButtonComponent
            buttonProps={{
              label: 'Editar',
              icon: 'pi pi-save',
              onClick: useFormEditEstablishment.handleSubmit((data: IEstablishmentPayload) => {
                mutateUpdateEstablishment({
                  payload: {
                    transmitterId: Number(data.transmitterId),
                    mainStreet: data.mainStreet,
                    secondaryStreet: data.secondaryStreet,
                    houseNumber: data.houseNumber,
                    code: data.code,
                    urlWeb: data.urlWeb,
                  }, serviceOptions: { showAlertMessage: true }
                });
                // router.push('/establishments/search');
              }),
            }}
          />
        }
      />
      {isPendingEstablishment ? (
        <ProgressSpinnerComponent />
      ) : (
        <EstablishmentSharedContainer
          useFormEstablishment={useFormEditEstablishment}
          defaultValues={{ establishment, isPendingEstablishment }}
        />
      )}
    </div>
  );
};
