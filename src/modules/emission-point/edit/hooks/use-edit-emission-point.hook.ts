import {
  IEmissionPointPayload,
  IEmissionPointProps,
} from '@core/emission-point/emissionpoint.interface.domain';
import {
  useMutationPatchEmissionPoint,
  useQueryFindEmissionPointById,
} from '@core/emission-point/use-queries.hook.application';
import { IEstablishmentProps } from '@core/establishment/establishment.interface.domain';
import { useQueryGetAllEstablishmentsByTransmitterId } from '@core/establishment/use-queries.hook.application';
import { useEffect, useMemo, useState } from 'react';
import { useForm, UseFormReturn } from 'react-hook-form';
import { useParams } from 'react-router';

export interface IEmissionPointEditProps {
  emissionPointData: IEmissionPointProps | undefined;
  useFormEditEmissionPoint: UseFormReturn<IEmissionPointPayload>;
  isLoading: boolean;
  allEstablishments: IEstablishmentProps[] | undefined;
  onSubmitEditEmissionPoints: () => void;
}

export const useEditEmissionPoint = (): IEmissionPointEditProps => {
  const params = useParams<{id: string}>();
  const useFormEditEmissionPoint = useForm<IEmissionPointPayload>();
  const [loadingUpdateForm, setLoadingUpdateForm] = useState(true);

  const { data: emissionPointData, isPending: isPendingEmissionPointData } =
    useQueryFindEmissionPointById({ payload: { id: String(params?.id) } });
  const { mutate: mutateUpdateEmissionPoint, isPending: isPendingUpdateEmissionPoint } =
    useMutationPatchEmissionPoint({});
  const { data: allEstablishments, isPending: isPendingAllEstablishments } =
    useQueryGetAllEstablishmentsByTransmitterId({
      payload: { transmitterId: '6' },
      serviceOptions: { showAlertMessage: false },
    });

  const handleSubmitUpdateEmissionPoints = async () => {
    const formData: IEmissionPointPayload = useFormEditEmissionPoint?.getValues();
    mutateUpdateEmissionPoint({
      payload: {
        code: formData?.code,
        establishmentId: formData?.establishmentId,
      },
      serviceOptions: {
        showAlertMessage: true,
      },
    });
  };

  const onSubmitEditEmissionPoints = useFormEditEmissionPoint.handleSubmit(
    handleSubmitUpdateEmissionPoints,
  );

  const isLoading = useMemo(() => {
    return (
      isPendingEmissionPointData ||
      isPendingUpdateEmissionPoint ||
      loadingUpdateForm ||
      isPendingAllEstablishments
    );
  }, [
    isPendingEmissionPointData,
    isPendingUpdateEmissionPoint,
    loadingUpdateForm,
    isPendingAllEstablishments,
  ]);

  useEffect(() => {
    setLoadingUpdateForm(true);
    useFormEditEmissionPoint.reset({
      code: emissionPointData?.code,
      establishmentId: emissionPointData?.establishmentId,
      emissionPointId: emissionPointData?.emissionPointId,
    });
    setTimeout(() => {
      setLoadingUpdateForm(false);
    });
  }, [emissionPointData]);

  return {
    emissionPointData,
    useFormEditEmissionPoint,
    allEstablishments,
    isLoading,
    onSubmitEditEmissionPoints,
  };
};
