import { CatalogTypeCodes } from "@constants/catalogs-type/catalogs-type.constant";
import { useAppState } from "@contexts/app-state.context";
import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import { useQueryGetCatalogueByCode } from "@core/catalog-value/use-queries.hook.application";
import { IClientValueProps } from "@core/client/client-value.interface.domain";
import { useMutationSearchClientByTextSearch } from "@core/client/use-queries.hook.application";
import { IElectronicDocumentFilterDataPayloadProps } from "@core/electronic-documents/electronic-documents.interface.domain";
import { useMutationFindElectronicDocumentsWithPaginationByFilterData } from "@core/electronic-documents/use-queries.hook.application";
import { IEmissionPointProps } from "@core/emission-point/emission-point.interface.domain";
import { useQueryFindAllEmissionPointByUserId } from "@core/emission-point/use-queries.hook.application";
import { IEstablishmentProps } from "@core/establishment/establishment.interface.domain";
import { useQueryFindAllEstablishmentByUserId } from "@core/establishment/use-queries.hook.application";
import { ITransmitterUserProps } from "@core/transmitter-user/transmitter-user.interface.domain";
import { useQueryFindAllTransmitterByUserId } from "@core/transmitter-user/use-queries.hook.application";
import { ITransmitterProps } from "@core/transmitter/transmitter.interface.domain";
import { format } from "@formkit/tempo";
import { IPaginatedDataProps } from "@interfaces/global.interface";
import { Dispatch, SetStateAction, useEffect, useMemo, useState } from "react";
import { useForm, UseFormReturn } from "react-hook-form";

export interface ITaxDocumentSearchProps {
  taxDocumentsPaginated: IPaginatedDataProps<any[]> | undefined;
  useFormTaxDocumentsFilter: UseFormReturn<any>;

  isLoading: boolean;
  allElectronicDocumentTypes: ICatalogValueProps[] | undefined;

  allTransmitterByUserId: ITransmitterUserProps[] | undefined;
  allEstablishments: IEstablishmentProps[] | undefined;
  allEmissionPoints: IEmissionPointProps[] | undefined;
  allClientesByNameOrIdentification: IClientValueProps[] | undefined;
  isPendingAllClientesByNameOrIdentification: boolean;

  onCleanTaxDocumentsFilter: () => Promise<void>;
  onSubmitTaxDocumentsFilter: (page?: number) => Promise<void>;
  setTransmitterSelected: Dispatch<
    SetStateAction<ITransmitterProps | undefined>
  >;
  setEstablishmentSelected: Dispatch<
    SetStateAction<IEstablishmentProps | undefined>
  >;
  searchClienteByText: (searchClienteByText: string) => void;
}

