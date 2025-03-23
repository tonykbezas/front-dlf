import { useEffect, useState } from 'react';
import { useEstablishments } from '../hooks/use-establishments.hook';
import { FilterEstablishmentComponent } from '../components/filter-establishments.component';
import { TableEstablishmentComponent } from '../components/table-establishments.component';
import { useAppState } from '@contexts/app-state.context';
import { Button } from 'primereact/button';
import { useIonRouter } from '@ionic/react';

export const EstablishmentSearchContainer = () => {
  const [visible, setVisible] = useState<boolean>(false);
  const router = useIonRouter();
  const {
    allEstablishments,
    establishmentsPaginated,
    isPendingAllEstablishments,
    isPendingEstablishmentsPaginated,
    onCleanFilterEstablishments,
    onSubmitFilterEstablishments,
    useFormFilterEstablishments,
    mutateDeleteEstablishment,
  } = useEstablishments();
  const { setStatusBarProps, currentPathname } = useAppState();
  const { platform } = useAppState();
  useEffect(() => {
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: 'Tabla de establecimientos',
      titlesPath: [
        { title: 'Establecimientos', path: '/establishments/search/' },
        { title: 'Nuevo establecimiento' },
      ],
      // goBackRoute: '/establishments/search',
      showGoBackButton: false,
      statusBarChildren: (
        <>
          <Button
            className={` ${platform === 'web' ? '' : 'min-w-full'}`}
            label="Nuevo"
            icon="pi-plus"
            onClick={() => router.push('/establishments/create')}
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
      <FilterEstablishmentComponent
        onHide={() => setVisible(!visible)}
        visible={visible}
        onSubmitFilterEstablishments={onSubmitFilterEstablishments}
        onCleanFilterEstablishments={onCleanFilterEstablishments}
        allEmissors={[]}
        useFormFilterEstablishments={useFormFilterEstablishments}
      />
      <TableEstablishmentComponent
        onSubmitFilterEstablishments={onSubmitFilterEstablishments}
        establishmentsPaginated={establishmentsPaginated}
        isPendingEstablishmentsPaginated={isPendingEstablishmentsPaginated}
        mutateDeleteEstablishment={mutateDeleteEstablishment}
      />
    </div>
  );
};
