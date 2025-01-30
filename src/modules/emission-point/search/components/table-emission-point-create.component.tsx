import { TableComponent } from '@molecules/tables/table.component';
import React from 'react';
import { IEmissionPointProps } from '@core/emission-point/emission-point.interface.domain';
import {
  IColumnComponentProps,
  IHttpResponse,
  IPaginatedDataProps,
  IQueryHookProps,
} from '@interfaces/global.interface';
import { Button } from 'primereact/button';
import { UseMutateAsyncFunction } from '@tanstack/react-query';
import { useIonRouter } from '@ionic/react';

export const TableEmissionPointsComponentCreate = ({
  emissionPointsPaginated,
  isPendingEmissionPointsPaginated,
  onSubmitFilterEmissionPoints,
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
      header: 'Código secuencial',
      body: (rowData: IEmissionPointProps) => {
        return <p>{rowData?.code}</p>;
      },
    },
    {
      header: 'Tipo de comprobante',
      body: (rowData: IEmissionPointProps) => {
        return <p>{rowData?.code}</p>;
      },
    },
    {
      header: 'Secuencial',
      headerClassName: 'flex justify-center',
      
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
              onClick={() => router.push('/admin/emission-point/edit/' + rowData?.emissionPointId)}
              className="border py-2 border-{var(--primary-color)}"
            />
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