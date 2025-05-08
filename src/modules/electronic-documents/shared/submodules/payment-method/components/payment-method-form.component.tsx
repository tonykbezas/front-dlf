import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import SelectOptionInputComponent from "@molecules/data-inputs/select-option-input.component";
import { UseFormReturn } from "react-hook-form";
import CustomButtonComponent from "@atoms/buttons/custom-button.component";
import { useAppState } from "@contexts/app-state.context";
import { Dispatch, SetStateAction } from "react";
import { IPaymentMethodFormProps } from "../interfaces/payment-method-form.interface";
import NumberInputComponent from "@molecules/data-inputs/number-input.component";
import { showPaymentTermInputsBySRICode } from "@constants/payment-method/payment-method-form.const";

export const PaymentMethodFormFormComponent = ({
  isSavingPaymentMethodData,
  useFormPaymentMethod,
  allPaymentMethodTypes,
  allTimeUnitTypes,
  setOpenPaymentMethodForm,
  onSubmitSaveEmissionPointsPaymentMethod,
}: {
  isSavingPaymentMethodData: boolean;
  useFormPaymentMethod: UseFormReturn<IPaymentMethodFormProps>;
  allPaymentMethodTypes: ICatalogValueProps[];
  allTimeUnitTypes: ICatalogValueProps[];
  setOpenPaymentMethodForm: Dispatch<SetStateAction<boolean>>;
  onSubmitSaveEmissionPointsPaymentMethod: (
    e?: React.BaseSyntheticEvent
  ) => Promise<void>;
}) => {
  const { platform } = useAppState();
  const {
    setValue,
    watch,
    formState: { errors },
  } = useFormPaymentMethod;

  return (
    <div className="flex flex-col">
      <div className="flex flex-col w-full gap-4 py-2">
        <SelectOptionInputComponent
          errorComponentProps={{
            text: errors?.paymentMethodType?.message,
          }}
          componentContainerProps={{ className: "w-full" }}
          titleTextComponentProps={{
            text: "Método de pago:",
          }}
          onlyInput={true}
          inputDataComponentProps={{
            options: allPaymentMethodTypes,
            optionLabel: "name",
            placeholder: "Seleccionar...",
            onChange: (data) => {
              setValue("paymentMethodType", data?.value, {
                shouldDirty: true,
              });
            },
            value: watch("paymentMethodType"),
            useOptionAsValue: true,
            required: true,
            emptyFilterMessage: "No se encontraron resultados",
            emptyMessage: "No se encontraron resultados",
          }}
        />
        <NumberInputComponent
          errorComponentProps={{
            text: errors?.paymentValue?.message,
          }}
          componentContainerProps={{ className: "w-full" }}
          titleTextComponentProps={{
            text: "Valor del pago: *",
          }}
          inputDataComponentProps={{
            placeholder: "Ej.: $1000000.00",
            onChange: (event) => {
              setValue("paymentValue", event.value || 0, {
                shouldDirty: true,
              });
            },
            value: watch("paymentValue") || 0,
            mode: "currency",
            currency: "USD",
          }}
        />
        {showPaymentTermInputsBySRICode.includes(
          watch("paymentMethodType")?.value || ""
        ) && (
          <>
            <NumberInputComponent
              errorComponentProps={{
                text: errors?.paymentValue?.message,
              }}
              componentContainerProps={{ className: "w-full" }}
              titleTextComponentProps={{
                text: "Plazo: *",
              }}
              inputDataComponentProps={{
                placeholder: "Ej.: 1",
                onChange: (event) => {
                  setValue("paymentValue", event.value || 0, {
                    shouldDirty: true,
                  });
                },
                value: watch("paymentValue") || 0,
              }}
            />
            <SelectOptionInputComponent
              errorComponentProps={{
                text: errors?.paymentMethodType?.message,
              }}
              componentContainerProps={{ className: "w-full" }}
              titleTextComponentProps={{
                text: "Unidad de tiempo:",
              }}
              onlyInput={true}
              inputDataComponentProps={{
                options: allTimeUnitTypes,
                optionLabel: "name",
                placeholder: "Seleccionar...",
                onChange: (data) => {
                  setValue("timeUnitType", data?.value, {
                    shouldDirty: true,
                  });
                },
                value: watch("timeUnitType"),
                required: true,
                emptyFilterMessage: "No se encontraron resultados",
                emptyMessage: "No se encontraron resultados",
              }}
            />
          </>
        )}
      </div>

      <div
        className={
          (platform === "web"
            ? "flex items-center justify-end space-x-2 rtl:space-x-reverse"
            : "w-full flex flex-col-reverse gap-4") + " pt-6"
        }
      >
        <CustomButtonComponent
          buttonProps={{
            label: "Cancelar",
            className: platform === "web" ? undefined : "w-full",
            outlined: true,
            disabled: isSavingPaymentMethodData,
            onClick: () => {
              setOpenPaymentMethodForm(false);
            },
          }}
        />
        <CustomButtonComponent
          buttonProps={{
            label: "Guardar",
            className: platform === "web" ? undefined : "w-full",
            disabled: isSavingPaymentMethodData,
            onClick: onSubmitSaveEmissionPointsPaymentMethod,
          }}
        />
      </div>
    </div>
  );
};
