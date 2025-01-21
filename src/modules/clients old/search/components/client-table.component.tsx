import { useState } from 'react';
import { TableComponent } from '@molecules/tables/table.component';
import { Button } from 'primereact/button';
import { IColumnComponentProps, IHttpResponse, IPaginatedDataProps, } from '@interfaces/global.interface';
import { UseMutateAsyncFunction } from '@tanstack/react-query';
import { Chip } from 'primereact/chip';
import { IClientValueProps } from '@core/client/client-value.interface.domain';
import { useIonRouter } from '@ionic/react';

export interface IClientTableComponentsProps {
  clientsPaginated: IPaginatedDataProps<any[]> | undefined;
  isPendingClientsPaginated: boolean;
  onSubmitFilterClients: (page?: number) => Promise<void>;
  mutateDeleteClient: UseMutateAsyncFunction<IHttpResponse, Error, string, unknown>;
  mutateActiveClient: UseMutateAsyncFunction<IHttpResponse, Error, string, unknown>;
}

const ClientTableComponent = ({ 
  clientsPaginated,
  isPendingClientsPaginated,
  onSubmitFilterClients,
  mutateDeleteClient,
  mutateActiveClient,
}: IClientTableComponentsProps): JSX.Element => {
  const [isEditRow, setIsEditRow] = useState<boolean>(false);
  const router = useIonRouter();
  const columns: IColumnComponentProps[] = [
    {
      header: 'Cliente',
      field: 'name'
    },
    {
      header: 'Tipo de identificación',
      body: (rowData: IClientValueProps) => {
        return <p>{rowData?.identificationType?.name}</p>;
      },
    },
    {
      header: 'Identificación',
      field: 'rucNumber'
    },
    {
      field: 'phone',
      header: 'Teléfono',
      body: (rowData: IClientValueProps) => {
        return <p>{rowData?.identificationType?.name}</p>;
      },
    },
    {
      field: 'email',
      header: 'Correo electrónico',
      body: (rowData: IClientValueProps) => {
        return <p>{rowData?.identificationType?.name}</p>;
      },
    },
    {
      header: 'Dirección', 
      body: (rowData: IClientValueProps) => {
        return <p>{rowData?.identificationType?.name}</p>;
      },
    },
    {
      header: 'Estado',
      body: (rowData: any) => {
        return (
          <Chip
            label={rowData?.status === '1' ? 'Activo' : 'Inactivo'}
            className={rowData?.status === '1' ? 'p-chip-active' : 'p-chip-inactive'}
          />
        );
      },
      bodyClassName: 'max-w-min',
    },
    {
      header: 'Acciones',
      align: 'center',
      body: (rowData: any) => {
        return (
          <div className="flex flex-row justify-center gap-4">
            <Button
              icon="pi pi-pencil"
              onClick={() => router.push('/clients/edit/' + rowData?.clientId)}
              className="border py-2 border-{var(--primary-color)}"
            />
            {rowData?.status === '1' ? (
              <Button
                icon="pi pi-trash"
                className="border py-2 border-{var(--primary-color)}"
                onClick={async () => {
                  await mutateDeleteClient(rowData?.clientId);
                  onSubmitFilterClients();
                }}
              />
            ) : (
              <Button
                icon="pi pi-refresh"
                className="border py-2 border-{var(--primary-color)}"
                onClick={async () => {
                  await mutateActiveClient(rowData?.clientId);
                  onSubmitFilterClients();
                }}
              />
            )}
          </div>
        );
      },
    },
  ];

  return (
    <TableComponent
      columns={columns}
      meta={clientsPaginated?.meta}
      dataTableProps={{ value: clientsPaginated, loading: isPendingClientsPaginated }}
      onPageChange={onSubmitFilterClients}
    />
  );
};

export default ClientTableComponent;
