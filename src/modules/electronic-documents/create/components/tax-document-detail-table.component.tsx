import { IColumnComponentProps } from "@interfaces/global.interface";
import AsyncSelectOptionSearchComponent from "@molecules/data-inputs/async-select-option-search.component";
import NumberInputComponent from "@molecules/data-inputs/number-input.component";
import { TableComponent } from "@molecules/tables/table.component";
import { ColumnEditorOptions } from "primereact/column";
import { useState } from "react";
import {
  numberToMoneyAdapter,
  numberToPercentageAdapter,
} from "@utils/adapters/number-value.adapter";
import CustomButtonComponent from "@atoms/buttons/custom-button.component";
import { IProductProps } from "@core/product/product.interface.domain";
import { IElectronicDocumentDetailItemProps } from "../interfaces/electronic-document.interface";
import {
  DataTableRowEditCompleteEvent,
  DataTableRowEditEvent,
} from "primereact/datatable";
import { Chip } from "primereact/chip";
import { DefaultValues } from "@constants/app.constants";
import { InputNumberChangeEvent } from "primereact/inputnumber";
import { AdditionalItemDetailModule } from "@modules/electronic-documents/shared/submodules/additional-item-detail/module";
import { TaxValuesTableComponent } from "./electronic-values-table.component";
// import { IAdditionalItemDetailFormProps } from "@modules/electronic-documents/shared/submodules/additional-item-detail/interfaces/additional-item-detail-form.interface";

