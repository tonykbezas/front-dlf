import CustomButtonComponent from "@atoms/buttons/custom-button.component";
import { useAppState } from "@contexts/app-state.context";
import { IColumnComponentProps } from "@interfaces/global.interface";
import { Button } from "primereact/button";
import { numberToMoneyAdapter } from "@utils/adapters/number-value.adapter";
import { DataTableWithPopUpFomrComponent } from "@organisms/forms/data-table-with-pop-up-form.component";
import { usePaymentMethod } from "@modules/electronic-documents/shared/submodules/payment-method/hooks/use-payment-method.hook";
import { PaymentMethodFormFormComponent } from "./components/payment-method-form.component";
import { IPaymentMethodFormProps } from "@modules/electronic-documents/shared/submodules/payment-method/interfaces/payment-method-form.interface";

export const PaymentMethodModule = ({
  tableData,
  getAllPaymentMethodValues,
  setAllPaymentMethodValues,
}: {
  tableData: IPaymentMethodFormProps[] | undefined;
  getAllPaymentMethodValues: () => IPaymentMethodFormProps[] | undefined;
  setAllPaymentMethodValues: (
    data: IPaymentMethodFormProps[] | undefined
  ) => void;
}) => {
  const { platform } = useAppState();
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
      align: "center",
      body: (rowData: IPaymentMethodFormProps) => {
        return <p className="text-center">{rowData?.paymentTerm || "N/A"}</p>;
      },
    },
    {
      header: "Unidad de tiempo",
      align: "center",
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
    getAllPaymentMethodValues: getAllPaymentMethodValues,
    setAllPaymentMethodValues: setAllPaymentMethodValues,
  });

  return (
    <DataTableWithPopUpFomrComponent
      title="Tabla de pagos"
      titlePopUp="Información de pago"
      columns={columns}
      openPopUpForm={openPaymentMethodForm}
      setOpenPopUpForm={setOpenPaymentMethodForm}
      popUpForm={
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
      isLoadingTableData={isLoading}
      titleActionButtons={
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
      tableData={tableData || []}
    />
  );
};
