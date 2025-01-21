import CustomButtonComponent from '@atoms/buttons/custom-button.component';
import { useState } from 'react';
import ClientTableComponent from '../components/client-table.component';
import { FilterClientsComponent } from '../components/filter-client.component';
import { useClients } from '../hooks/use-client.hook';
import TitleActionComponent from '@molecules/textset/title-action.component';
import { useIonRouter } from '@ionic/react';

const ClientSearchContainer = () => {
  const [visible, setVisible] = useState<boolean>(false);
  const router = useIonRouter();
  const {
    onSubmitFilterClients,
    isPendingClientsPaginated,
    onCleanFilterClients,
    allClients,
    useFormFilterClients,
    clientsPaginated,
    mutateDeleteClient,
    mutateActiveClient,
  } = useClients();

  const sidebarProps = {
    visible: visible,
    onHide: () => setVisible(!visible),
  };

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
                  router.push('/clients/create');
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
            <CustomButtonComponent
              buttonProps={{
                label: 'Descargar',
                icon: 'pi pi-arrow-down',
              }}
            />
          </>
        }
      />
      <ClientTableComponent
        onSubmitFilterClients={onSubmitFilterClients}
        mutateDeleteClient={mutateDeleteClient}
        mutateActiveClient={mutateActiveClient}
        clientsPaginated={clientsPaginated}
        isPendingClientsPaginated={isPendingClientsPaginated}
      />
      <FilterClientsComponent
        onHide={() => setVisible(!visible)}
        visible={visible}
        onSubmitFilterClients={onSubmitFilterClients}
        onCleanFilterClients={onCleanFilterClients}
        allClients={allClients}
        useFormFilterClients={useFormFilterClients}
      />
    </div>
  );
};

export default ClientSearchContainer;
