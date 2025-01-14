import { useCatalogType } from '../hooks/use-catalogs-type.hook';
import { useEffect, useState } from 'react';
import {
  useMutationActiveCatalogueType,
  useMutationDeleteCatalogueType,
} from '@core/catalog-type/use-queries.hook.application';
import { FilterCatalogsTypeComponent } from '../components/filter-catalogs-type.component';
import { TableCatalogsTypeComponent } from '../components/table-catalogs-type.component';
import { useAppState } from '@contexts/app-state.context';
import { Button } from 'primereact/button';
import { useIonRouter } from '@ionic/react';
export const CatalogTypeSearchContainer = () => {
  const {
    useFormFilterCatalogsType,
    catalogsTypePaginated,
    isPendingCatalogsTypePaginated,
    isPendingAllCatalogsType,
    allCatalogsType,
    onSubmitFilterCatalogsType,
    onCleanFilterCatalogsType,
  } = useCatalogType();
  const { mutateAsync: mutateDeleteCatalogueType, isPending: isPendingCatalogType } =
    useMutationDeleteCatalogueType({});
  const { mutateAsync: mutateActiveCatalogType, isPending: isPendingActiveCatalogType } =
    useMutationActiveCatalogueType({});
  const { setValue, watch } = useFormFilterCatalogsType;

  const router = useIonRouter();
  const [visible, setVisible] = useState<boolean>(false);
  const { setStatusBarProps, currentPathname } = useAppState();
  const { platform } = useAppState();
  useEffect(() => {
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: 'Tabla de catálogos',
      titlesPath: [
        { title: 'Catálogos', path: '/catalogs-type/search/' },
      ],
      goBackRoute: '/catalogs-type/search',
      showGoBackButton: false,
      statusBarChildren: (
        <>
          <Button
            className={` ${platform === 'web' ? '' : 'min-w-full'}`}
            label="Nuevo"
            icon="pi-plus"
            onClick={() => router.push('/catalogs-type/create')}
          />
          <Button
            className={` ${platform === 'web' ? '' : 'min-w-full'}`}
            label="Filtrar"
            icon="pi-filter"
            onClick={ () => setVisible(!visible)}
          />
        </>
      ),
    });
  }, []);
  return (
    <main className="">
      <div className="flex flex-col justify-between gap-4">
        <FilterCatalogsTypeComponent
          onHide={() => setVisible(!visible)}
          visible={visible}
          onSubmitFilterCatalogsType={onSubmitFilterCatalogsType}
          onCleanFilterCatalogsType={onCleanFilterCatalogsType}
          // allCatalogsType={allCatalogsType}
          useFormFilterCatalogsType={useFormFilterCatalogsType}
        />
        <TableCatalogsTypeComponent
          catalogsTypePaginated={catalogsTypePaginated}
          onSubmitFilterCatalogsType={onSubmitFilterCatalogsType}
          mutateDeleteCatalogueType={mutateDeleteCatalogueType}
          mutateActiveCatalogType={mutateActiveCatalogType}
          isPendingCatalogsTypePaginated={isPendingCatalogsTypePaginated}
        />
      </div>
    </main>
  );
};
