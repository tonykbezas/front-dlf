import { CatalogTypeCodes } from "@constants/catalogs-type/catalogs-type.constant";
import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import { useQueryGetCatalogueByCode } from "@core/catalog-value/use-queries.hook.application";
import {
  IClientPayloadProps,
  IClientValueProps,
} from "@core/client/client-value.interface.domain";
import {
  useMutationPatchClient,
  useQueryFindClientById,
} from "@core/client/use-queries.hook.application";
import { useEffect, useMemo, useState } from "react";
import { useForm, UseFormReturn } from "react-hook-form";
import { useParams } from "react-router";

export interface IClientFormProps {
  clientTypeCode: string | undefined;
  identificationTypeCode: string | undefined;
  identificationNumber: string | undefined;
  fullName: string | undefined;
  email: string | undefined;
  mobilePhone: string | undefined;
  completeAddress: string | undefined;
}

export const defaultCLientFormValues: IClientFormProps = {
  clientTypeCode: "",
  identificationTypeCode: "",
  fullName: "",
  identificationNumber: "",
  email: "",
  mobilePhone: "",
  completeAddress: "",
};

export interface IClientEditProps {
  clientData: IClientValueProps | undefined;
  allClientTypes: ICatalogValueProps[] | undefined;
  allIdentificationTypes: ICatalogValueProps[] | undefined;
  useFormEditClient: UseFormReturn<IClientFormProps>;
  isLoading: boolean;
  onSubmitEditClients: () => void;
}

export const useEditClient = (): IClientEditProps => {
  const params = useParams<{ id: string }>();
  const useFormEditClient = useForm<IClientFormProps>();
  const [loadingUpdateForm, setLoadingUpdateForm] = useState(true);

  const { data: clientData, isPending: isPendingClientData } =
    useQueryFindClientById({
      payload: { id: String(params?.id) },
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

  const { mutate: mutateUpdateClient, isPending: isPendingUpdateClient } =
    useMutationPatchClient({
      onSuccess: (data: IClientValueProps | undefined) => {
        resetFormData(data);
      },
    });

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
    // console.log({ updateCliendData });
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
  const resetFormData = (_clientData: IClientValueProps | undefined) => {
    setLoadingUpdateForm(true);
    useFormEditClient.reset({
      clientTypeCode: _clientData?.clientType?.code,
      identificationTypeCode: _clientData?.identificationType?.code,
      identificationNumber: _clientData?.identityNumber,
      fullName: _clientData?.name,
      email: _clientData?.contact[0].email,
      mobilePhone: _clientData?.contact[0].mobilePhone,
      completeAddress: _clientData?.contact[0].location?.completeAddress,
    });
    setTimeout(() => {
      setLoadingUpdateForm(false);
    });
  };
  const isLoading = useMemo(() => {
    return (
      isPendingClientData ||
      isPendingUpdateClient ||
      loadingUpdateForm ||
      isPendingAllIdentificationTypes ||
      isPendingAllClientTypes
    );
  }, [
    isPendingClientData,
    isPendingUpdateClient,
    loadingUpdateForm,
    isPendingAllIdentificationTypes,
    isPendingAllClientTypes,
  ]);

  useEffect(() => {
    resetFormData(clientData);
  }, [clientData]);

  return {
    clientData,
    allClientTypes,
    allIdentificationTypes,
    useFormEditClient,
    isLoading,
    onSubmitEditClients,
  };
};
