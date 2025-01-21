import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import SelectOptionInputComponent from "@molecules/data-inputs/select-option-input.component";
import TextInputComponent from "@molecules/data-inputs/text-input.component";
import { UseFormReturn } from "react-hook-form";

export const ClientFormComponent = ({
  useFormClient,
  allIdentificationTypes,
  allClientTypes,
}: {
  useFormClient: UseFormReturn<any>;
  allIdentificationTypes: ICatalogValueProps[] | undefined;
  allClientTypes: ICatalogValueProps[] | undefined;
}) => {
  const { setValue, watch, register } = useFormClient;

  return (
    <div className="flex flex-wrap w-full gap-4">
      <SelectOptionInputComponent
        titleTextComponentProps={{ text: "Tipo de cliente: *" }}
        inputDataComponentProps={{
          options: allClientTypes || [],
          optionLabel: "name",
          optionValue: "code",
          placeholder: "seleccionar",
          onChange: (data) => {
            setValue("clientTypeCode", data?.value, { shouldDirty: true });
          },
          value: watch("clientTypeCode") || "",
        }}
      />
      <SelectOptionInputComponent
        titleTextComponentProps={{ text: "Tipo de identificación: *" }}
        inputDataComponentProps={{
          options: allIdentificationTypes,
          optionLabel: "name",
          optionValue: "code",
          placeholder: "seleccionar",
          onChange: (data) => {
            setValue("identificationTypeCode", data?.value, {
              shouldDirty: true,
            });
          },
          value: watch("identificationTypeCode") || "",
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: "Identificación: *",
        }}
        inputDataComponentProps={{
          placeholder: "Ej.: 1781234567001",
          onChange: (event) => {
            setValue("identificationNumber", event?.target?.value, {
              shouldDirty: true,
            });
          },
          value: watch("identificationNumber") || "",
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: "Nombre de cliente: *",
        }}
        inputDataComponentProps={{
          placeholder: "Ej.: John Doe",
          onChange: (event) => {
            setValue("fullName", event?.target?.value, { shouldDirty: true });
          },
          value: watch("fullName") || "",
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: "Correo electrónico: *",
        }}
        inputDataComponentProps={{
          placeholder: "Ej.: jdoe@gmail.com",
          onChange: (event) => {
            setValue("email", event?.target?.value, { shouldDirty: true });
          },
          value: watch("email") || "",
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: "Celular: *",
        }}
        inputDataComponentProps={{
          placeholder: "Ej.: 022697256",
          onChange: (event) => {
            setValue("mobilePhone", event?.target?.value, {
              shouldDirty: true,
            });
          },
          value: watch("mobilePhone") || "",
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: "Dirección: *",
        }}
        inputDataComponentProps={{
          placeholder: "Ej.: Av. Maldonado km 11.5",
          onChange: (event) => {
            setValue("completeAddress", event?.target?.value, {
              shouldDirty: true,
            });
          },
          value: watch("completeAddress") || "",
        }}
      />
    </div>
  );
};
