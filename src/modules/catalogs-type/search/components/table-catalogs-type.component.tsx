import { IColumnComponentProps } from '@interfaces/global.interface';
import { useIonRouter } from '@ionic/react';
import { TableComponent } from '@molecules/tables/table.component';
import { Button } from 'primereact/button';
import { Chip } from 'primereact/chip';

export const TableCatalogsTypeComponent = ({
  catalogsTypePaginated,
  isPendingCatalogsTypePaginated,
  onSubmitFilterCatalogsType,
  mutateDeleteCatalogueType,
  mutateActiveCatalogType,
}: {
  catalogsTypePaginated: any;
  isPendingCatalogsTypePaginated: any;
  onSubmitFilterCatalogsType: any;
  mutateDeleteCatalogueType: any;
  mutateActiveCatalogType: any;
}) => {
  const router = useIonRouter();
  const columns: IColumnComponentProps[] = [
    {
      header: 'Nombre',
      body: (rowData: any) => {
        return <p>{rowData?.name}</p>;
      },
    },
    {
      header: 'Código',
      body: (rowData: any) => {
        return <p>{rowData?.code}</p>;
      },
    },
    {
      header: 'Descripción',
      body: (rowData: any) => {
        return <p>{rowData?.description}</p>;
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
          <>
            <Button
              icon="pi pi-pencil"
              onClick={() => router.push('/catalogs-type/edit/' + rowData?.catalogueTypeId)}
              className="border py-2 border-{var(--primary-color)}"
            />
            {rowData?.status === '1' ? (
              <Button
                icon="pi pi-trash"
                className="border py-2 border-{var(--primary-color)}"
                onClick={async () => {
                  await mutateDeleteCatalogueType({ payload: { id: rowData?.catalogueTypeId } });
                  onSubmitFilterCatalogsType();
                }}
              />
            ) : (
              <Button
                icon="pi pi-refresh"
                className="border py-2 border-{var(--primary-color)}"
                onClick={async () => {
                  await mutateActiveCatalogType({ payload: { id: rowData?.catalogueTypeId } });
                  onSubmitFilterCatalogsType();
                }}
              />
            )}
          </>
        );
      },
    },
  ];
  return (
    <TableComponent
      columns={columns}
      meta={catalogsTypePaginated?.meta}
      dataTableProps={{
        value: catalogsTypePaginated,
        loading: isPendingCatalogsTypePaginated,
      }}
      onPageChange={onSubmitFilterCatalogsType}
    />
  );
};
