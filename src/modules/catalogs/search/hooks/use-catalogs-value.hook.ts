import { ICatalogTypeFilterDataProps } from '@core/catalog-type/catalogue-type.interface.domain';
import { useQueryGetAllCatalogsTypes } from '@core/catalog-type/use-queries.hook.application';
import {
  useMutationActiveCatalogValue,
  useMutationDeleteCatalogueValue,
  useMutationFindCatalogueWithPaginationByFilterData,
} from '@core/catalog-value/use-queries.hook.application';
import { IFilterPaginationDataProps } from '@interfaces/global.interface';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

export const useCatalogValue = (): any => {
  const { data: allCatalogsType, isPending: isPendingAllCatalogsType } =
    useQueryGetAllCatalogsTypes({
      queryKey: 'getAllGatalogsTypes',
      serviceOptions: {
        showAlertMessage: false,
      },
    });

  const { mutateAsync: mutateDeleteCatalogueValue, isPending: isPendingDeleteCatalogueValue } =
    useMutationDeleteCatalogueValue({});
  const {
    data: catalogsValuePaginated,
    isPending: isPendingCatalogsValuePaginated,
    mutateAsync: mutateCatalogsValuePaginated,
  } = useMutationFindCatalogueWithPaginationByFilterData({});

  const { mutateAsync: mutateActiveCatalogValue, isPending: isPendingActiveCatalogValue } =
    useMutationActiveCatalogValue({});

  const useFormCatalogValue = useForm<any>();
  const useFormFilterCatalogsValue = useForm<any>();

  const getCatalogsPaginated = async ({
    filterData,
    paginationData,
  }: IFilterPaginationDataProps<ICatalogTypeFilterDataProps>) => {
    try {
      await mutateCatalogsValuePaginated({
        payload: { filterData, paginationData },
        serviceOptions: { showAlertMessage: true },
      });
    } catch (error) {
      //
    }
  };

  useEffect(() => {
    getCatalogsPaginated({});
  }, []);

  const onSubmitFilterCatalogsValue = async (page?: number) => {
    const formData = useFormFilterCatalogsValue.getValues();
    await getCatalogsPaginated({
      filterData: formData,
      paginationData: { page: page || 1 },
    });
  };

  const onCleanFilterCatalogsValue = async () => {
    useFormFilterCatalogsValue.reset();
  };

  return {
    onSubmitFilterCatalogsValue,
    allCatalogsType,
    isPendingAllCatalogsType,
    useFormCatalogValue,
    catalogsValuePaginated,
    isPendingCatalogsValuePaginated,
    useFormFilterCatalogsValue,
    mutateDeleteCatalogueValue,
    isPendingDeleteCatalogueValue,
    onCleanFilterCatalogsValue,
    mutateActiveCatalogValue,
  };
};
