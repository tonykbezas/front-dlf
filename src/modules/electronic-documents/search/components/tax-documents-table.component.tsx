import { TableComponent } from "@molecules/tables/table.component";
import {
  IColumnComponentProps,
  IPaginatedDataProps,
} from "@interfaces/global.interface";
import { Button } from "primereact/button";
import { Chip } from "primereact/chip";
import { useIonRouter } from "@ionic/react";
import {
  numberToMoneyAdapter,
  numberToPercentageAdapter,
} from "@utils/adapters/number-value.adapter";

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
      header: "Clave de acceso",
      body: (rowData: any) => {
        return <p>{rowData?.tributaryInformation?.accessKey}</p>;
      },
    },
    {
      header: "Tipo",
      body: (rowData: any) => {
        return (
          <p className="min-w-max">
            {rowData?.tributaryInformation?.documentCodeName}
          </p>
        );
      },
    },
    {
      header: "Emisor",
      body: (rowData: any) => {
        return (
          <p className="min-w-max">
            {rowData?.tributaryInformation?.tradeName}
          </p>
        );
      },
    },
    {
      header: "Establecimiento",
      body: (rowData: any) => {
        return (
          <p className="min-w-max">
            {rowData?.tributaryInformation?.tradeName}
          </p>
        );
      },
    },
    {
      header: "Punto de emisión",
      body: (rowData: any) => {
        return <p>{rowData?.tributaryInformation?.emissionPointCode}</p>;
      },
    },
    {
      header: "Secuencial",
      body: (rowData: any) => {
        return <p>{rowData?.tributaryInformation?.sequential}</p>;
      },
    },
    {
      header: "Cliente",
      body: (rowData: any) => {
        return (
          <p className="min-w-max">
            {rowData?.electronicDocumentInformation?.buyerFullname}
          </p>
        );
      },
    },
    {
      header: "Impuestos",
      body: (rowData: any) => {
        return rowData?.electronicDocumentInformation?.taxDetails?.length >
          0 ? (
          <div className="flex flex-col gap-2">
            {rowData?.electronicDocumentInformation?.taxDetails?.map(
              (taxes: any, index: number) => {
                return (
                  <Chip
                    className="min-w-max"
                    key={
                      "tax-" +
                      rowData.electronicDocumentId +
                      index +
                      taxes?.code
                    }
                    label={
                      taxes?.taxName +
                      " - " +
                      numberToMoneyAdapter({
                        value: Number(taxes?.taxValue),
                      })
                    }
                  />
                );
              }
            )}
          </div>
        ) : (
          <p className="text-center">-</p>
        );
      },
    },
    {
      header: "Total",
      body: (rowData: any) => {
        return (
          <p className="text-right">
            {numberToMoneyAdapter({
              value: Number(rowData?.electronicDocumentInformation?.total),
            })}
          </p>
        );
      },
    },
    {
      header: "Metodo de pago",
      body: (rowData: any) => {
        return rowData?.electronicDocumentInformation?.payments?.length > 0 ? (
          <div className="flex flex-col gap-2 items-center">
            {rowData?.electronicDocumentInformation?.payments?.map(
              (payment: any, index: number) => {
                return (
                  <Chip
                    className="min-w-max"
                    key={
                      "payment-" +
                      rowData.electronicDocumentId +
                      index +
                      payment?.paymentId
                    }
                    label={
                      numberToMoneyAdapter({
                        value: Number(payment?.total),
                      }) +
                      " - " +
                      payment?.paymentMethodName +
                      (payment?.timeUnitValue
                        ? " - " +
                          Number(payment?.paymentTerm)?.toFixed(0) +
                          " " +
                          payment?.timeUnitValue
                        : "")
                    }
                  />
                );
              }
            )}
          </div>
        ) : (
          <p className="text-center">-</p>
        );
      },
    },
    {
      header: "Fecha creación",
      body: (rowData: any) => {
        return (
          <p className="text-center">
            {rowData?.electronicDocumentInformation?.emissionDate}
          </p>
        );
      },
    },
    {
      header: "Fecha autorización",
      body: (rowData: any) => {
        return (
          <p className="text-center">{rowData?.authorizationDate || "-"}</p>
        );
      },
    },
    {
      header: "Estado",
      headerClassName: "flex justify-center",
      body: (rowData: any) => {
        return (
          <Chip
            label={rowData?.authorizationDate ? "Autorizado" : "No autorizado"}
            className={
              "w-30 flex justify-center " +
              (rowData?.authorizationDate ? "p-chip-active" : "p-chip-inactive")
            }
          />
        );
      },
      bodyClassName: "flex justify-center",
    },
    {
      header: "Acciones",
      align: "center",
      body: (rowData: any) => {
        return (
          <div className="flex flex-row justify-center gap-4">
            <Button
              icon="pi pi-pencil"
              onClick={() =>
                router.push(
                  "/emission-point/edit/" +
                    rowData?.tributaryInformation?.tributaryInformationId
                )
              }
              className="border py-2 border-{var(--primary-color)}"
            />
            {rowData?.status === "1" ? (
              <Button
                icon="pi pi-trash"
                className="border py-2 border-{var(--primary-color)}"
                onClick={async () => {
                  // onSubmitTaxDocumentsFilter();
                }}
              />
            ) : (
              <Button
                icon="pi pi-refresh"
                className="border py-2 border-{var(--primary-color)}"
                onClick={async () => {
                  // onSubmitTaxDocumentsFilter();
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
      dataTableProps={{
        value: taxDocumentsPaginated,
        loading: isPendingTaxDocumentsPaginated,
      }}
      onPageChange={onSubmitTaxDocumentsFilter}
    />
  );
};
