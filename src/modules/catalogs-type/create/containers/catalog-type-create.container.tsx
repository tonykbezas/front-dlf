import { CatalogTypeSharedContainer } from '../../shared/containers/catalog-type-shared.container';
import { useCatalogType } from '../hooks/use-catalog-type.hook';
import { useEffect } from 'react';
import { useAppState } from '@contexts/app-state.context';
import { Button } from 'primereact/button';

export const CatalogTypeCreateContainer = () => {
  const { useFormCatalogType, mutate } = useCatalogType();
  const { setStatusBarProps, currentPathname } = useAppState();
  const { platform } = useAppState();
  useEffect(() => {
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: 'Información del nuevo catálogo',
      titlesPath: [
        { title: 'Catálogos', path: '/catalogs-type/search/' },
        { title: 'Nuevo catálogo', path: '/catalogs-type/create/' },
      ],
      goBackRoute: '/catalogs-type/search',
      showGoBackButton: true,
      statusBarChildren: (
        <>
          <Button
            className={` ${platform === 'web' ? '' : 'min-w-full'}`}
            label="Guardar"
            icon="pi-save"
            onClick={useFormCatalogType.handleSubmit((data: any) => mutate(data))}
          />
        </>
      ),
    });
  }, []);
  return (
    <div className="gap-4">
      <CatalogTypeSharedContainer useFormCatalog={useFormCatalogType} />
    </div>
  );
};
