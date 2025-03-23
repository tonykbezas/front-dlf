import { TableComponent } from '@molecules/tables/table.component';
import { ITaxProps } from '@core/tax/tax.interface.domain';
import {
  IColumnComponentProps,
  IHttpResponse,
  IPaginatedDataProps,
} from '@interfaces/global.interface';
import { Button } from 'primereact/button';
import { Chip } from 'primereact/chip';
import { UseMutateAsyncFunction } from '@tanstack/react-query';
import { useIonRouter } from '@ionic/react';

export const TableTaxesComponent = ({
  taxesPaginated,
  isPendingTaxesPaginated,
  onSubmitFilterTaxes,
  mutateDeleteTax,
  mutateActiveTax,
}: {
  taxesPaginated: IPaginatedDataProps<ITaxProps[]> | undefined;
  isPendingTaxesPaginated: boolean;
  onSubmitFilterTaxes: (page?: number) => Promise<void>;
  mutateDeleteTax: UseMutateAsyncFunction<IHttpResponse, Error, string, unknown>;
  mutateActiveTax: UseMutateAsyncFunction<IHttpResponse, Error, string, unknown>;
}) => {
  const router = useIonRouter();
  const columns: IColumnComponentProps[] = [
    {
      header: 'Tipo de impuesto',
      body: (rowData: ITaxProps) => {
        return <p>{rowData?.type?.name}</p>;
      },
    },
    {
      header: 'Código',
      body: (rowData: ITaxProps) => {
        return <p>{rowData?.code}</p>;
      },
    },
    {
      header: 'Valor de impuesto',
      body: (rowData: ITaxProps) => {
        return <p>{rowData?.value}</p>;
      },
    },
    {
      header: 'Código del valor del impuesto',
      body: (rowData: ITaxProps) => {
        return <p>{rowData?.codePercentage}</p>;
      },
    },
    {
      header: 'Estado',
      body: (rowData: ITaxProps) => {
        // return <TextChipComponent titleDescriptionContainerProps={{ className: 'max-w-min' }} />;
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
      body: (rowData: ITaxProps) => {
        return (
          <div className="flex flex-row justify-center gap-4">
            <Button
              icon="pi pi-pencil"
              onClick={() => router.push('/taxes/edit/' + rowData?.taxId)}
              className="border py-2 border-{var(--primary-color)}"
            />
            {rowData?.status === '1' ? (
              <Button
                icon="pi pi-trash"
                className="border py-2 border-{var(--primary-color)}"
                onClick={async () => {
                  await mutateDeleteTax(rowData?.taxId);
                  onSubmitFilterTaxes();
                }}
              />
            ) : (
              <Button
                icon="pi pi-refresh"
                className="border py-2 border-{var(--primary-color)}"
                onClick={async () => {
                  await mutateActiveTax(rowData?.taxId);
                  onSubmitFilterTaxes();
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
      meta={taxesPaginated?.meta}
      dataTableProps={{ value: taxesPaginated, loading: isPendingTaxesPaginated }}
      onPageChange={onSubmitFilterTaxes}
    />
  );
};
