import { useAppState } from "@contexts/app-state.context";
import { useMutationSaveEmissionPoint } from "@core/emission-point/use-queries.hook.application";
import { IEstablishmentProps } from "@core/establishment/establishment.interface.domain";
import { useMutationFindAllEstablishmentsByTransmitterId } from "@core/establishment/use-queries.hook.application";
import { useMemo } from "react";
import { useForm, UseFormReturn } from "react-hook-form";
import { IEmissionPointFormProps } from "../../shared/interfaces/emission-point-form.interface";
import { useIonRouter } from "@ionic/react";
import { useQueryFindAllTransmitterByUserId } from "@core/transmitter-user/use-queries.hook.application";
import { ITransmitterUserProps } from "@core/transmitter-user/transmitter-user.interface.domain";
import { zodResolver } from "@hookform/resolvers/zod";
import { EmissionPointFormSchema } from "@modules/emission-point/shared/schemas/emission-point-form.schema";

export interface IEmissionPointSaveProps {
  isLoading: boolean;
  allEstablishmentByTransmitterId: IEstablishmentProps[] | undefined;
  useFormEmissionPoint: UseFormReturn<IEmissionPointFormProps>;
  allTransmittersByUserId: ITransmitterUserProps[] | undefined;
  findEstablishmentByTransmitterSelected: (
    transmitterId: string
  ) => Promise<void>;
  onSubmitCreateEmissionPoints: () => void;
}

export const useCreateEmissionPoint = (): IEmissionPointSaveProps => {
  const router = useIonRouter();
  const { userData } = useAppState();
  const useFormEmissionPoint = useForm<IEmissionPointFormProps>({
    defaultValues: {},
    resolver: zodResolver(EmissionPointFormSchema),
  });

  const {
    data: allTransmittersByUserId,
    isPending: isPendingAllTransmitterByUserId,
  } = useQueryFindAllTransmitterByUserId({
    payload: {
      userId: userData?.userId,
    },
  });

  const {
    data: allEstablishmentByTransmitterId,
    isPending: isPendingAllEstablishmentData,
    mutate: findAllEstablishmentsByTransmitterId,
  } = useMutationFindAllEstablishmentsByTransmitterId({});

  const {
    mutateAsync: mutateSaveEmissionPoint,
    isPending: isPendingSaveEmissionPoint,
  } = useMutationSaveEmissionPoint({});

  const findEstablishmentByTransmitterSelected = async (
    transmitterId: string
  ) => {
    console.log({ transmitterId });
    findAllEstablishmentsByTransmitterId({
      payload: {
        transmitterId: transmitterId,
      },
      serviceOptions: {
        showAlertMessage: false,
      },
    });
  };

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
    handleSubmitCreateEmissionPoints
  );

  const isLoading = useMemo(() => {
    return (
      isPendingSaveEmissionPoint ||
      isPendingAllEstablishmentData ||
      isPendingAllTransmitterByUserId
    );
  }, [
    isPendingSaveEmissionPoint,
    isPendingAllEstablishmentData,
    isPendingAllTransmitterByUserId,
  ]);

  return {
    isLoading,
    allEstablishmentByTransmitterId,
    allTransmittersByUserId,
    useFormEmissionPoint,
    findEstablishmentByTransmitterSelected,
    onSubmitCreateEmissionPoints,
  };
};