const TaxDocumentDetailTableComponent = ({
  taxDocumentDetailItems,
  allProductByTextSearch,
  isPendingAllProductByTextSearch,
  addNewItem,
  searchProductByText,
  setTaxDocumentDetailItems,
}: {
  taxDocumentDetailItems: IElectronicDocumentDetailItemProps[];
  isPendingAllProductByTextSearch: boolean;
  allProductByTextSearch: IProductProps[] | undefined;
  addNewItem: (newItemSelected: IProductProps) => void;
  searchProductByText: (productTextSearch: string) => void;
  setTaxDocumentDetailItems: (
    taxDocumentDetailItems: IElectronicDocumentDetailItemProps[]
  ) => void;
}): JSX.Element => {
  const [isEditRow, setIsEditRow] = useState<boolean>(false);
  const [itemEditData, setItemEditData] =
    useState<IElectronicDocumentDetailItemProps>();
  const [clearProductSearch, setClearProductSearch] = useState<boolean>(false);

  const onRowEditComplete = (data: DataTableRowEditCompleteEvent) => {
    const { index } = data;
    const newItemList = [...taxDocumentDetailItems];
    const currentItem = newItemList[index];
    const itemEditData = { ...currentItem.itemEditData };

    currentItem.quantity = itemEditData.quantity || 1;
    currentItem.subtotal = itemEditData.subtotal || 0;
    currentItem.discountTotalValue = itemEditData.discountTotalValue || 0;
    currentItem.subtotalWithDiscount = itemEditData.subtotalWithDiscount || 0;

    // currentItem.ivaTaxValue = itemEditData.ivaTaxValue || 0;
    // currentItem.taxValues = currentItem.taxValues.map(() => );
    // currentItem.totalTaxValue = ;

    const updatedTaxValues = currentItem?.taxValues?.map((item) => {
      return {
        ...item,
        taxableBase: itemEditData.subtotalWithDiscount || 0,
        taxValue: (itemEditData.subtotalWithDiscount || 0) * item.rate,
        // rate: item.tax.value,
        // taxableBase: subtotalWithDiscount,
        // taxCode: item.tax.code,
        // taxDetailTypeCode: "DLF-CAT-VAL-TDT-EDT",
        // taxTypeCode: item.tax.type.code,
        // taxValue: subtotalWithDiscount * item.tax.value,
      };
    }) || [];
    const totalTaxValue = updatedTaxValues.reduce(
      (accumulator, item) => accumulator + item.taxValue,
      0
    );
    currentItem.taxValues = updatedTaxValues;
    currentItem.totalTaxValue = totalTaxValue;
    currentItem.subtotalWithDiscountAndIVA =
      itemEditData.subtotalWithDiscountAndIVA || 0;
    currentItem.itemEditData = undefined;

    setTaxDocumentDetailItems(newItemList);
    setTimeout(() => {
      setItemEditData(undefined);
      setIsEditRow(false);
    });
  };

  const onRowDeleteComplete = (rowDataId: string) => {
    let _data = taxDocumentDetailItems?.filter(
      (item) => item.itemId !== rowDataId
    );

    setTaxDocumentDetailItems(_data);
    setIsEditRow(false);
  };

  const updateItemCalculationsByQuantityNumber = (
    rowIndex: number,
    key: "quantity" | "description" | "cancel",
    quantity: number
  ) => {
    const newItemList = [...taxDocumentDetailItems];
    const currentItem = newItemList[rowIndex];

    if (key === "cancel") {
      currentItem.itemEditData = undefined;
    }

    if (key === "quantity") {
      const subtotal = currentItem.itemUnitValue * quantity;
      let discountTotalValue = 0;
      let subtotalAux = subtotal + 0;
      currentItem.itemDiscounts?.forEach((discount) => {
        const discountValue =
          (discount?.promotionPercentage || 0) * subtotalAux;
        subtotalAux = subtotalAux - discountValue;
        discountTotalValue += discountValue;
      });

      const subtotalWithDiscount = subtotal - discountTotalValue;
      const ivaTaxValue = 0; //TODO calcular tax value total
      //   (currentItem.ivaTaxCatalog?.value || 0) * subtotalWithDiscount;
      const subtotalWithDiscountAndIVA = subtotalWithDiscount + ivaTaxValue;

      currentItem.itemEditData = {
        quantity: quantity,
        subtotal: subtotal,
        discountTotalValue: discountTotalValue,
        // ivaTaxValue: ivaTaxValue,
        subtotalWithDiscount: subtotalWithDiscount,
        subtotalWithDiscountAndIVA: subtotalWithDiscountAndIVA,
      };
      setTaxDocumentDetailItems(newItemList);
    }
  };

  const allowEdit = (rowData: IElectronicDocumentDetailItemProps) => {
    return rowData?.itemId === itemEditData?.itemId || !isEditRow;
  };

  const onAddAdditionalItemDetail = (
    aditionalData: any[] | undefined,
    index: number
  ) => {
    const newItemList = [...taxDocumentDetailItems];
    const currentItem = newItemList[index];

    currentItem.additionalItemDescription = aditionalData || undefined;
    setTaxDocumentDetailItems(newItemList);
  };

  const colums: IColumnComponentProps[] = [
    {
      header: "Código",
      body: (rowData: IElectronicDocumentDetailItemProps) => {
        return <p className="min-w-max">{rowData?.itemCode}</p>;
      },
    },
    {
      header: "Código Auxiliar",
      body: (rowData: IElectronicDocumentDetailItemProps) => {
        return <p className="min-w-max">{rowData?.itemAuxiliaryCode}</p>;
      },
    },
    {
      header: "Nombre",
      body: (rowData: IElectronicDocumentDetailItemProps) => {
        return <p className="min-w-64">{rowData?.itemName}</p>;
      },
    },
    {
      header: "Descripción",
      body: (rowData: IElectronicDocumentDetailItemProps) => {
        return <p className="min-w-64">{rowData?.itemDescription}</p>;
      },
    },
    {
      header: "Detalle Adicional",
      body: (rowData: IElectronicDocumentDetailItemProps, { rowIndex }) => {
        return (
          <div className="min-w-64">
            <AdditionalItemDetailModule
              disabledTable={isEditRow}
              tableData={rowData?.additionalItemDescription}
              getAllAdditionalItemDetailValues={() =>
                rowData?.additionalItemDescription
              }
              setAllAdditionalItemDetailValues={(newData) => {
                onAddAdditionalItemDetail(newData, rowIndex);
              }}
            />
          </div>
        );
      },
    },
    {
      header: "Valor unitario",
      body: (rowData: IElectronicDocumentDetailItemProps) => {
        return (
          <p className="text-right">
            {numberToMoneyAdapter({ value: rowData?.itemUnitValue })}
          </p>
        );
      },
    },
    {
      header: "Cantidad",
      body: (rowData: IElectronicDocumentDetailItemProps) => {
        return <p className="text-right">{rowData?.quantity}</p>;
      },
      field: "quantity",
      editor: (options: ColumnEditorOptions) => {
        return (
          <NumberInputComponent
            onlyInput={true}
            inputDataComponentProps={{
              inputClassName: "text-right",
              style: {
                maxWidth: "240px",
              },
              inputStyle: {
                maxWidth: "64px",
              },
              value: options?.value ?? options?.rowData?.quantity,
              onChange: (event: InputNumberChangeEvent) => {
                options?.editorCallback &&
                  options?.editorCallback(event?.value || 0);
                updateItemCalculationsByQuantityNumber(
                  options.rowIndex,
                  "quantity",
                  event.value || 1
                );
              },
              showButtons: true,
              buttonLayout: "horizontal",
              min: 1,
              step: 1,
              decrementButtonClassName: "p-button-danger",
              incrementButtonClassName: "p-button-success",
              incrementButtonIcon: "pi pi-plus",
              decrementButtonIcon: "pi pi-minus",
            }}
            componentContainerProps={{
              className: "text-right",
            }}
          />
        );
      },
    },
    {
      header: "Subtotal",
      body: (rowData: IElectronicDocumentDetailItemProps) => {
        return (
          <p className="text-right">
            {numberToMoneyAdapter({
              value: rowData?.itemEditData?.subtotal ?? rowData?.subtotal,
            })}
          </p>
        );
      },
    },
    {
      header: "Descuentos",
      body: (rowData: IElectronicDocumentDetailItemProps) => {
        let subtotal = rowData.subtotal;
        return rowData?.itemDiscounts?.length > 0 ? (
          <div className="flex flex-col gap-2">
            {rowData?.itemDiscounts?.map((discount) => {
              const descuentoValue =
                subtotal * (discount?.promotionPercentage || 0);
              subtotal = subtotal - descuentoValue;
              return (
                <Chip
                  className="min-w-max"
                  key={discount.productPromotionId}
                  label={
                    numberToPercentageAdapter({
                      decimalValue: discount?.promotionPercentage || 0,
                    }) +
                    " - " +
                    numberToMoneyAdapter({ value: descuentoValue })
                  }
                />
              );
            })}
          </div>
        ) : (
          <p className="text-center">-</p>
        );
      },
    },
    {
      header: "Total descuento",
      body: (rowData: IElectronicDocumentDetailItemProps) => {
        return (
          <p className="text-right">
            {numberToMoneyAdapter({
              value:
                rowData?.itemEditData?.discountTotalValue ??
                rowData?.discountTotalValue,
            })}
          </p>
        );
      },
    },
    {
      header: "Subtotal con descuento",
      body: (rowData: IElectronicDocumentDetailItemProps) => {
        return (
          <p className="text-right">
            {numberToMoneyAdapter({
              value:
                rowData?.itemEditData?.subtotalWithDiscount ??
                rowData?.subtotalWithDiscount,
            })}
          </p>
        );
      },
    },
    {
      header: "Impuestos",
      body: (rowData: IElectronicDocumentDetailItemProps) => {
        return <TaxValuesTableComponent tableData={rowData.taxValues} />;
      },
    },
    {
      header: "Impuesto total",
      body: (rowData: IElectronicDocumentDetailItemProps) => {
        return rowData?.totalTaxValue ? (
          <p className="text-right">
            {numberToMoneyAdapter({
              value: rowData?.totalTaxValue,
            })}
          </p>
        ) : (
          <p className="text-center">
            {DefaultValues.DEFAULT_DESCRIPTION_TEXT}
          </p>
        );
      },
    },
    {
      header: "Total con impuestos",
      body: (rowData: IElectronicDocumentDetailItemProps) => {
        return (
          <p className="text-right">
            {numberToMoneyAdapter({
              value:
                rowData?.itemEditData?.subtotalWithDiscountAndIVA ??
                rowData?.subtotalWithDiscountAndIVA,
              numberOfDecimals: 2,
            })}
          </p>
        );
      },
    },
    {
      header: "Acciones",
      rowEditor: allowEdit,
      colSpan: 2,
      alignHeader: "center",
      bodyClassName: isEditRow ? "" : "p-right-8px",
      bodyStyle: {
        minWidth: !isEditRow ? "56px" : "112px",
      },
    },
    {
      headerClassName: "hidden",
      rowEditor: allowEdit,
      bodyClassName: isEditRow ? "hidden" : "p-left-8px",
      bodyStyle: {
        width: !isEditRow ? "56px" : "",
      },
      body: (rowData: IElectronicDocumentDetailItemProps) => {
        return (
          <CustomButtonComponent
            iconTextComponentProps={{
              iconComponentProps: {
                iconElementProps: {
                  iconName: "trash",
                  iconProps: {
                    style: {
                      margin: "auto",
                    },
                  },
                  containerIconProps: { className: "flex h-full w-full" },
                },
              },
              iconTextContainerProps: { className: "flex h-full w-full" },
            }}
            customButtonContainerProps={{}}
            buttonProps={{
              className: "p-row-editor-init p-0",
              onClick: () => {
                onRowDeleteComplete(rowData?.itemId);
              },
            }}
          />
        );
      },
    },
  ];

  return (
    <>
      <AsyncSelectOptionSearchComponent
        clearInputValue={clearProductSearch}
        setClearInputValue={setClearProductSearch}
        selectOptionInputComponentProps={{
          titleTextComponentProps: {
            text: "Buscar y seleccionar ítem a agregar:",
          },
          inputDataComponentProps: {
            placeholder: "Nombre/Código",
            options: allProductByTextSearch,
            optionLabel: "name",
            onChange: (data) => {
              if (data?.value?.productId) {
                addNewItem(data?.value);
                setClearProductSearch(true);
              }
            },
          },
          componentContainerProps: {
            className: "max-w-96 flex flex-col gap-1",
          },
        }}
        loading={isPendingAllProductByTextSearch}
        asyncSearchFunction={(eventData) =>
          searchProductByText(eventData?.value || "")
        }
      />
      <TableComponent
        columns={colums}
        dataTableProps={{
          className: "min-h-fit",
          value: taxDocumentDetailItems,
          editMode: "row",
          onRowEditInit: (event: DataTableRowEditEvent) => {
            setItemEditData(event?.data as IElectronicDocumentDetailItemProps);
            setIsEditRow(true);
          },
          onRowEditComplete: (data: DataTableRowEditCompleteEvent) =>
            onRowEditComplete(data),
          onRowEditCancel: (event: DataTableRowEditEvent) => {
            setTimeout(() => {
              updateItemCalculationsByQuantityNumber(event.index, "cancel", 0);
              setItemEditData(undefined);
              setIsEditRow(false);
            });
          },
        }}
      />
    </>
  );
};

export default TaxDocumentDetailTableComponent;
