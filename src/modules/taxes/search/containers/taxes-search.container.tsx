
import { useEffect, useState } from 'react';
import { TableTaxesComponent } from '../components/table-taxes.component';
import { FilterTaxesComponent } from '../components/filter-taxes.component';
import { useTaxes } from '../hooks/use-taxes.hook';
import { Button } from 'primereact/button';
import { useAppState } from '@contexts/app-state.context';
import { useIonRouter } from '@ionic/react';

export const TaxesSearchContainer = () => {
  const [visible, setVisible] = useState<boolean>(false);
  const router = useIonRouter();
  const {
    onSubmitFilterTaxes,
    isPendingTaxesPaginated,
    onCleanFilterTaxes,
    allTaxes,
    useFormFilterTaxes,
    taxesPaginated,
    mutateDeleteTax,
    mutateActiveTax,
  } = useTaxes();
  const { setStatusBarProps, currentPathname } = useAppState();
  const { platform } = useAppState();
  useEffect(() => {
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: 'Tabla de impuestos',
      titlesPath: [
        { title: 'Impuestos', path: '/taxes/search/' },
      ],
      goBackRoute: '/taxes/search',
      showGoBackButton: false,
      statusBarChildren: (
        <>
          <Button
            className={` ${platform === 'web' ? '' : 'min-w-full'}`}
            label="Nuevo"
            icon="pi-plus"
            onClick={() => router.push('/taxes/create')}
          />
          <Button
            className={` ${platform === 'web' ? '' : 'min-w-full'}`}
            label="Filtrar"
            icon="pi-filter"
            onClick={() => setVisible(!visible)}
          />
        </>
      ),
    });
  }, []);
  return (
    <div className="flex flex-col justify-between gap-4">
      <FilterTaxesComponent
        onHide={() => setVisible(!visible)}
        visible={visible}
        onSubmitFilterTaxes={onSubmitFilterTaxes}
        onCleanFilterTaxes={onCleanFilterTaxes}
        allTaxes={allTaxes}
        useFormFilterTaxes={useFormFilterTaxes}
      />
      <TableTaxesComponent
        onSubmitFilterTaxes={onSubmitFilterTaxes}
        mutateDeleteTax={mutateDeleteTax}
        mutateActiveTax={mutateActiveTax}
        taxesPaginated={taxesPaginated}
        isPendingTaxesPaginated={isPendingTaxesPaginated}
      />
    </div>
  );
};
