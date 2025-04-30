import { IEmissionPointProps } from "@core/emission-point/emission-point.interface.domain";
import {
  useMutationFindEmissionPointById,
  useMutationPatchEmissionPoint,
} from "@core/emission-point/use-queries.hook.application";
import { IEstablishmentProps } from "@core/establishment/establishment.interface.domain";
import { useMutationFindAllEstablishmentsByTransmitterId } from "@core/establishment/use-queries.hook.application";
import { Dispatch, SetStateAction, useEffect, useMemo, useState } from "react";
import { useForm, UseFormReturn } from "react-hook-form";
import { useQueryGetCatalogueByCode } from "@core/catalog-value/use-queries.hook.application";
import { CatalogTypeCodes } from "@constants/catalogs-type/catalogs-type.constant";
import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import { IEmissionPointFormProps } from "@modules/emission-point/shared/interfaces/emission-point-form.interface";
import { useParams } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { EmissionPointFormSchema } from "@modules/emission-point/shared/schemas/emission-point-form.schema";
import { useMutationFindAllTransmitterByUserId } from "@core/transmitter-user/use-queries.hook.application";
import { useAppState } from "@contexts/app-state.context";
import { ITransmitterUserProps } from "@core/transmitter-user/transmitter-user.interface.domain";
import { ISequentialFormProps } from "../interface/sequential-form.interface";
import {
  ISequentialEmissionPointPayloadProps,
  ISequentialEmissionPointProps,
} from "@core/sequential-emission-point/sequential-emission-point.interface.domain";
import {
  useMutationFindAllSequentialByEmissionPointId,
  useMutationPatchSequentialEmissionPoint,
  useMutationSaveSequentialEmissionPoint,
} from "@core/sequential-emission-point/use-queries.hook.application";
import { SequentialFormSchema } from "@modules/emission-point/shared/schemas/sequential-form.schema";

export interface IEmissionPointEditProps {
  emissionPointData: IEmissionPointProps | undefined;
  useFormEditEmissionPoint: UseFormReturn<IEmissionPointFormProps>;
  useFormSequential: UseFormReturn<ISequentialFormProps>;
  allSequentialByEmissionPointId: ISequentialEmissionPointProps[] | undefined;
  allEstablishmentByTransmitterId: IEstablishmentProps[] | undefined;
  allElectronicDocumentTypes: ICatalogValueProps[] | undefined;
  isLoading: boolean;
  isPendingAllSequentialByEmissionPointId: boolean;
  isSavingSequentialData: boolean;
  openSequentialForm: boolean;
  allTransmittersByUserId: ITransmitterUserProps[] | undefined;
  setOpenSequentialForm: Dispatch<SetStateAction<boolean>>;
  onSubmitEditEmissionPoints: (e?: React.BaseSyntheticEvent) => Promise<void>;
  onSubmitSaveEmissionPointsSequential: (
    e?: React.BaseSyntheticEvent
  ) => Promise<void>;
  findEstablishmentByTransmitterSelected: (
    transmitterId: string
  ) => Promise<void>;
}

