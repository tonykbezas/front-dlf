import { TableComponent } from '@molecules/tables/table.component';
import {
  IColumnComponentProps,
  IHttpResponse,
  IPaginatedDataProps,
  IQueryHookProps,
} from '@interfaces/global.interface';
import { Button } from 'primereact/button';
import { Chip } from 'primereact/chip';
import { UseMutateAsyncFunction } from '@tanstack/react-query';
import { IClientValueProps } from '@core/client/client-value.interface.domain';
import { useIonRouter } from '@ionic/react';

export const TableClientsComponent = ({
  clientsPaginated,
  isPendingClientsPaginated,
  onSubmitFilterClients,
  mutateDeleteClient,
  mutateActiveClient,
}: {
  clientsPaginated: IPaginatedDataProps<IClientValueProps[]> | undefined;
  isPendingClientsPaginated: boolean;
  onSubmitFilterClients: (page?: number) => Promise<void>;
  mutateDeleteClient: UseMutateAsyncFunction<
    IHttpResponse,
    Error,
    IQueryHookProps<{ id: string }>,
    unknown
  >;
  mutateActiveClient: UseMutateAsyncFunction<
    IHttpResponse,
    Error,
    IQueryHookProps<{ id: string }>,
    unknown
  >;
}) => {
  const router = useIonRouter();
  const columns: IColumnComponentProps[] = [
    {
      header: 'Cliente',
      field: 'name',
    },
    {
      header: 'Tipo de identificación',
      body: (rowData: IClientValueProps) => {
        return <p>{rowData?.identificationType?.name}</p>;
      },
    },
    {
      header: 'Identificación',
      field: 'rucNumber',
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
              onClick={() => router.push('/admin/clients/edit/' + rowData?.clientId)}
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
