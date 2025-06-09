import { CatalogTypeCodes } from "@constants/catalogs-type/catalogs-type.constant";
import { useAppState } from "@contexts/app-state.context";
import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import { useQueryGetCatalogueByCode } from "@core/catalog-value/use-queries.hook.application";
import { IClientPayloadProps } from "@core/client/client-value.interface.domain";
import { useMutationSaveClientValue } from "@core/client/use-queries.hook.application";
import { ITransmitterUserProps } from "@core/transmitter-user/transmitter-user.interface.domain";
import { useQueryFindAllTransmitterByUserId } from "@core/transmitter-user/use-queries.hook.application";
import { zodResolver } from "@hookform/resolvers/zod";
import { IClientFormProps } from "@modules/clients/shared/interfaces/client-form.interface";
import { ClientFormSchema } from "@modules/clients/shared/schemas/client-form.schema";
import { useMemo } from "react";
import { useForm, UseFormReturn } from "react-hook-form";

export const defaultCLientFormValues: IClientFormProps = {
  transmitterId: "",
  clientTypeCode: "",
  identificationTypeCode: "",
  fullName: "",
  identificationNumber: "",
  email: "",
  mobilePhone: "",
  completeAddress: "",
};

export interface IClientSaveProps {
  isLoading: boolean;
  useFormClient: UseFormReturn<IClientFormProps>;
  isPendingSaveClient: boolean;
  allClientTypes: ICatalogValueProps[] | undefined;
  allIdentificationTypes: ICatalogValueProps[] | undefined;
  allTransmitterByUserId: ITransmitterUserProps[] | undefined;
  onSubmitCreateClients: () => void;
}

export const useCreateClient = (): IClientSaveProps => {
  const { userData } = useAppState();
  const useFormClient = useForm<IClientFormProps>({
    defaultValues: {},
    resolver: zodResolver(ClientFormSchema),
  });

  const { data: allClientTypes, isPending: isPendingAllClientTypes } =
    useQueryGetCatalogueByCode({
      payload: { catalogTypeCode: CatalogTypeCodes.CLIENT_TYPE_CODE },
      serviceOptions: { showAlertMessage: false },
    });

  const {
    data: allIdentificationTypes,
    isPending: isPendingAllIdentificationTypes,
  } = useQueryGetCatalogueByCode({
    payload: { catalogTypeCode: CatalogTypeCodes.IDENTIFICATION_TYPE_CODE },
    serviceOptions: { showAlertMessage: false },
  });

  const {
    data: allTransmitterByUserId,
    isPending: isPendingAllTransmitterByUserId,
  } = useQueryFindAllTransmitterByUserId({
    payload: {
      userId: userData?.userId,
    },
  });

  const { mutateAsync: mutateSaveClient, isPending: isPendingSaveClient } =
    useMutationSaveClientValue({});

  const handleSubmitCreateClients = async () => {
    const formData: IClientFormProps = useFormClient.getValues();

    const newCliendData: IClientPayloadProps = {
      transmitterId: Number(formData.transmitterId),
      clientTypeCode: formData.clientTypeCode || "",
      identificationTypeCode: formData.identificationTypeCode || "",
      identityNumber: formData.identificationNumber || "",
      name: formData.fullName || "",
      email: formData.email || "",
      mobilePhone: formData.mobilePhone || "",
      completeAddress: formData.completeAddress || "",
    };

    mutateSaveClient({
      payload: newCliendData,
      serviceOptions: {
        showAlertMessage: true,
      },
    });
  };

  const onSubmitCreateClients = useFormClient.handleSubmit(
    handleSubmitCreateClients
  );

  const isLoading = useMemo(() => {
    return (
      isPendingAllClientTypes ||
      isPendingAllIdentificationTypes ||
      isPendingAllTransmitterByUserId
    );
  }, [
    isPendingAllClientTypes,
    isPendingAllIdentificationTypes,
    isPendingAllTransmitterByUserId,
  ]);

  return {
    isLoading,
    allClientTypes,
    allIdentificationTypes,
    useFormClient,
    isPendingSaveClient,
    allTransmitterByUserId,
    onSubmitCreateClients,
  };
};
