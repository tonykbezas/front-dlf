import { CatalogTypeCodes } from "@constants/catalogs-type/catalogs-type.constant";
import { useAppState } from "@contexts/app-state.context";
import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import { useQueryGetCatalogueByCode } from "@core/catalog-value/use-queries.hook.application";
import {
  useMutationFindEstablishmentById,
  useMutationPatchEstablishment,
  useQueryFindEstablishmentById,
} from "@core/establishment/use-queries.hook.application";
import { ITransmitterUserProps } from "@core/transmitter-user/transmitter-user.interface.domain";
import { useQueryFindAllTransmitterByUserId } from "@core/transmitter-user/use-queries.hook.application";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useMemo, useState } from "react";
import { useForm, UseFormReturn } from "react-hook-form";
import { IEstablishmentFormProps } from "@modules/establishments/shared/interfaces/establishment-form.interface";
import { EstablishmentFormSchema } from "@modules/establishments/shared/schemas/establishment-form.schema";
import { useParams } from "react-router";
import { useMutationFindEmissionPointByEstablishmentId } from "@core/emission-point/use-queries.hook.application";

export interface IEstablishmentSaveProps {
  isLoading: boolean;
  useFormEstablishment: UseFormReturn<IEstablishmentFormProps>;
  allEstablishmentTypes: ICatalogValueProps[] | undefined;
  allTransmitterByUserId: ITransmitterUserProps[] | undefined;
  loadingUpdateForm: boolean;
  onSubmitUpdateEstablishment: (e?: React.BaseSyntheticEvent) => Promise<void>;
}

const defaulEstablishmentData: IEstablishmentFormProps = {
  code: "",
  establishmentTypeCode: "",
  mainStreet: "",
  name: "",
  transmitterId: "",
  houseNumber: "",
  secondaryStreet: "",
  urlWeb: "",
};

export const useEditEstablishment = (): IEstablishmentSaveProps => {
  const params = useParams<{ id: string }>();
  const [loadingUpdateForm, setLoadingUpdateForm] = useState(false);
  const { userData } = useAppState();

  const useFormEstablishment = useForm<IEstablishmentFormProps>({
    defaultValues: {},
    resolver: zodResolver(EstablishmentFormSchema),
  });

  const {
    data: allEstablishmentTypes,
    isPending: isPendingallEstablishmentTypes,
  } = useQueryGetCatalogueByCode({
    payload: { catalogTypeCode: CatalogTypeCodes.ESTABLISHMENT_TYPE_CODE },
  });

  const {
    data: allTransmitterByUserId,
    isPending: isPendingAllTransmitterByUserId,
  } = useQueryFindAllTransmitterByUserId({
    payload: {
      // userId: userData?.userId,
      userId: "7", //7 es id de transmitter actualizar api
    },
  });

  const {
    mutate: mutateUpdateEstablishment,
    isPending: isPendingEditEstablishment,
  } = useMutationPatchEstablishment(params.id, {});

  const {
    mutateAsync: findAsyncEstablishment,
    isPending: isPendingfindAsyncEstablishment,
  } = useMutationFindEstablishmentById({});

  const loadInitData = async () => {
    const findEstablishmentDataResponse = await findAsyncEstablishment({
      payload: {
        establishmentId: params.id,
      },
    });
    if (findEstablishmentDataResponse) {
      await resetFormData({
        code: findEstablishmentDataResponse.code,
        establishmentTypeCode:
          findEstablishmentDataResponse?.establishmentType.code,
        mainStreet: findEstablishmentDataResponse.location?.mainStreet,
        name: findEstablishmentDataResponse.name,
        transmitterId: findEstablishmentDataResponse.transmitterId,
        houseNumber: findEstablishmentDataResponse.location?.houseNumber,
        secondaryStreet:
          findEstablishmentDataResponse.location?.secondaryStreet,
        urlWeb: findEstablishmentDataResponse.urlWeb,
      });
    }
  };

  const handleSubmitUpdateEstablishment = (
    formData: IEstablishmentFormProps
  ) => {
    mutateUpdateEstablishment({
      payload: {
        transmitterId: formData.transmitterId,
        establishmentTypeCode: formData.establishmentTypeCode,
        code: formData.code,
        name: formData.name,
        mainStreet: formData.mainStreet,
        secondaryStreet: formData.secondaryStreet,
        houseNumber: formData.houseNumber,
        urlWeb: formData.urlWeb,
      },
      serviceOptions: {
        showAlertMessage: true,
      },
    });
  };

  const onSubmitUpdateEstablishment = useFormEstablishment.handleSubmit(
    handleSubmitUpdateEstablishment
  );

  const resetFormData = async (_establishmentData: IEstablishmentFormProps) => {
    setLoadingUpdateForm(true);

    useFormEstablishment.reset({
      code: _establishmentData.code,
      establishmentTypeCode: _establishmentData.establishmentTypeCode,
      mainStreet: _establishmentData.mainStreet,
      name: _establishmentData.name,
      transmitterId: _establishmentData.transmitterId,
      houseNumber: _establishmentData.houseNumber,
      secondaryStreet: _establishmentData.secondaryStreet,
      urlWeb: _establishmentData.urlWeb,
    });
    setTimeout(() => {
      setLoadingUpdateForm(false);
    });
  };

  const isLoading = useMemo(() => {
    return (
      isPendingEditEstablishment ||
      isPendingallEstablishmentTypes ||
      isPendingAllTransmitterByUserId ||
      isPendingfindAsyncEstablishment ||
      loadingUpdateForm
    );
  }, [
    isPendingEditEstablishment,
    isPendingallEstablishmentTypes,
    isPendingAllTransmitterByUserId,
    isPendingfindAsyncEstablishment,
    loadingUpdateForm,
  ]);

  useEffect(() => {
    if (params?.id != null && params?.id != undefined && params?.id != "") {
      loadInitData();
    }
  }, []);

  return {
    isLoading,
    loadingUpdateForm,
    useFormEstablishment,
    allTransmitterByUserId,
    allEstablishmentTypes,
    onSubmitUpdateEstablishment,
  };
};
