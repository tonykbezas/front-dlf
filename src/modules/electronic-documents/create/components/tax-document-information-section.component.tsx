import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import DateInputComponent from "@molecules/data-inputs/date-input.component";
import SelectOptionInputComponent from "@molecules/data-inputs/select-option-input.component";
import TitleDescriptionComponent from "@molecules/textset/title-description.component";
import { UseFormReturn } from "react-hook-form";
import { IElectronicDocumentFormDataProps } from "../interfaces/electronic-document-form.interface";
import { PaymentMethodTableComponent } from "./payment-method/payment-method-table.component";

const TaxDocumentInformationSectionComponent = ({
  isWebPlatform,
  useFormElectronicDocument,
  allPaymentMethods,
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
        {/* <SelectOptionInputComponent
          componentContainerProps={{
            className: `${isWebPlatform ? '' : 'min-w-full'}`,
          }}
          titleTextComponentProps={{
            text: 'Metodo de pago: *',
          }}
          errorComponentProps={{ text: errors?.paymentMethod?.message }}
          inputDataComponentProps={{
            options: allPaymentMethods.sort((a, b) => {
              if (a.name > b.name) return 1;
              if (a.name < b.name) return -1;
              return 0;
            }),
            placeholder: 'Seleccionar...',
            optionLabel: 'name',
            useOptionAsValue: true,
            onChange: (data) => {
              setValue('paymentMethod', data?.value);
            },
            value: watch('paymentMethod'),
          }}
        /> */}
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

        {/* <TextAreaInputComponent
          titleTextComponentProps={{
            text: 'Test:',
          }}
          errorComponentProps={{ text: errors?.test?.message }}
          inputDataComponentProps={{
            value: watch('test'),
          }}
        /> */}
        {/* <TextAreaInputComponent
          titleTextComponentProps={{
            text: 'Test',
          }}
          errorComponentProps={{ text: errors?.test?.message }}
          inputDataComponentProps={{
            placeholder: 'Ej.: Test',
            rows: 5,
            className: 'w-full',
            onChange: (data) => {
              setValue('test', data?.target?.value || undefined);
            },
            value: watch('test'),
          }}
          componentContainerProps={{
            className: 'flex flex-col gap-px w-full',
          }}
        /> */}
        {/* <SwitchInputComponent
          titleTextComponentProps={{
            text: 'Test',
          }}
          errorComponentProps={{ text: errors?.test?.message }}
          inputDataComponentProps={{
            switchComponentProps: {
              checked: watch('test'),
              onChange: (data) => {
                setValue('test', data?.value);
              },
            },
          }}
        /> */}
        {/* <NumberInputComponent
          titleTextComponentProps={{
            text: 'Test',
          }}
          inputDataComponentProps={{
            value: watch('test'),
            onChange: (data) => {
              setValue('test', data?.value);
            },
          }}
          errorComponentProps={{ text: errors?.test?.message }}
        /> */}
        {/* <AsyncSelectOptionSearchComponent
          selectOptionInputComponentProps={{
            titleTextComponentProps: {
              text: 'Buscar y seleccionar ítem a agregar:',
            },
            inputDataComponentProps: {
              placeholder: 'Nombre/Código',
              options: [
                { id: 1, name: 'New York', value: 'NY' },
                {  id: 2, name: 'Rome', value: 'RM' },
                {  id: 3, name: 'London', value: 'LDN' },
                {  id: 4, name: 'Istanbul', value: 'IST' },
                {  id: 5, name: 'Paris', value: 'PRS' },
              ],
              optionLabel: 'name',
              onChange: (data) => {
                setValue('test', data?.value?.id);
              },
            },
            componentContainerProps: {
              className: 'max-w-96 flex flex-col gap-1',
            },
            errorComponentProps: { text: errors?.test?.message },
          }}
          loading={false}
          asyncSearchFunction={(eventData) => [
            { name: 'New York', code: 'NY' },
            { name: 'Rome', code: 'RM' },
            { name: 'London', code: 'LDN' },
            { name: 'Istanbul', code: 'IST' },
            { name: 'Paris', code: 'PRS' },
          ]}
        /> */}
      </div>
      <div>
        <PaymentMethodTableComponent
          useFormElectronicDocument={useFormElectronicDocument}
        />
      </div>
    </div>
  );
};

export default TaxDocumentInformationSectionComponent;
