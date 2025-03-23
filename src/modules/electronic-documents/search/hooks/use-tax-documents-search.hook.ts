import { IElectronicDocumentFilterDataProps } from '@core/electronic-documents/electronic-documents.interface.domain';
import { useMutationFindElectronicDocumentsWithPaginationByFilterData, useQueryGetAllElectronicDocuments } from '@core/electronic-documents/use-queries.hook.application';
import { IPaginatedDataProps } from '@interfaces/global.interface';
import { useEffect } from 'react';
import { useForm, UseFormReturn } from 'react-hook-form';

export interface ITaxDocumentSearchProps {
  taxDocumentsPaginated: IPaginatedDataProps<any[]> | undefined;
  isPendingTaxDocumentsPaginated: boolean;
  onSubmitTaxDocumentsFilter: (page?: number) => Promise<void>;
  useFormTaxDocumentsFilter: UseFormReturn<any>;
  onCleanTaxDocumentsFilter: () => Promise<void>;
  allTaxDocuments: any[] | undefined;
  isPendingAllTaxDocuments: boolean;
  // mutateDeleteTaxDocument: UseMutateAsyncFunction<
  //   IHttpResponse,
  //   Error,
  //   IQueryHookProps<{ id: string }>,
  //   unknown
  // >;
  // isPendingDeleteTaxDocument: boolean;
  // mutateActiveTaxDocument: UseMutateAsyncFunction<
  //   IHttpResponse,
  //   Error,
  //   IQueryHookProps<{ id: string }>,
  //   unknown
  // >;
  // isPendingActiveTaxDocument: boolean;
}

export const useTaxDocumentsSearch = (): ITaxDocumentSearchProps => {
  const useFormTaxDocumentsFilter = useForm<any>({
    defaultValues: { status: '1' },
  });
  const {
    data: taxDocumentsPaginated,
    isPending: isPendingTaxDocumentsPaginated,
    mutateAsync: mutateTaxDocumentsPaginated,
  } = useMutationFindElectronicDocumentsWithPaginationByFilterData({});

  useEffect(() => {
    onSubmitTaxDocumentsFilter(0);
  }, []);

  const onSubmitTaxDocumentsFilter = async (page?: number): Promise<void> => {
    const formData: IElectronicDocumentFilterDataProps | undefined = useFormTaxDocumentsFilter.getValues();
    await mutateTaxDocumentsPaginated({
      payload: {
        filterData: formData,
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

  const { data: allTaxDocuments, isPending: isPendingAllTaxDocuments } = useQueryGetAllElectronicDocuments(
    {},
  );

  // const { mutateAsync: mutateDeleteTaxDocument, isPending: isPendingDeleteTaxDocument } =
  //   useMutationDeleteEl({});

  // const { mutateAsync: mutateActiveTaxDocument, isPending: isPendingActiveTaxDocument } =
  //   useMutationActiveTaxDocuments({});

  return {
    taxDocumentsPaginated,
    isPendingTaxDocumentsPaginated,
    onSubmitTaxDocumentsFilter,
    useFormTaxDocumentsFilter,
    onCleanTaxDocumentsFilter,
    allTaxDocuments,
    isPendingAllTaxDocuments,
    // mutateDeleteTaxDocument,
    // isPendingDeleteTaxDocument,
    // mutateActiveTaxDocument,
    // isPendingActiveTaxDocument,
  };
};
