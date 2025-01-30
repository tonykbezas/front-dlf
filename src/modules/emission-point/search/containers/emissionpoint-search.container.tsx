import CustomButtonComponent from '@atoms/buttons/custom-button.component';
import TitleActionComponent from '@molecules/textset/title-action.component';
import { useState } from 'react';
import { TableEmissionPointsComponent } from '../components/table-emission-point.component';
import { FilterEmissionPointsComponent } from '../components/filter-emission-point.component';
import { useEmissionPoints } from '../hooks/use-search-emission-point.hook';
import { useIonRouter } from '@ionic/react';

export const EmissionPointSearchContainer = () => {
  const [visible, setVisible] = useState<boolean>(false);
  const router = useIonRouter();
  const {
    allEstablishments,
    useFormFilterEmissionPoints,
    emissionPointsPaginated,
    isPendingEmissionPointsPaginated,
    onSubmitFilterEmissionPoints,
    onCleanFilterEmissionPoints,
    mutateDeleteEmissionPoint,
    mutateActiveEmissionPoint,
  } = useEmissionPoints();

  return (
    <div className="flex flex-col justify-between gap-4">
      <TitleActionComponent
        titleTextComponentProps={{ text: 'Tabla de puntos de emisión' }}
        actionButtons={
          <>
            <CustomButtonComponent
              buttonProps={{
                label: 'Nuevo',
                icon: 'pi pi-plus',
                onClick: () => {
                  router.push('/admin/emission-point/create');
                },
              }}
            />
            <CustomButtonComponent
              buttonProps={{
                label: 'Filtrar',
                icon: 'pi pi-filter',
                onClick: () => setVisible(!visible),
              }}
            />
          </>
        }
      />
      <FilterEmissionPointsComponent
        onHide={() => setVisible(!visible)}
        visible={visible}
        onSubmitFilterEmissionPoints={onSubmitFilterEmissionPoints}
        onCleanFilterEmissionPoints={onCleanFilterEmissionPoints}
        allEstablishments={allEstablishments}
        useFormFilterEmissionPoints={useFormFilterEmissionPoints}
      />
      <TableEmissionPointsComponent
        onSubmitFilterEmissionPoints={onSubmitFilterEmissionPoints}
        mutateDeleteEmissionPoint={mutateDeleteEmissionPoint}
        mutateActiveEmissionPoint={mutateActiveEmissionPoint}
        emissionPointsPaginated={emissionPointsPaginated}
        isPendingEmissionPointsPaginated={isPendingEmissionPointsPaginated}
      />
    </div>
  );
};
