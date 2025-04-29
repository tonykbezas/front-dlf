import { useAppState } from '@contexts/app-state.context';
import { useMutationSaveEmissionPoint } from '@core/emission-point/use-queries.hook.application';
import { IEstablishmentProps } from '@core/establishment/establishment.interface.domain';
import { useMutationFindAllEstablishmentsByTransmitterId } from '@core/establishment/use-queries.hook.application';
import { useEffect } from 'react';
import { useForm, UseFormReturn } from 'react-hook-form';
import { IEmissionPointFormProps } from '../../shared/interfaces/emission-point-form.interface';
import { useIonRouter } from '@ionic/react';

export interface IEmissionPointSaveProps {
  allEstablishmentByTransmitterId: IEstablishmentProps[] | undefined;
  isPendingAllEstablishmentData: boolean;
  useFormEmissionPoint: UseFormReturn<IEmissionPointFormProps>;
  isPendingSaveEmissionPoint: boolean;
  onSubmitCreateEmissionPoints: () => void;
}

export const useCreateEmissionPoint = (): IEmissionPointSaveProps => {
  const router = useIonRouter();
  const { userData } = useAppState();
  const useFormEmissionPoint = useForm<IEmissionPointFormProps>();

  const {
    data: allEstablishmentByTransmitterId,
    isPending: isPendingAllEstablishmentData,
    mutate: findAllEstablishmentsByTransmitterId,
  } = useMutationFindAllEstablishmentsByTransmitterId({});

  const { mutateAsync: mutateSaveEmissionPoint, isPending: isPendingSaveEmissionPoint } =
    useMutationSaveEmissionPoint({});

  const handleSubmitCreateEmissionPoints = async () => {
    const formData: IEmissionPointFormProps = useFormEmissionPoint?.getValues();
    const emissionPointData = await mutateSaveEmissionPoint({
      payload: {
        code: formData?.code,
        establishmentId: Number(formData?.establishmentId),
      },
      serviceOptions: {
        showAlertMessage: true,
      },
    });
    if (emissionPointData?.emissionPointId) {
      router.push(`/emission-point/edit/${emissionPointData?.emissionPointId}`);
    }
  };

  const onSubmitCreateEmissionPoints = useFormEmissionPoint.handleSubmit(
    handleSubmitCreateEmissionPoints,
  );

  useEffect(() => {
    if (userData?.userId) {
      findAllEstablishmentsByTransmitterId({
        payload: {
          // transmitterId: userData.defaultTrasnmiterId,
          transmitterId: '6',
        },
      });
    }
  }, [userData]);

  return {
    allEstablishmentByTransmitterId,
    isPendingAllEstablishmentData,
    useFormEmissionPoint,
    isPendingSaveEmissionPoint,
    onSubmitCreateEmissionPoints,
  };
};
