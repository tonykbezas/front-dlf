import { TableComponent } from '@molecules/tables/table.component';
import { IEmissionPointProps } from '@core/emission-point/emission-point.interface.domain';
import {
  IColumnComponentProps,
  IHttpResponse,
  IPaginatedDataProps,
  IQueryHookProps,
} from '@interfaces/global.interface';
import { Button } from 'primereact/button';
import { Chip } from 'primereact/chip';
import { UseMutateAsyncFunction } from '@tanstack/react-query';
import { useIonRouter } from '@ionic/react';

export const TableEmissionPointsComponent = ({
  emissionPointsPaginated,
  isPendingEmissionPointsPaginated,
  onSubmitFilterEmissionPoints,
  mutateDeleteEmissionPoint,
  mutateActiveEmissionPoint,
}: {
  emissionPointsPaginated: IPaginatedDataProps<IEmissionPointProps[]> | undefined;
  isPendingEmissionPointsPaginated: boolean;
  onSubmitFilterEmissionPoints: (page?: number) => Promise<void>;
  mutateDeleteEmissionPoint: UseMutateAsyncFunction<
    IHttpResponse,
    Error,
    IQueryHookProps<{ id: string }>,
    unknown
  >;
  mutateActiveEmissionPoint: UseMutateAsyncFunction<
    IHttpResponse,
    Error,
    IQueryHookProps<{ id: string }>,
    unknown
  >;
}) => {
  const router = useIonRouter();
  const columns: IColumnComponentProps[] = [
    {
      header: 'Código de punto de emisión',
      body: (rowData: IEmissionPointProps) => {
        return <p>{rowData?.code}</p>;
      },
    },
    {
      header: 'Establecimiento',
      body: (rowData: any) => {
        return <p>{rowData?.establishment?.name}</p>;
      },
    },
    {
      header: 'Estado',
      headerClassName: 'flex justify-center',
      body: (rowData: IEmissionPointProps) => {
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
      body: (rowData: IEmissionPointProps) => {
        return (
          <div className="flex flex-row justify-center gap-4">
            <Button
              icon="pi pi-pencil"
              onClick={() => router.push('/dashboard/emission-point/edit/' + rowData?.emissionPointId)}
              className="border py-2 border-{var(--primary-color)}"
            />
            {rowData?.status === '1' ? (
              <Button
                icon="pi pi-trash"
                className="border py-2 border-{var(--primary-color)}"
                onClick={async () => {
                  // await mutateDeleteEmissionPoint({ payload: { id: rowData?.emissionPointId } });
                  onSubmitFilterEmissionPoints();
                }}
              />
            ) : (
              <Button
                icon="pi pi-refresh"
                className="border py-2 border-{var(--primary-color)}"
                onClick={async () => {
                  // await mutateActiveEmissionPoint({ payload: { id: rowData?.emissionPointId } });
                  onSubmitFilterEmissionPoints();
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
      meta={emissionPointsPaginated?.meta}
      dataTableProps={{ value: emissionPointsPaginated, loading: isPendingEmissionPointsPaginated }}
      onPageChange={onSubmitFilterEmissionPoints}
    />
  );
};