export const useTaxDocumentsSearch = (): ITaxDocumentSearchProps => {
  const { userData } = useAppState();

  const [transmitterSelected, setTransmitterSelected] = useState<
    ITransmitterProps | undefined
  >();
  const [establishmentSelected, setEstablishmentSelected] = useState<
    IEstablishmentProps | undefined
  >();

  const useFormTaxDocumentsFilter = useForm<{
    typeCode?: string;
    accessKey?: string;
    startEmissionDate?: Date;
    endEmissionDate?: Date;
    transmitterUser?: ITransmitterUserProps;
    establishment?: IEstablishmentProps;
    emissionPoint?: IEmissionPointProps;
    status?: string;
  }>({
    defaultValues: { status: "1" },
  });

  const {
    data: allElectronicDocumentTypes,
    isPending: isPendingAllElectronicDocumentTypes,
  } = useQueryGetCatalogueByCode({
    payload: {
      catalogTypeCode: CatalogTypeCodes.ELECTRONIC_DOCUMENT_TYPE_CODE,
    },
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
    data: allEstablishmentByUserId,
    isPending: isPendingAllEstablishmentByUserId,
  } = useQueryFindAllEstablishmentByUserId({
    payload: {
      userId: userData?.userId,
    },
  });

  const {
    data: allEmisionPointByUserId,
    isPending: isPendingAllEmisionPointByUserId,
  } = useQueryFindAllEmissionPointByUserId({
    payload: {
      userId: userData?.userId,
    },
  });

  const {
    data: allClientesByNameOrIdentification,
    isPending: isPendingAllClientesByNameOrIdentification,
    mutate: findAllClientesByNameOrIdentification,
  } = useMutationSearchClientByTextSearch({});

  const {
    data: taxDocumentsPaginated,
    isPending: isPendingTaxDocumentsPaginated,
    mutateAsync: mutateTaxDocumentsPaginated,
  } = useMutationFindElectronicDocumentsWithPaginationByFilterData({});

  const searchClienteByText = (searchClienteByText: string): void => {
    findAllClientesByNameOrIdentification({
      payload: {
        clientTextSearch: searchClienteByText,
      },
    });
  };

  const onSubmitTaxDocumentsFilter = async (page?: number): Promise<void> => {
    const formData = useFormTaxDocumentsFilter.getValues();

    const filterData: IElectronicDocumentFilterDataPayloadProps = {
      ...(formData?.typeCode && { typeCode: formData.typeCode }),
      ...(formData?.accessKey && { accessKey: formData.accessKey }),
      ...(formData?.startEmissionDate && {
        startEmissionDate: format(
          formData.startEmissionDate,
          "YYYY-MM-DD",
          "en"
        ),
      }),
      ...(formData?.endEmissionDate && {
        endEmissionDate: format(formData.endEmissionDate, "YYYY-MM-DD", "en"),
      }),
      ...(formData?.transmitterUser && {
        transmitterId: formData.transmitterUser.transmitterId,
      }),
      ...(formData?.establishment && {
        establishmentId: formData.establishment.establishmentId,
      }),
      ...(formData?.emissionPoint && {
        emissionPointId: formData.emissionPoint.emissionPointId,
      }),
      ...(formData?.status && { status: formData.status }),
    };

    await mutateTaxDocumentsPaginated({
      payload: {
        filterData: filterData,
        paginationData: { page: page || 1 },
      },
      serviceOptions: {
        showAlertMessage: true,
      },
    });
  };

  const onCleanTaxDocumentsFilter = async (): Promise<void> => {
    useFormTaxDocumentsFilter.reset();
  };

  const allEstablishments = useMemo(
    () =>
      transmitterSelected
        ? (allEstablishmentByUserId || [])?.filter(
            (item) => item.transmitterId === transmitterSelected.transmitterId
          )
        : allEstablishmentByUserId || [],
    [allEstablishmentByUserId, transmitterSelected]
  );

  const allEmissionPoints = useMemo(
    () =>
      establishmentSelected
        ? (allEmisionPointByUserId || [])?.filter(
            (item) =>
              item.establishmentId === establishmentSelected?.establishmentId
          )
        : allEmisionPointByUserId || [],
    [allEmisionPointByUserId, establishmentSelected]
  );

  const isLoading = useMemo(() => {
    return (
      isPendingAllTransmitterByUserId ||
      isPendingAllElectronicDocumentTypes ||
      isPendingAllElectronicDocumentTypes ||
      isPendingAllEmisionPointByUserId ||
      isPendingAllEstablishmentByUserId ||
      isPendingTaxDocumentsPaginated
    );
  }, [
    isPendingAllTransmitterByUserId,
    isPendingAllElectronicDocumentTypes,
    isPendingAllElectronicDocumentTypes,
    isPendingAllEmisionPointByUserId,
    isPendingAllEstablishmentByUserId,
    isPendingTaxDocumentsPaginated,
  ]);

  useEffect(() => {
    onSubmitTaxDocumentsFilter(0);
  }, []);

  return {
    taxDocumentsPaginated,
    useFormTaxDocumentsFilter,

    isLoading,
    allTransmitterByUserId,
    allElectronicDocumentTypes,
    allEstablishments,
    allEmissionPoints,
    allClientesByNameOrIdentification,
    isPendingAllClientesByNameOrIdentification,

    onCleanTaxDocumentsFilter,
    onSubmitTaxDocumentsFilter,
    searchClienteByText,
    setTransmitterSelected,
    setEstablishmentSelected,
  };
};
