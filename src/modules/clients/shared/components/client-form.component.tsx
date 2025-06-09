import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import SelectOptionInputComponent from "@molecules/data-inputs/select-option-input.component";
import TextInputComponent from "@molecules/data-inputs/text-input.component";
import { UseFormReturn } from "react-hook-form";
import { IClientFormProps } from "../interfaces/client-form.interface";
import { ITransmitterUserProps } from "@core/transmitter-user/transmitter-user.interface.domain";

export const ClientFormComponent = ({
  allTransmitterByUserId,
  allIdentificationTypes,
  allClientTypes,
  useFormClient,
}: {
  allTransmitterByUserId: ITransmitterUserProps[];
  useFormClient: UseFormReturn<IClientFormProps>;
  allIdentificationTypes: ICatalogValueProps[];
  allClientTypes: ICatalogValueProps[];
}) => {
  const {
    setValue,
    watch,
    formState: { errors },
  } = useFormClient;

  return (
    <div className="flex flex-wrap w-full gap-4">
      <SelectOptionInputComponent
        titleTextComponentProps={{
          text: "Emisor: *",
        }}
        errorComponentProps={{ text: errors?.transmitterId?.message }}
        inputDataComponentProps={{
          options: allTransmitterByUserId,
          optionLabel: "transmitter.businessName",
          optionValue: "transmitterId",
          // disabled: allTransmitterByUserId?.length === 1,
          valueTemplate: (item) => {
            if (!item) {
              return (
                <span className="p-dropdown-placeholder">Seleccionar...</span>
              );
            }
            return (
              <span>
                {item?.transmitter?.rucNumber +
                  " - " +
                  item?.transmitter?.businessName}
              </span>
            );
          },
          itemTemplate: (item) => {
            return (
              <span>
                {item.transmitter.rucNumber +
                  " - " +
                  item.transmitter.businessName}
              </span>
            );
          },
          placeholder: "Seleccionar...",
          onChange: (data) => {
            setValue("transmitterId", data?.value);
          },
          value: watch("transmitterId"),
          filter: true,
        }}
      />
      <SelectOptionInputComponent
        errorComponentProps={{ text: errors?.clientTypeCode?.message }}
        titleTextComponentProps={{ text: "Tipo de cliente: *" }}
        inputDataComponentProps={{
          options: allClientTypes || [],
          optionLabel: "name",
          optionValue: "code",
          placeholder: "Seleccionar",
          onChange: (data) => {
            setValue("clientTypeCode", data?.value, { shouldDirty: true });
          },
          value: watch("clientTypeCode") || "",
        }}
      />
      <SelectOptionInputComponent
        errorComponentProps={{ text: errors?.identificationTypeCode?.message }}
        titleTextComponentProps={{ text: "Tipo de identificación: *" }}
        inputDataComponentProps={{
          options: allIdentificationTypes,
          optionLabel: "name",
          optionValue: "code",
          placeholder: "Seleccionar",
          onChange: (data) => {
            setValue("identificationTypeCode", data?.value, {
              shouldDirty: true,
            });
          },
          value: watch("identificationTypeCode") || "",
        }}
      />
      <TextInputComponent
        errorComponentProps={{ text: errors?.identificationNumber?.message }}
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
        errorComponentProps={{ text: errors?.fullName?.message }}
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
        errorComponentProps={{ text: errors?.email?.message }}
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
        errorComponentProps={{ text: errors?.mobilePhone?.message }}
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
        errorComponentProps={{ text: errors?.completeAddress?.message }}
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
