import { CatalogTypeCodes } from "@constants/catalogs-type/catalogs-type.constant";
import { useAppState } from "@contexts/app-state.context";
import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import { useQueryGetCatalogueByCode } from "@core/catalog-value/use-queries.hook.application";
import {
  IClientPayloadProps,
  IClientValueProps,
} from "@core/client/client-value.interface.domain";
import {
  useMutationFindClientById,
  useMutationPatchClient,
} from "@core/client/use-queries.hook.application";
import { ITransmitterUserProps } from "@core/transmitter-user/transmitter-user.interface.domain";
import { useQueryFindAllTransmitterByUserId } from "@core/transmitter-user/use-queries.hook.application";
import { zodResolver } from "@hookform/resolvers/zod";
import { IClientFormProps } from "@modules/clients/shared/interfaces/client-form.interface";
import { ClientFormSchema } from "@modules/clients/shared/schemas/client-form.schema";
import { useEffect, useMemo, useState } from "react";
import { useForm, UseFormReturn } from "react-hook-form";
import { useParams } from "react-router";

export interface IClientEditProps {
  isLoading: boolean;
  clientData: IClientValueProps | undefined;
  allClientTypes: ICatalogValueProps[] | undefined;
  allIdentificationTypes: ICatalogValueProps[] | undefined;
  allTransmitterByUserId: ITransmitterUserProps[] | undefined;
  useFormEditClient: UseFormReturn<IClientFormProps>;
  onSubmitEditClients: () => void;
}

export const useEditClient = (): IClientEditProps => {
  const params = useParams<{ id: string }>();
  const { userData } = useAppState();
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [loadingUpdateForm, setLoadingUpdateForm] = useState(true);

  const useFormEditClient = useForm<IClientFormProps>({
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

  const {
    data: clientData,
    mutateAsync: mutateAsyncFindClientById,
    isPending: isPendingFindClientById,
  } = useMutationFindClientById({});

  const { mutate: mutateUpdateClient, isPending: isPendingUpdateClient } =
    useMutationPatchClient({});

  const loadInitData = async () => {
    setIsInitialLoading(true);

    const clientDataResponse = await mutateAsyncFindClientById({
      payload: {
        clientId: params.id,
      },
      serviceOptions: {
        showAlertMessage: false,
      },
    });

    if (clientDataResponse) {
      const formClientData: IClientFormProps = {
        transmitterId: clientDataResponse.transmitterId,
        clientTypeCode: clientDataResponse.clientType.code,
        identificationTypeCode: clientDataResponse.identificationType.code,
        identificationNumber: clientDataResponse.identityNumber,
        fullName: clientDataResponse.name,
        email: clientDataResponse.contact[0].email,
        mobilePhone: clientDataResponse.contact[0].mobilePhone,
        completeAddress: clientDataResponse.contact[0].location.completeAddress,
        status: clientDataResponse.status,
      };

      await resetFormData(formClientData);
    }
    setIsInitialLoading(false);
  };

  const resetFormData = async (_clientData: IClientFormProps) => {
    setLoadingUpdateForm(true);
    useFormEditClient.reset({
      transmitterId: _clientData.transmitterId,
      clientTypeCode: _clientData.clientTypeCode,
      identificationTypeCode: _clientData.identificationTypeCode,
      identificationNumber: _clientData.identificationNumber,
      fullName: _clientData.fullName,
      email: _clientData.email,
      mobilePhone: _clientData.mobilePhone,
      completeAddress: _clientData.completeAddress,
    });
    setTimeout(() => {
      setLoadingUpdateForm(false);
    });
  };

  const handleSubmitUpdateClients = async () => {
    const formData: IClientFormProps = useFormEditClient?.getValues();
    const updateCliendData: IClientPayloadProps = {
      id: clientData?.clientId,
      transmitterId: Number(clientData?.transmitterId),
      clientTypeCode: formData?.clientTypeCode || "",
      identificationTypeCode: formData?.identificationTypeCode || "",
      identityNumber: formData?.identificationNumber || "",
      name: formData?.fullName || "",
      email: formData?.email || "",
      mobilePhone: formData?.mobilePhone || "",
      completeAddress: formData?.completeAddress || "",
    };

    mutateUpdateClient({
      payload: updateCliendData,
      serviceOptions: {
        showAlertMessage: true,
      },
    });
  };

  const onSubmitEditClients = useFormEditClient.handleSubmit(
    handleSubmitUpdateClients
  );

  const isLoading = useMemo(() => {
    return (
      isInitialLoading ||
      isPendingFindClientById ||
      isPendingUpdateClient ||
      loadingUpdateForm ||
      isPendingAllIdentificationTypes ||
      isPendingAllClientTypes ||
      isPendingAllTransmitterByUserId
    );
  }, [
    isInitialLoading,
    isPendingFindClientById,
    isPendingUpdateClient,
    loadingUpdateForm,
    isPendingAllIdentificationTypes,
    isPendingAllClientTypes,
    isPendingAllTransmitterByUserId,
  ]);

  useEffect(() => {
    if (params?.id != null && params?.id != undefined && params?.id != "") {
      loadInitData();
    }
  }, []);

  return {
    clientData,
    allTransmitterByUserId,
    allClientTypes,
    allIdentificationTypes,
    useFormEditClient,
    isLoading,
    onSubmitEditClients,
  };
};
