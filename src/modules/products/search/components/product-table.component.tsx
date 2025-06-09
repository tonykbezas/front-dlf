import { TableComponent } from "@molecules/tables/table.component";
import {
  IColumnComponentProps,
  IPaginatedDataProps,
} from "@interfaces/global.interface";
import { Button } from "primereact/button";
import { IProductProps } from "@core/product/product.interface.domain";
import { Chip } from "primereact/chip";
import {
  calculateValueDollarWithTax,
  numberToMoneyAdapter,
  numberToPercentageAdapter,
} from "@utils/adapters/number-value.adapter";
import { UseMutateAsyncFunction } from "@tanstack/react-query";
import { useIonRouter } from "@ionic/react";

export const ProductTableComponent = ({
  productPaginated,
  isPendingProductPaginated,
  onSubmitFilterProduct,
  mutateDeleteProduct,
  mutateActiveProduct,
}: {
  productPaginated: IPaginatedDataProps<IProductProps[]> | undefined;
  isPendingProductPaginated: boolean;
  onSubmitFilterProduct: (page?: number) => Promise<void>;
  mutateDeleteProduct: UseMutateAsyncFunction<any, Error, any, unknown>;
  mutateActiveProduct: UseMutateAsyncFunction<any, Error, any, unknown>;
}) => {
  const router = useIonRouter();
  const columns: IColumnComponentProps[] = [
    {
      header: "Tipo",
      body: (rowData: IProductProps) => {
        return <p>{rowData?.type?.name}</p>;
      },
    },
    {
      header: "Codigo",
      body: (rowData: IProductProps) => {
        return <p className="min-w-max">{rowData?.code}</p>;
      },
    },
    {
      header: "Nombre",
      body: (rowData: IProductProps) => {
        return <p className="min-w-[256px]">{rowData?.name}</p>;
      },
    },
    {
      header: "Descripción",
      body: (rowData: IProductProps) => {
        return <p className="min-w-[256px]">{rowData?.description}</p>;
      },
    },
    {
      header: "Precio",
      body: (rowData: IProductProps) => {
        return (
          <p className="text-right">
            {numberToMoneyAdapter({
              value: rowData?.value,
              numberOfDecimals: 2,
            })}
          </p>
        );
      },
    },
    {
      header: "Impuestos",
      body: (rowData: IProductProps) => {
        return (
          <p className="text-right">
            {numberToPercentageAdapter({
              decimalValue: +rowData?.productTax[0]?.tax?.value,
              numberOfDecimals: 2,
            })}
          </p>
        );
      },
    },
    {
      header: "Precio Final",
      body: (rowData: IProductProps) => {
        return (
          <p className="text-right">
            {calculateValueDollarWithTax({
              value: rowData.value ? rowData.value : 0,
              percentage: +rowData?.productTax[0]?.tax?.value
                ? +rowData?.productTax[0]?.tax?.value
                : 0,
            })}
          </p>
        );
      },
    },
    {
      header: "Estado",
      body: (rowData: IProductProps) => {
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
      body: (rowData: IProductProps) => {
        return (
          <div className="flex flex-row justify-center gap-4">
            <Button
              title=""
              icon="pi pi-pencil"
              onClick={() =>
                router.push("/products/edit/" + rowData?.productId)
              }
              className="border py-2 border-{var(--primary-color)}"
            />
            {rowData?.status === "1" ? (
              <Button
                icon="pi pi-trash"
                className="border py-2 border-{var(--primary-color)}"
                onClick={async () => {
                  await mutateDeleteProduct({
                    payload: { id: rowData?.productId },
                    serviceOptions: { showAlertMessage: true },
                  });
                  onSubmitFilterProduct();
                }}
              />
            ) : (
              <Button
                icon="pi pi-refresh"
                className="border py-2 border-{var(--primary-color)}"
                onClick={async () => {
                  await mutateActiveProduct({
                    payload: { id: rowData?.productId },
                    serviceOptions: { showAlertMessage: true },
                  });
                  onSubmitFilterProduct();
                }}
              />
            )}
          </div>
        );
      },
    },
  ];
  console.log({ productPaginated });
  return (
    <TableComponent
      columns={columns}
      meta={productPaginated?.meta}
      dataTableProps={{
        value: productPaginated,
        loading: isPendingProductPaginated,
      }}
      onPageChange={onSubmitFilterProduct}
    />
  );
};
