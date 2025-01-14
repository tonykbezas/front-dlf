import { ICatalogTypeFilterDataProps } from '@core/catalog-type/catalogue-type.interface.domain';
import { useMutationFindCatalogueTypesWithPaginationByFilterData, useQueryGetAllCatalogsTypes } from '@core/catalog-type/use-queries.hook.application';
import { IFilterPaginationDataProps } from '@interfaces/global.interface';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

export const useCatalogType = (): any => {
  const { data: allCatalogsType, isPending: isPendingAllCatalogsType } =
    useQueryGetAllCatalogsTypes({});

  const {
    data: catalogsTypePaginated,
    isPending: isPendingCatalogsTypePaginated,
    mutateAsync: mutateCatalogsTypePaginated,
  } = useMutationFindCatalogueTypesWithPaginationByFilterData({});

  const useFormCatalogType = useForm<any>();
  const useFormFilterCatalogsType = useForm<any>();

  const getCatalogsTypePaginated = async ({
    filterData,
    paginationData,
  }: IFilterPaginationDataProps<ICatalogTypeFilterDataProps>) => {
    try {
      await mutateCatalogsTypePaginated({
        payload: { filterData, paginationData },
        serviceOptions: { showAlertMessage: true },
      });
    } catch (error) {
      //
    }
  };

  const onSubmitFilterCatalogsType = async (page?: number) => {
    const formData = useFormFilterCatalogsType.getValues();
    await getCatalogsTypePaginated({
      filterData: formData,
      paginationData: { page: page || 1 },
    });
  };

  const onCleanFilterCatalogsType = async () => {
    useFormFilterCatalogsType.reset();
  };

  useEffect(() => {
    getCatalogsTypePaginated({});
  }, []);

  return {
    allCatalogsType,
    isPendingAllCatalogsType,
    useFormCatalogType,
    catalogsTypePaginated,
    isPendingCatalogsTypePaginated,
    useFormFilterCatalogsType,
    onSubmitFilterCatalogsType,
    onCleanFilterCatalogsType,
  };
};
