import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import DateInputComponent from "@molecules/data-inputs/date-input.component";
import SelectOptionInputComponent from "@molecules/data-inputs/select-option-input.component";
import TitleDescriptionComponent from "@molecules/textset/title-description.component";
import { UseFormReturn } from "react-hook-form";
import { IElectronicDocumentFormDataProps } from "../interfaces/electronic-document-form.interface";
import { PaymentMethodModule } from "@modules/electronic-documents/shared/submodules/payment-method/module";

const ElectronicDocumentInformationSectionComponent = ({
  isWebPlatform,
  useFormElectronicDocument,
  allCurrencyTypes,
}: {
  isWebPlatform: boolean;
  allCurrencyTypes: ICatalogValueProps[];
  useFormElectronicDocument: UseFormReturn<IElectronicDocumentFormDataProps>;
  allPaymentMethods: ICatalogValueProps[];
}): JSX.Element => {
  const {
    setValue,
    watch,
    formState: { errors },
  } = useFormElectronicDocument;
  return (
    <div
      className={isWebPlatform ? "panel-container" : "flex flex-col px-6 py-4"}
    >
      <div
        className={
          isWebPlatform ? "grid-row-columns" : "flex flex-col-reverse gap-4"
        }
      >
        <DateInputComponent
          componentContainerProps={{
            className: `${isWebPlatform ? "" : "min-w-full"}`,
          }}
          titleTextComponentProps={{
            text: "Fecha emisión: *",
          }}
          inputDataComponentProps={{
            placeholder: "Seleccionar...",
            onChange: (data) => {
              setValue("emitionDate", data?.value);
            },
            maxDate: new Date(),
            value: watch("emitionDate"),
          }}
          errorComponentProps={{ text: errors?.emitionDate?.message }}
        />
        <SelectOptionInputComponent
          componentContainerProps={{
            className: `${isWebPlatform ? "" : "min-w-full"}`,
          }}
          titleTextComponentProps={{
            text: "Tipo de moneda: *",
          }}
          errorComponentProps={{ text: errors?.currencyCode?.message }}
          inputDataComponentProps={{
            options: allCurrencyTypes.sort((a, b) => {
              if (a.name > b.name) return 1;
              if (a.name < b.name) return -1;
              return 0;
            }),
            placeholder: "Seleccionar...",
            optionLabel: "name",
            optionValue: "code",
            onChange: (data) => {
              setValue("currencyCode", data?.value);
            },
            value: watch("currencyCode"),
          }}
        />
        <TitleDescriptionComponent
          titleDescriptionContainerProps={{
            className: isWebPlatform ? undefined : "",
          }}
          titleTextComponentProps={{
            text: "Tipo emisión:",
          }}
          descriptionTextComponentProps={{
            text: "Indisponibilidad SRI",
          }}
        />
      </div>
      <div>
        <PaymentMethodModule
          getAllPaymentMethodValues={() =>
            useFormElectronicDocument.watch("paymentMethod")
          }
          setAllPaymentMethodValues={(data) =>
            useFormElectronicDocument.setValue("paymentMethod", data)
          }
          tableData={useFormElectronicDocument.watch("paymentMethod")}
        />
      </div>
    </div>
  );
};

export default ElectronicDocumentInformationSectionComponent;
