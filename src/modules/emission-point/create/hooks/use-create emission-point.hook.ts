import { IEmissionPointPayload } from '@core/emission-point/emissionpoint.interface.domain';
import { useMutationSaveEmissionPoint } from '@core/emission-point/use-queries.hook.application';
import { useIonRouter } from '@ionic/react';
import { useForm, UseFormReturn } from 'react-hook-form';

export interface IEmissionPointSaveProps {
  onSubmitCreateEmissionPoints: () => void;
  useFormEmissionPoint: UseFormReturn<IEmissionPointPayload>;
  isPendingSaveEmissionPoint: boolean;
}

export const useCreateEmissionPoint = (): IEmissionPointSaveProps => {
  const router = useIonRouter();
  const useFormEmissionPoint = useForm<IEmissionPointPayload>();

  const { mutateAsync: mutateSaveEmissionPoint, isPending: isPendingSaveEmissionPoint } =
    useMutationSaveEmissionPoint({});

  const handleSubmitCreateEmissionPoints = async () => {
    const formData: IEmissionPointPayload = useFormEmissionPoint?.getValues();
    const emissionPointData = await mutateSaveEmissionPoint({
      payload: {
        code: formData?.code,
        establishmentId: formData?.establishmentId,
      },
      serviceOptions: {
        showAlertMessage: true,
      },
    });
    if (emissionPointData?.data?.emissionPointId) {
      router.push(`/admin/emission-point/edit/${emissionPointData?.data?.emissionPointId}`);
    }
  };

  const onSubmitCreateEmissionPoints = useFormEmissionPoint.handleSubmit(
    handleSubmitCreateEmissionPoints,
  );

  return {
    onSubmitCreateEmissionPoints,
    useFormEmissionPoint,
    isPendingSaveEmissionPoint,
  };
};
