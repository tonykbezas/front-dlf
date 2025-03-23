import {
  useMutationPatchCatalogueType,
  useQueryFindCatalogueTypeById,
} from '@core/catalog-type/use-queries.hook.application';

export const useCatalogType = (catalogTypeId: string): any => {
  const { data: catalogType, isPending: isPendingCatalogType } = useQueryFindCatalogueTypeById({
    payload: { id: catalogTypeId },
    serviceOptions: {
      showAlertMessage: false,
    },
  });
  const { data: updatedCatalogueValue, mutateAsync: mutateUpdateCatalogType } =
    useMutationPatchCatalogueType({});

  return {
    catalogType,
    isPendingCatalogType,
    mutateUpdateCatalogType,
  };
};
