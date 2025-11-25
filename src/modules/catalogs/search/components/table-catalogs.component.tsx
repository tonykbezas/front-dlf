import { IColumnComponentProps } from "@interfaces/global.interface";
import { useIonRouter } from "@ionic/react";
import { TableComponent } from "@molecules/tables/table.component";
import { Button } from "primereact/button";
import { Chip } from "primereact/chip";

export const TableCatalogsComponent = ({
  catalogsValuePaginated,
  isPendingCatalogsValuePaginated,
  onSubmitFilterCatalogsValue,
  mutateDeleteCatalogueValue,
  mutateActiveCatalogValue,
}: {
  catalogsValuePaginated: any;
  isPendingCatalogsValuePaginated: any;
  onSubmitFilterCatalogsValue: any;
  mutateDeleteCatalogueValue: any;
  mutateActiveCatalogValue: any;
}) => {
  const router = useIonRouter();
  const columns: IColumnComponentProps[] = [
    {
      header: "Catálogo tipo",
      body: (rowData: any) => {
        return <p>{rowData?.catalogueType?.name}</p>;
      },
    },
    {
      header: "Código tipo",
      body: (rowData: any) => {
        return <p>{rowData?.catalogueType?.code}</p>;
      },
    },
    {
      header: "Nombre",
      body: (rowData: any) => {
        return <p>{rowData?.name}</p>;
      },
    },
    {
      header: "Código",
      body: (rowData: any) => {
        return <p>{rowData?.code}</p>;
      },
    },
    {
      header: "Descripción",
      body: (rowData: any) => {
        return <p>{rowData?.description}</p>;
      },
    },
    {
      header: "Estado",
      body: (rowData: any) => {
        return (
          <Chip
            label={rowData?.status === "1" ? "Activo" : "Inactivo"}
            className={
              rowData?.status === "1" ? "p-chip-active" : "p-chip-inactive"
            }
          />
        );
      },
      bodyClassName: "max-w-min",
    },
    {
      header: "Acciones",
      align: "center",
      body: (rowData: any) => {
        return (
          <div className="flex gap-2">
            <Button
              icon="pi pi-pencil"
              onClick={() =>
                router.push("/catalogs/edit/" + rowData?.catalogueValueId)
              }
              className="border py-2 border-{var(--primary-color)}"
            />
            {rowData?.status === "1" ? (
              <Button
                icon="pi pi-trash"
                className="border py-2 border-{var(--primary-color)}"
                onClick={
                  async () => {
                    await mutateDeleteCatalogueValue({ payload: { id: rowData?.catalogueValueId } });
                    onSubmitFilterCatalogsValue();
                  }}
              />
            ) : (
              <Button
                icon="pi pi-refresh"
                className="border py-2 border-{var(--primary-color)}"
                onClick={async () => {
                  await mutateActiveCatalogValue({ payload: { id: rowData?.catalogueValueId } });
                  onSubmitFilterCatalogsValue();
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
      meta={catalogsValuePaginated?.meta}
      dataTableProps={{
        value: catalogsValuePaginated,
        loading: isPendingCatalogsValuePaginated,
      }}
      onPageChange={onSubmitFilterCatalogsValue}
    />
  );
};
