import { ICatalogValueProps } from '@core/catalog-value/catalogue-value.interface.domain';
import {
  useMutationPatchCatalogueValue,
  useQueryFindCatalogueById,
} from '@core/catalog-value/use-queries.hook.application';

interface IUseCatalogValue {
  catalogValue: ICatalogValueProps[] | undefined;
  isPendingCatalogValue: boolean;
}

export const useCatalogValue = (catalogValueId: string): any => {
  const {
    data: catalogValue,
    isPending: isPendingCatalogValue,
    isFetching,
  } = useQueryFindCatalogueById({
    payload: { id: catalogValueId },
    queryKey: 'getCatalogValue',
    serviceOptions: { showAlertMessage: false },
  });
  const { data: updatedCatalogueValue, mutateAsync: mutateUpdateCatalogsValue } =
    useMutationPatchCatalogueValue({});
  return {
    catalogValue,
    isPendingCatalogValue,
    mutateUpdateCatalogsValue,
  };
};
