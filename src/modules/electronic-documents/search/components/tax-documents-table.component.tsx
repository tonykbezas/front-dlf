import { TableComponent } from '@molecules/tables/table.component';
import { IColumnComponentProps, IPaginatedDataProps } from '@interfaces/global.interface';
import { Button } from 'primereact/button';
import { Chip } from 'primereact/chip';
import { useIonRouter } from '@ionic/react';

export const TaxDocumentsTableComponent = ({
  taxDocumentsPaginated,
  isPendingTaxDocumentsPaginated,
  onSubmitTaxDocumentsFilter,
}: {
  taxDocumentsPaginated: IPaginatedDataProps<any[]> | undefined;
  isPendingTaxDocumentsPaginated: boolean;
  onSubmitTaxDocumentsFilter: (page?: number) => Promise<void>;
}) => {
  const router = useIonRouter();
  const columns: IColumnComponentProps[] = [
    {
      header: 'Clave de acceso',
      body: (rowData: any) => {
        return <p>{rowData?.accessKey}</p>;
      },
    },
    {
      header: 'Tipo',
      body: (rowData: any) => {
        return <p>{rowData?.type?.name}</p>;
      },
    },
    {
      header: 'Emisor',
      body: (rowData: any) => {
        return <p>{rowData?.transmitter?.name}</p>;
      },
    },
    {
      header: 'Establecimiento',
      body: (rowData: any) => {
        return <p>{rowData?.establishment?.name}</p>;
      },
    },
    {
      header: 'Punto de emisión',
      body: (rowData: any) => {
        return <p>{rowData?.emisionPoint}</p>;
      },
    },
    {
      header: 'Secuencial',
      body: (rowData: any) => {
        return <p>{rowData?.sequential}</p>;
      },
    },
    {
      header: 'Cliente', //1722649926 - Jonathan Caiza
      body: (rowData: any) => {
        return <p>{rowData?.client}</p>;
      },
    },
    {
      header: 'Impuesto',
      body: (rowData: any) => {
        return <p>{rowData?.tax}</p>;
      },
    },
    {
      header: 'Total',
      body: (rowData: any) => {
        return <p>{rowData?.total}</p>;
      },
    },
    {
      header: 'Metodo de pago',
      body: (rowData: any) => {
        return <p>{rowData?.paymentMethod}</p>;
      },
    },
    {
      header: 'Fecha creación',
      body: (rowData: any) => {
        return <p>{rowData?.createDate}</p>;
      },
    },
    {
      header: 'Fecha autorización',
      body: (rowData: any) => {
        return <p>{rowData?.authorizationDate}</p>;
      },
    },
    {
      header: 'Estado',
      headerClassName: 'flex justify-center',
      body: (rowData: any) => {
        return (
          <Chip
            label={rowData?.status === '1' ? 'Activo' : 'Inactivo'}
            className={
              'w-28 flex justify-center ' +
              (rowData?.status === '1' ? 'p-chip-active' : 'p-chip-inactive')
            }
          />
        );
      },
      bodyClassName: 'flex justify-center',
    },
    {
      header: 'Acciones',
      align: 'center',
      body: (rowData: any) => {
        return (
          <div className="flex flex-row justify-center gap-4">
            <Button
              icon="pi pi-pencil"
              onClick={() => router.push('/emission-point/edit/' + rowData?.emissionPointId)}
              className="border py-2 border-{var(--primary-color)}"
            />
            {rowData?.status === '1' ? (
              <Button
                icon="pi pi-trash"
                className="border py-2 border-{var(--primary-color)}"
                onClick={async () => {
                  onSubmitTaxDocumentsFilter();
                }}
              />
            ) : (
              <Button
                icon="pi pi-refresh"
                className="border py-2 border-{var(--primary-color)}"
                onClick={async () => {
                  onSubmitTaxDocumentsFilter();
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
      meta={taxDocumentsPaginated?.meta}
      dataTableProps={{ value: taxDocumentsPaginated, loading: isPendingTaxDocumentsPaginated }}
      onPageChange={onSubmitTaxDocumentsFilter}
    />
  );
};
