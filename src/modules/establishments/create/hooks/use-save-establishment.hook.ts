import { CatalogTypeCodes } from "@constants/catalogs-type/catalogs-type.constant";
import { useAppState } from "@contexts/app-state.context";
import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import { useQueryGetCatalogueByCode } from "@core/catalog-value/use-queries.hook.application";
import { useMutationSaveEstablishment } from "@core/establishment/use-queries.hook.application";
import { ITransmitterUserProps } from "@core/transmitter-user/transmitter-user.interface.domain";
import { useQueryFindAllTransmitterByUserId } from "@core/transmitter-user/use-queries.hook.application";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo } from "react";
import { useForm, UseFormReturn } from "react-hook-form";
import { IEstablishmentFormProps } from "@modules/establishments/shared/interfaces/establishment-form.interface";
import { EstablishmentFormSchema } from "@modules/establishments/shared/schemas/establishment-form.schema";

export interface IEstablishmentSaveProps {
  isLoading: boolean;
  useFormEstablishment: UseFormReturn<IEstablishmentFormProps>;
  allEstablishmentTypes: ICatalogValueProps[] | undefined;
  allTransmitterByUserId: ITransmitterUserProps[] | undefined;
  onSubmitSaveEstablishment: (e?: React.BaseSyntheticEvent) => Promise<void>;
}

const defaulEstablishmentData: IEstablishmentFormProps = {
  code: '',
  establishmentTypeCode: '',
  mainStreet: '',
  name: '',
  transmitterId: '',
  houseNumber: '',
  secondaryStreet: '',
  urlWeb: ''
}

export const useEstablishment = (): IEstablishmentSaveProps => {
  const { userData } = useAppState();
  const useFormEstablishment = useForm<IEstablishmentFormProps>({
    defaultValues: {

    },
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
      userId: "7",
    },
  });

  const {
    mutate: mutateSaveEstablishment,
    isPending: isPendingSaveEstablishment,
  } = useMutationSaveEstablishment({});

  const handleSubmitSaveEstablishment = async (
    formData: IEstablishmentFormProps
  ) => {
    console.log({ formData });

    // mutateSaveEstablishment({
    //   payload: {
    //     transmitterId: formData.transmitterId,
    //     establishmentTypeCode: formData.establishmentTypeCode,
    //     code: formData.code,
    //     name: formData.name,
    //     mainStreet: formData.mainStreet,
    //     secondaryStreet: formData.secondaryStreet,
    //     houseNumber: formData.houseNumber,
    //     urlWeb: formData.urlWeb,
    //   },
    //   serviceOptions: {
    //     showAlertMessage: true,
    //   },
    // });
  };

  const onSubmitSaveEstablishment = useFormEstablishment.handleSubmit(
    handleSubmitSaveEstablishment
  );

  const isLoading = useMemo(() => {
    return (
      isPendingSaveEstablishment ||
      isPendingallEstablishmentTypes ||
      isPendingAllTransmitterByUserId
    );
  }, [
    isPendingSaveEstablishment,
    isPendingallEstablishmentTypes,
    isPendingAllTransmitterByUserId,
  ]);

  return {
    isLoading,
    useFormEstablishment,
    allTransmitterByUserId,
    allEstablishmentTypes,
    onSubmitSaveEstablishment,
  };
};