export const useEditEmissionPoint = (): IEmissionPointEditProps => {
  const params = useParams<{ id: string }>();
  const { userData } = useAppState();
  const [loadingUpdateForm, setLoadingUpdateForm] = useState(true);
  const [openSequentialForm, setOpenSequentialForm] = useState(false);
  const useFormEditEmissionPoint = useForm<IEmissionPointFormProps>({});
  const useFormSequential = useForm<ISequentialFormProps>({
    defaultValues: {},
    resolver: zodResolver(SequentialFormSchema),
  });

  const {
    data: allElectronicDocumentTypes,
    isPending: isPendingAllElectronicDocumentTypes,
  } = useQueryGetCatalogueByCode({
    queryKey: "electronicDocumentTypesQuery",
    payload: {
      catalogTypeCode: CatalogTypeCodes.ELECTRONIC_DOCUMENT_TYPE_CODE,
    },
    serviceOptions: {
      showAlertMessage: false,
    },
  });

  const {
    data: allTransmittersByUserId,
    isPending: isPendingAllTransmitterByUserId,
    mutateAsync: findAsyncAllTransmitterByUserId,
  } = useMutationFindAllTransmitterByUserId({});

  const {
    data: emissionPointData,
    isPending: isPendingEmissionPointData,
    mutateAsync: findAsyncEmissionPointById,
  } = useMutationFindEmissionPointById({});

  const {
    data: allEstablishmentByTransmitterId,
    isPending: isPendingAllEstablishmentData,
    mutateAsync: findAsyncAllEstablishmentsByTransmitterId,
    mutate: findAllEstablishmentsByTransmitterId,
  } = useMutationFindAllEstablishmentsByTransmitterId({});

  const {
    data: allSequentialByEmissionPointId,
    isPending: isPendingAllSequentialByEmissionPointId,
    mutateAsync: asyncFindAllSequentialByEmissionPointId,
  } = useMutationFindAllSequentialByEmissionPointId({});

  const {
    mutate: mutateUpdateEmissionPoint,
    isPending: isPendingUpdateEmissionPoint,
  } = useMutationPatchEmissionPoint({});

  const {
    mutateAsync: asyncCreateSequentialEmissionPoint,
    isPending: isPendingCreateSequentialEmissionPoint,
  } = useMutationSaveSequentialEmissionPoint({});

  const {
    mutateAsync: asyncUpdateSequentialEmissionPoint,
    isPending: isPendingUpdateSequentialEmissionPoint,
  } = useMutationPatchSequentialEmissionPoint({});

  const loadInitData = async () => {
    setLoadingUpdateForm(true);

    const allTransmitters = await findAsyncAllTransmitterByUserId({
      payload: {
        userId: userData?.userId || "",
      },
      serviceOptions: {
        showAlertMessage: false,
      },
    });

    const emissionPointData = await findAsyncEmissionPointById({
      payload: {
        emissionPoint: params.id,
      },
    });

    const transmitterId = allTransmitters?.find(
      (item) =>
        item.transmitter.rucNumber ===
        emissionPointData.establishment?.transmitter?.rucNumber
    )?.transmitterId;

    await findAsyncAllEstablishmentsByTransmitterId({
      payload: {
        transmitterId: transmitterId,
      },
    });
    console.log({ allTransmittersByUserId });

    useFormEditEmissionPoint.reset({
      transmitterId: transmitterId,
      code: emissionPointData?.code,
      establishmentId: emissionPointData?.establishmentId,
      emissionPointId: emissionPointData?.emissionPointId,
    });

    setTimeout(() => {
      setLoadingUpdateForm(false);
    });

    await asyncFindAllSequentialByEmissionPointId({
      payload: {
        emissionPointId: emissionPointData.emissionPointId,
      },
    });
  };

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

  const handleSubmitUpdateEmissionPoints = async () => {
    const formData: IEmissionPointFormProps =
      useFormEditEmissionPoint?.getValues();
    mutateUpdateEmissionPoint({
      payload: {
        code: formData?.code,
        establishmentId: Number(formData?.establishmentId),
      },
      serviceOptions: {
        showAlertMessage: true,
      },
    });
  };

  const onSubmitEditEmissionPoints = useFormEditEmissionPoint.handleSubmit(
    handleSubmitUpdateEmissionPoints
  );

  const handleSubmitSaveEmissionPointsSequential = async () => {
    const formData: ISequentialFormProps = useFormSequential?.getValues();

    if (!emissionPointData?.emissionPointId) {
      return;
    }
    const payload: ISequentialEmissionPointPayloadProps = {
      secuentialEmissionPointId: formData.sequentialEmissionPointId,
      secuential: formData.sequential,
      emissionPointId: Number(emissionPointData.emissionPointId),
      electronicDocumentTypeCode: formData.electronicDocumentTypeCode,
    };

    try {
      if (formData?.sequentialEmissionPointId) {
        await asyncUpdateSequentialEmissionPoint({
          payload: payload,
          serviceOptions: {
            showAlertMessage: true,
          },
        });
      } else {
        await asyncCreateSequentialEmissionPoint({
          payload: payload,
          serviceOptions: {
            showAlertMessage: true,
          },
        });
      }

      setOpenSequentialForm(false);
      await asyncFindAllSequentialByEmissionPointId({
        payload: {
          emissionPointId: emissionPointData.emissionPointId,
        },
      });
    } catch (error) {}
  };

  const onSubmitSaveEmissionPointsSequential = useFormSequential.handleSubmit(
    handleSubmitSaveEmissionPointsSequential
  );

  const isLoading = useMemo(() => {
    return (
      isPendingEmissionPointData ||
      isPendingUpdateEmissionPoint ||
      loadingUpdateForm ||
      isPendingAllEstablishmentData ||
      isPendingAllElectronicDocumentTypes ||
      isPendingAllTransmitterByUserId
    );
  }, [
    isPendingEmissionPointData,
    isPendingUpdateEmissionPoint,
    loadingUpdateForm,
    isPendingAllEstablishmentData,
    isPendingAllElectronicDocumentTypes,
    isPendingAllTransmitterByUserId,
  ]);

  const isSavingSequentialData = useMemo(() => {
    return (
      isPendingCreateSequentialEmissionPoint ||
      isPendingUpdateSequentialEmissionPoint
    );
  }, [
    isPendingCreateSequentialEmissionPoint,
    isPendingUpdateSequentialEmissionPoint,
  ]);

  useEffect(() => {
    loadInitData();
  }, []);

  return {
    allElectronicDocumentTypes,
    emissionPointData,
    useFormEditEmissionPoint,
    useFormSequential,
    allSequentialByEmissionPointId,
    allEstablishmentByTransmitterId,
    isLoading,
    isPendingAllSequentialByEmissionPointId,
    isSavingSequentialData,
    openSequentialForm,
    allTransmittersByUserId,
    setOpenSequentialForm,
    onSubmitEditEmissionPoints,
    onSubmitSaveEmissionPointsSequential,
    findEstablishmentByTransmitterSelected,
  };
};
