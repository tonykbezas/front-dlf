import { useQueryGetAllCatalogsTypes } from '@core/catalog-type/use-queries.hook.application';
import { useMutationSaveCatalogueValue } from '@core/catalog-value/use-queries.hook.application';
import { useForm } from 'react-hook-form';

export const useCatalog = (): any => {
  const { data: allCatalogsType, isPending: isPendingAllCatalogsType } =
    useQueryGetAllCatalogsTypes({});
  const useFormCatalog = useForm<any>();
  const { mutate, isPending } = useMutationSaveCatalogueValue({});
  return {
    mutate,
    isPending,
    useFormCatalog,
    allCatalogsType,
    isPendingAllCatalogsType,
  };
};
