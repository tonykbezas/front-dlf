import { TableComponent } from "@molecules/tables/table.component";
import TextChipComponent from "@molecules/chips/text-chip.component";
import {
  IColumnComponentProps,
  IPaginatedDataProps,
} from "@interfaces/global.interface";
import { Button } from "primereact/button";
import { IEstablishmentProps } from "@core/establishment/establishment.interface.domain";
import { UseMutateAsyncFunction } from "@tanstack/react-query";
import { useIonRouter } from "@ionic/react";

export const TableEstablishmentComponent = ({
  establishmentsPaginated,
  isPendingEstablishmentsPaginated,
  onSubmitFilterEstablishments,
  mutateDeleteEstablishment,
}: {
  establishmentsPaginated:
    | IPaginatedDataProps<IEstablishmentProps[]>
    | undefined;
  isPendingEstablishmentsPaginated: boolean;
  onSubmitFilterEstablishments: (page?: number) => Promise<void>;
  mutateDeleteEstablishment: UseMutateAsyncFunction<any, Error, any, unknown>;
}) => {
  const router = useIonRouter();
  const columns: IColumnComponentProps[] = [
    {
      header: "Código",
      body: (rowData: IEstablishmentProps) => {
        return <p>{rowData?.code}</p>;
      },
    },
    {
      header: "Tipo",
      body: (rowData: IEstablishmentProps) => {
        return <p>{rowData?.establishmentType.name}</p>;
      },
    },
    {
      header: "Nombre",
      body: (rowData: IEstablishmentProps) => {
        return <p className="min-w-max">{rowData?.name}</p>;
      },
    },
    {
      header: "Emisor",
      body: (rowData: IEstablishmentProps) => {
        return <p>{rowData?.transmitter?.businessName}</p>;
      },
    },
    {
      header: "Dirección matriz",
      body: (rowData: IEstablishmentProps) => {
        return <p>{rowData?.location?.completeAddress}</p>;
      },
    },
    {
      header: "URL sitio web",
      body: (rowData: IEstablishmentProps) => {
        return <p>{rowData?.urlWeb}</p>;
      },
    },
    {
      header: "Estado",
      body: (rowData: IEstablishmentProps) => {
        return (
          <TextChipComponent
            titleDescriptionContainerProps={{ className: "max-w-min" }}
          />
        );
      },
      bodyClassName: "max-w-min",
    },
    {
      header: "Acciones",
      align: "center",
      body: (rowData: IEstablishmentProps) => {
        return (
          <div className="flex flex-row justify-center gap-4">
            <Button
              title=""
              icon="pi pi-pencil"
              onClick={() =>
                router.push("/establishments/edit/" + rowData?.establishmentId)
              }
              className="border py-2 border-{var(--primary-color)}"
            />
            <Button
              title=""
              icon="pi pi-trash"
              className="border py-2 border-{var(--primary-color)}"
              onClick={async () => {
                await mutateDeleteEstablishment({
                  payload: { id: rowData?.establishmentId },
                });
                onSubmitFilterEstablishments();
              }}
            />
          </div>
        );
      },
    },
  ];
  return (
    <TableComponent
      columns={columns}
      meta={establishmentsPaginated?.meta}
      dataTableProps={{
        value: establishmentsPaginated,
        loading: isPendingEstablishmentsPaginated,
      }}
      onPageChange={onSubmitFilterEstablishments}
    />
  );
};
