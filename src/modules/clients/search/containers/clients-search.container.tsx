import CustomButtonComponent from '@atoms/buttons/custom-button.component';
import TitleActionComponent from '@molecules/textset/title-action.component';
import { useState } from 'react';
import { TableClientsComponent } from '../components/table-clients.component';
import { FilterClientsComponent } from '../components/filter-clients.component';
import { useClients } from '../hooks/use-search-clients.hook';
import { useIonRouter } from '@ionic/react';

export const ClientsSearchContainer = () => {
  const [visible, setVisible] = useState<boolean>(false);
  const router = useIonRouter();
  const {
    isPendingClientsPaginated,
    useFormFilterClients,
    clientsPaginated,
    allClientTypes,
    onCleanFilterClients,
    onSubmitFilterClients,
    mutateDeleteClient,
    mutateActiveClient,
  } = useClients();

  return (
    <div className="flex flex-col justify-between gap-4">
      <TitleActionComponent
        titleTextComponentProps={{ text: 'Tabla de clientes' }}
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
      <FilterClientsComponent
        onHide={() => setVisible(!visible)}
        visible={visible}
        allClientTypes={allClientTypes}
        onSubmitFilterClients={onSubmitFilterClients}
        onCleanFilterClients={onCleanFilterClients}
        useFormFilterClients={useFormFilterClients}
      />
      <TableClientsComponent
        onSubmitFilterClients={onSubmitFilterClients}
        mutateDeleteClient={mutateDeleteClient}
        mutateActiveClient={mutateActiveClient}
        clientsPaginated={clientsPaginated}
        isPendingClientsPaginated={isPendingClientsPaginated}
      />
    </div>
  );
};
