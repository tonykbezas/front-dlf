import { IEmissionPointProps } from "@core/emission-point/emission-point.interface.domain";
import {
  useMutationPatchEmissionPoint,
  useQueryFindEmissionPointById,
} from "@core/emission-point/use-queries.hook.application";
import { IEstablishmentProps } from "@core/establishment/establishment.interface.domain";
import { useMutationFindAllEstablishmentsByTransmitterId } from "@core/establishment/use-queries.hook.application";
import {
  useMutationFindAllSecuentialsByEmissionPointId,
  useMutationPatchSecuentialEmissionPoint,
  useMutationSaveSecuentialEmissionPoint,
} from "@core/secuential-emission-point/use-queries.hook.application";
import { Dispatch, SetStateAction, useEffect, useMemo, useState } from "react";
import { useForm, UseFormReturn } from "react-hook-form";
import { ISecuencialFormProps } from "../interface/secuencial-form.interface";
import {
  ISecuentialEmissionPointPayloadProps,
  ISecuentialEmissionPointProps,
} from "@core/secuential-emission-point/secuential-emission-point.interface.domain";
import { useQueryGetCatalogueByCode } from "@core/catalog-value/use-queries.hook.application";
import { CatalogTypeCodes } from "@constants/catalogs-type/catalogs-type.constant";
import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import { IEmissionPointFormProps } from "@modules/emission-point/shared/interfaces/emission-point-form.interface";
import { useParams } from "react-router";

export interface IEmissionPointEditProps {
  emissionPointData: IEmissionPointProps | undefined;
  useFormEditEmissionPoint: UseFormReturn<IEmissionPointFormProps>;
  useFormSecuencial: UseFormReturn<ISecuencialFormProps>;
  allSecuentialsByEmissionPointId: ISecuentialEmissionPointProps[] | undefined;
  allEstablishmentByTransmitterId: IEstablishmentProps[] | undefined;
  allElectronicDocumentTypes: ICatalogValueProps[] | undefined;
  isLoading: boolean;
  isPendingAllSecuentialsByEmissionPointId: boolean;
  isSavingSecuencialData: boolean;
  openSecuencialForm: boolean;
  setOpenSecuencialForm: Dispatch<SetStateAction<boolean>>;
  onSubmitEditEmissionPoints: (e?: React.BaseSyntheticEvent) => Promise<void>;
  onSubmitSaveEmissionPointsSecuencial: (e?: React.BaseSyntheticEvent) => Promise<void>;
}

export const useEditEmissionPoint = (): IEmissionPointEditProps => {
  // const params = useParams();

  const params = useParams<{ id: string }>();
  const useFormEditEmissionPoint = useForm<IEmissionPointFormProps>();
  const useFormSecuencial = useForm<ISecuencialFormProps>();
  const [loadingUpdateForm, setLoadingUpdateForm] = useState(true);
  const [openSecuencialForm, setOpenSecuencialForm] = useState(false);

  const { data: emissionPointData, isPending: isPendingEmissionPointData } =
    useQueryFindEmissionPointById({ payload: { id: String(params?.id) } });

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
    data: allEstablishmentByTransmitterId,
    isPending: isPendingAllEstablishmentData,
    mutateAsync: findAsyncAllEstablishmentsByTransmitterId,
  } = useMutationFindAllEstablishmentsByTransmitterId({});

  const {
    data: allSecuentialsByEmissionPointId,
    isPending: isPendingAllSecuentialsByEmissionPointId,
    mutateAsync: asyncFindAllSecuentialsByEmissionPointId,
  } = useMutationFindAllSecuentialsByEmissionPointId({});

  const {
    mutate: mutateUpdateEmissionPoint,
    isPending: isPendingUpdateEmissionPoint,
  } = useMutationPatchEmissionPoint({});

  const {
    mutateAsync: asyncCreateSecuentialEmissionPoint,
    isPending: isPendingCreateSecuentialEmissionPoint,
  } = useMutationSaveSecuentialEmissionPoint({});

  const {
    mutateAsync: asyncUpdateSecuentialEmissionPoint,
    isPending: isPendingUpdateSecuentialEmissionPoint,
  } = useMutationPatchSecuentialEmissionPoint({});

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

  const handleSubmitSaveEmissionPointsSecuencial = async () => {
    const formData: ISecuencialFormProps = useFormSecuencial?.getValues();

    if (!emissionPointData?.emissionPointId) {
      return;
    }
    const payload: ISecuentialEmissionPointPayloadProps = {
      ...formData,
      emissionPointId: Number(emissionPointData.emissionPointId),
    };

    try {
      if (formData?.secuentialEmissionPointId) {
        await asyncUpdateSecuentialEmissionPoint({
          payload: payload,
          serviceOptions: {
            showAlertMessage: true,
          },
        });
      } else {
        await asyncCreateSecuentialEmissionPoint({
          payload: payload,
          serviceOptions: {
            showAlertMessage: true,
          },
        });
      }

      setOpenSecuencialForm(false);
      await asyncFindAllSecuentialsByEmissionPointId({
        payload: {
          emissionPointId: emissionPointData.emissionPointId,
        },
      });
    } catch (error) {}
  };

  const onSubmitSaveEmissionPointsSecuencial = useFormEditEmissionPoint.handleSubmit(
    handleSubmitSaveEmissionPointsSecuencial
  );

  const loadInitData = async (emissionPointData: IEmissionPointProps) => {
    setLoadingUpdateForm(true);

    await findAsyncAllEstablishmentsByTransmitterId({
      payload: {
        // transmitterId: emissionPointData?.establishment?.transmitterId,
        transmitterId: "6",
      },
    });
    useFormEditEmissionPoint.reset({
      code: emissionPointData?.code,
      establishmentId: emissionPointData?.establishmentId,
      emissionPointId: emissionPointData?.emissionPointId,
    });
    setTimeout(() => {
      setLoadingUpdateForm(false);
    });

    await asyncFindAllSecuentialsByEmissionPointId({
      payload: {
        emissionPointId: emissionPointData.emissionPointId,
      },
    });
  };

  const isLoading = useMemo(() => {
    return (
      isPendingEmissionPointData ||
      isPendingUpdateEmissionPoint ||
      loadingUpdateForm ||
      isPendingAllEstablishmentData ||
      isPendingAllElectronicDocumentTypes
    );
  }, [
    isPendingEmissionPointData,
    isPendingUpdateEmissionPoint,
    loadingUpdateForm,
    isPendingAllEstablishmentData,
    isPendingAllElectronicDocumentTypes,
  ]);

  const isSavingSecuencialData = useMemo(() => {
    return (
      isPendingCreateSecuentialEmissionPoint ||
      isPendingUpdateSecuentialEmissionPoint
    );
  }, [
    isPendingCreateSecuentialEmissionPoint,
    isPendingUpdateSecuentialEmissionPoint,
  ]);

  useEffect(() => {
    if (emissionPointData) {
      loadInitData(emissionPointData);
    }
  }, [emissionPointData]);

  return {
    allElectronicDocumentTypes,
    emissionPointData,
    useFormEditEmissionPoint,
    useFormSecuencial,
    allSecuentialsByEmissionPointId,
    allEstablishmentByTransmitterId,
    isLoading,
    isPendingAllSecuentialsByEmissionPointId,
    isSavingSecuencialData,
    openSecuencialForm,
    setOpenSecuencialForm,
    onSubmitEditEmissionPoints,
    onSubmitSaveEmissionPointsSecuencial,
  };
};
