import { TableComponent } from '@molecules/tables/table.component';
import TextChipComponent from '@molecules/chips/text-chip.component';
import { IColumnComponentProps, IPaginatedDataProps } from '@interfaces/global.interface';
import { Button } from 'primereact/button';
import { ITransmitterProps } from '@core/transmitter/transmitter.interface.domain';
import { useIonRouter } from '@ionic/react';

export const TransmitterTableComponent = ({
  transmitterPaginated,
  isPendingTransmitterPaginated,
  onSubmitFilterTransmitter,
}: {
  transmitterPaginated: IPaginatedDataProps<ITransmitterProps[]> | undefined;
  isPendingTransmitterPaginated: boolean;
  onSubmitFilterTransmitter: (page?: number) => Promise<void>;
}) => {
  const router = useIonRouter();
  const columns: IColumnComponentProps[] = [
    {
      header: 'Razón social',
      body: (rowData: ITransmitterProps) => {
        return <p>{rowData?.businessName}</p>;
      },
    },
    {
      header: 'RUC',
      body: (rowData: ITransmitterProps) => {
        return <p>{rowData?.rucNumber}</p>;
      },
    },
    {
      header: 'Nombre comercial',
      body: (rowData: ITransmitterProps) => {
        return <p>{rowData?.tradename}</p>;
      },
    },
    {
      header: 'Teléfono',
      body: (rowData: ITransmitterProps) => {
        return <p>{rowData?.contact[0]?.conventionalPhone}</p>;
      },
    },
    {
      header: 'Correo electronico',
      body: (rowData: ITransmitterProps) => {
        return <p>{rowData?.contact[0]?.email}</p>;
      },
    },
    {
      header: 'Dirección matriz',
      body: (rowData: ITransmitterProps) => {
        return <p>{rowData?.contact[0]?.location.completeAddress}</p>;
      },
    },
    {
      header: 'Estado',
      body: (rowData: ITransmitterProps) => {
        return <TextChipComponent titleDescriptionContainerProps={{ className: 'max-w-min' }} />;
      },
      bodyClassName: 'max-w-min',
    },
    {
      header: 'Acciones',
      align: 'center',
      body: (rowData: ITransmitterProps) => {
        return (
          <div className="flex flex-row justify-center gap-4">
            <Button
              title=""
              icon="pi pi-pencil"
              onClick={() => router.push('/transmitter/edit/' + rowData?.transmitterId)}
              className="border py-2 border-{var(--primary-color)}"
            />
            <Button
              title=""
              icon="pi pi-trash"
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
      meta={transmitterPaginated?.meta}
      dataTableProps={{ value: transmitterPaginated, loading: isPendingTransmitterPaginated }}
      onPageChange={onSubmitFilterTransmitter}
    />
  );
};
