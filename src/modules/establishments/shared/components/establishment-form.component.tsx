import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import { IEstablishmentProps } from "@core/establishment/establishment.interface.domain";
import SelectOptionInputComponent from "@molecules/data-inputs/select-option-input.component";
import TextInputComponent from "@molecules/data-inputs/text-input.component";
import { UseFormReturn } from "react-hook-form";
import { IEstablishmentFormProps } from "../interfaces/establishment-form.interface";
import { ITransmitterUserProps } from "@core/transmitter-user/transmitter-user.interface.domain";

export interface IEstablishmentEditValues {
  establishment: IEstablishmentProps | undefined;
  isPendingEstablishment: boolean;
}

export const EstablishmentFormComponent = ({
  useFormEstablishment,
  allTransmitterByUserId,
  allEstablishmentTypes,
}: {
  useFormEstablishment: UseFormReturn<IEstablishmentFormProps>;
  allTransmitterByUserId: ITransmitterUserProps[];
  allEstablishmentTypes: ICatalogValueProps[];
}) => {
  const {
    setValue,
    watch,
    formState: { errors },
  } = useFormEstablishment;

  console.log({allTransmitterByUserId});

  return (
    <div className="grid-row-columns">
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
        titleTextComponentProps={{
          text: "Tipo de establecimiento: *",
        }}
        errorComponentProps={{ text: errors?.establishmentTypeCode?.message }}
        inputDataComponentProps={{
          options: allEstablishmentTypes,
          optionLabel: "name",
          optionValue: "code",
          placeholder: "Seleccionar...",
          onChange: (data) => {
            setValue("establishmentTypeCode", data?.value);
          },
          value: watch("establishmentTypeCode"),
        }}
      />
      <TextInputComponent
        errorComponentProps={{ text: errors?.code?.message }}
        titleTextComponentProps={{
          text: "Código del establecimiento: *",
        }}
        inputDataComponentProps={{
          placeholder: "Ej.: 001",
          onChange: (event) => {
            setValue("code", event?.target?.value);
          },
          value: watch("code") || "",
        }}
      />
      <TextInputComponent
        errorComponentProps={{ text: errors?.name?.message }}
        titleTextComponentProps={{
          text: "Nombre: *",
        }}
        inputDataComponentProps={{
          placeholder: "Ej.: Deleyf Matriz",
          onChange: (event) => {
            setValue("name", event?.target?.value);
          },
          value: watch("name") || "",
        }}
      />
      <TextInputComponent
        errorComponentProps={{ text: errors?.mainStreet?.message }}
        titleTextComponentProps={{
          text: "Calle principal: *",
        }}
        inputDataComponentProps={{
          placeholder: "Ej.: Av. 12 de Octubre",
          onChange: (event) => {
            setValue("mainStreet", event?.target?.value);
          },
          value: watch("mainStreet") || "",
        }}
      />
      <TextInputComponent
        errorComponentProps={{ text: errors?.secondaryStreet?.message }}
        titleTextComponentProps={{
          text: "Calle secundaria:",
        }}
        inputDataComponentProps={{
          placeholder: "Ej.: Avenida Patria",
          onChange: (data) => {
            setValue("secondaryStreet", data?.target?.value);
          },
          value: watch("secondaryStreet") || "",
        }}
      />
      <TextInputComponent
        errorComponentProps={{ text: errors?.houseNumber?.message }}
        titleTextComponentProps={{
          text: "Numeración:",
        }}
        inputDataComponentProps={{
          placeholder: "Ej.: OE1-234",
          onChange: (data) => {
            setValue("houseNumber", data?.target?.value);
          },
          value: watch("houseNumber") || "",
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: "Dirección completa:",
        }}
        inputDataComponentProps={{
          disabled: true,
          placeholder: "",
          className: "border-none",
          value:
            (watch("mainStreet") || "") +
            " " +
            (watch("secondaryStreet") || "") +
            " " +
            (watch("houseNumber") || ""),
        }}
      />
      <TextInputComponent
        errorComponentProps={{ text: errors?.urlWeb?.message }}
        titleTextComponentProps={{
          text: "URL sitio web:",
        }}
        inputDataComponentProps={{
          placeholder: "Ej.: www.deleyf.com",
          onChange: (data) => {
            setValue("urlWeb", data?.target?.value);
          },
          value: watch("urlWeb") || "",
        }}
      />
    </div>
  );
};
