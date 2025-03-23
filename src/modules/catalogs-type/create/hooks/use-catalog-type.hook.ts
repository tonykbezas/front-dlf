import { useMutationSaveCatalogueType } from '@core/catalog-type/use-queries.hook.application';
import { useForm } from 'react-hook-form';

export const useCatalogType = (): any => {
  const { mutate, isPending } = useMutationSaveCatalogueType({});
  const useFormCatalogType = useForm<any>();
  return {
    mutate,
    useFormCatalogType,
  };
};
