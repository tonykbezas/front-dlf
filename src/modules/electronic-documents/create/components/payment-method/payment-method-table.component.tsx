import CustomButtonComponent from "@atoms/buttons/custom-button.component";
import { useAppState } from "@contexts/app-state.context";
import { IColumnComponentProps } from "@interfaces/global.interface";
import DialogComponent from "@molecules/dialog/dialog.component";
import { TableComponent } from "@molecules/tables/table.component";
import TitleActionComponent from "@molecules/textset/title-action.component";
import { Button } from "primereact/button";
import ProgressSpinnerComponent from "@atoms/progress-spinner/progress-spinner.component";
import { PaymentMethodFormFormComponent } from "./payment-method-form.component";
import { usePaymentMethod } from "../../hooks/use-payment-method.hook";
import { IElectronicDocumentFormDataProps } from "../../interfaces/electronic-document-form.interface";
import { UseFormReturn } from "react-hook-form";
import { IPaymentMethodFormProps } from "../../interfaces/payment-method-form.interface";
import { numberToMoneyAdapter } from "@utils/adapters/number-value.adapter";

export const PaymentMethodTableComponent = ({
  useFormElectronicDocument,
}: {
  useFormElectronicDocument: UseFormReturn<IElectronicDocumentFormDataProps>;
}) => {
  const { platform } = useAppState();
  const {
    allPaymentMethodTypes,
    allTimeUnitTypes,
    isLoading,
    isSavingPaymentData,
    useFormPaymentMethod,
    openPaymentMethodForm, 
    handleSubmitPaymentMethodData,
    setOpenPaymentMethodForm,
  } = usePaymentMethod({
    useFormElectronicDocument: useFormElectronicDocument,
  });
  const columns: IColumnComponentProps[] = [
    {
      header: "Forma de pago",
      body: (rowData: IPaymentMethodFormProps) => {
        return <p>{rowData?.paymentMethodType?.name || ""}</p>;
      },
    },
    {
      header: "Valor del pago",
      body: (rowData: IPaymentMethodFormProps) => {
        return (
          <p className="text-right">
            {numberToMoneyAdapter({
              value: rowData?.paymentValue,
            })}
          </p>
        );
      },
    },
    {
      header: "Plazo",
      body: (rowData: IPaymentMethodFormProps) => {
        return <p className="text-center">{rowData?.paymentTerm || "N/A"}</p>;
      },
    },
    {
      header: "Unidad de tiempo",
      body: (rowData: IPaymentMethodFormProps) => {
        return (
          <p className="text-center">{rowData?.timeUnitType?.name || "N/A"}</p>
        );
      },
    },
    {
      header: "Acciones",
      align: "center",
      body: (rowData: IPaymentMethodFormProps, { rowIndex }) => {
        return (
          <div className="flex flex-row justify-center gap-4">
            <Button
              icon="pi pi-pencil"
              onClick={() => {
                useFormPaymentMethod.reset({
                  index: rowIndex,
                  paymentMethodType: rowData?.paymentMethodType,
                  paymentValue: Number(rowData?.paymentValue || 0),
                  paymentTerm:
                    rowData?.paymentTerm === null ||
                    rowData?.paymentTerm === undefined
                      ? undefined
                      : Number(rowData?.paymentTerm),
                  timeUnitType: rowData?.timeUnitType,
                });
                setOpenPaymentMethodForm(true);
              }}
              className="border py-2 border-{var(--primary-color)}"
            />
          </div>
        );
      },
    },
  ];

  return (
    <>
      <DialogComponent
        className={`${
          platform === "web" ? "min-w-max flex flex-col" : "w-full"
        } text-base rounded-lg`}
        opened={openPaymentMethodForm}
        onBackdropClick={setOpenPaymentMethodForm}
        title="Información de pago"
        titleFontSizeMaterial="text-lg font-bold"
        titleFontSizeIos="text-lg font-bold"
        content={
          <PaymentMethodFormFormComponent
            allPaymentMethodTypes={allPaymentMethodTypes || []}
            allTimeUnitTypes={allTimeUnitTypes || []}
            useFormPaymentMethod={useFormPaymentMethod}
            isSavingPaymentMethodData={isSavingPaymentData}
            setOpenPaymentMethodForm={setOpenPaymentMethodForm}
            onSubmitSaveEmissionPointsPaymentMethod={
              handleSubmitPaymentMethodData
            }
          />
        }
      />

      {isLoading ? (
        <ProgressSpinnerComponent
          progressSpinnerContainerProps={{
            className:
              "w-full h-full flex justify-center items-center flex-col gap-2",
          }}
          showMessage={true}
        />
      ) : (
        <div className="flex flex-col gap-4 pt-4">
          <TitleActionComponent
            titleDescriptionContainerProps={{
              className:
                "statusbar-contianer flex justify-between flex-wrap gap-2 py-1",
            }}
            titleTextComponentProps={{
              textType: "h2",
              text: "Información de pagos",
              textProps: {
                className: "truncate font-bold min-w-max text-lg",
              },
            }}
            titleActionsContainerProps={{
              className: ` ${
                platform === "web"
                  ? "flex justify-end flex-wrap"
                  : "w-full overflow-x-auto"
              } gap-2`,
            }}
            actionButtons={
              <div
                className={`gap-2 ${
                  platform === "web"
                    ? "flex justify-end flex-wrap"
                    : "min-w-max grid grid-flow-col auto-cols-max place-content-center"
                }`}
              >
                <CustomButtonComponent
                  buttonProps={{
                    label: "Agregar método de pago",
                    icon: "pi pi-money-bill",
                    disabled: isLoading,
                    onClick: () => {
                      useFormPaymentMethod.reset({
                        index: -1,
                        paymentMethodType: undefined,
                        paymentValue: 0,
                        paymentTerm: undefined,
                        timeUnitType: undefined,
                      });
                      setOpenPaymentMethodForm(true);
                    },
                  }}
                />
              </div>
            }
          />
          <div className="w-full flex justify-center items-center">
            <TableComponent
              columns={columns}
              dataTableProps={{
                // className: "w-full max-w-3xl !min-h-full",
                className: "w-full !min-h-full",
                value: useFormElectronicDocument.watch("paymentMethod") || [],
                loading: isLoading,
              }}
            />
          </div>
        </div>
      )}
    </>
  );
};
