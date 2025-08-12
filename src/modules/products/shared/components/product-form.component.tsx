import TextInputComponent from "@molecules/data-inputs/text-input.component";
import { UseFormReturn } from "react-hook-form";
import SelectOptionInputComponent from "@molecules/data-inputs/select-option-input.component";
import TitleDescriptionComponent from "@molecules/textset/title-description.component";
import { Chip } from "primereact/chip";
import {
  calculateValueDollarWithTax,
  numberToPercentageAdapter,
} from "@utils/adapters/number-value.adapter";
import { IProductFormProps } from "../interfaces/product-form.interface";
import { ITaxProps } from "@core/tax/tax.interface.domain";
import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import { ITransmitterUserProps } from "@core/transmitter-user/transmitter-user.interface.domain";
import { IEstablishmentProps } from "@core/establishment/establishment.interface.domain";
import TextComponent from "@atoms/texts/text.component";
import NumberInputComponent from "@molecules/data-inputs/number-input.component";

export const ProductFormComponent = ({
  allTaxes,
  allProductTypes,
  allEstablishmentsByTransmitterId,
  allTransmittersByUserId,
  isUpdate,
  useFormProduct,
  findEstablishmentByTransmitterSelected,
}: {
  allTaxes: ITaxProps[];
  allProductTypes: ICatalogValueProps[];
  allTransmittersByUserId: ITransmitterUserProps[];
  allEstablishmentsByTransmitterId: IEstablishmentProps[];
  isUpdate?: boolean;
  useFormProduct: UseFormReturn<IProductFormProps>;
  findEstablishmentByTransmitterSelected: (
    transmitterId: string
  ) => Promise<void>;
}) => {
  const {
    setValue,
    watch,
    formState: { errors },
  } = useFormProduct;

  return (
    <div className="flex flex-col gap-4">
      <div className="grid-row-columns">
        <SelectOptionInputComponent
          titleTextComponentProps={{
            text: "Emisor: *",
          }}
          errorComponentProps={{ text: errors?.transmitterId?.message }}
          inputDataComponentProps={{
            options: allTransmittersByUserId,
            optionLabel: "transmitter.businessName",
            optionValue: "transmitterId",
            // disabled: allTransmittersByUserId?.length === 1,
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
              findEstablishmentByTransmitterSelected(data?.value);
            },
            value: watch("transmitterId"),
            filter: true,
          }}
        />
        <SelectOptionInputComponent
          titleTextComponentProps={{
            text: "Establecimiento: *",
          }}
          errorComponentProps={{ text: errors?.establishmentId?.message }}
          inputDataComponentProps={{
            options: allEstablishmentsByTransmitterId,
            optionValue: "establishmentId",
            // disabled:
            //   allEstablishmentsByTransmitterId?.length === 1 ||
            //   !Boolean(watch("establishmentId")),
            valueTemplate: (item) => {
              if (!item) {
                return (
                  <span className="p-dropdown-placeholder">Seleccionar...</span>
                );
              }
              return <span>{item.code + " - " + item.name}</span>;
            },
            itemTemplate: (item) => {
              return <span>{item.code + " - " + item.name}</span>;
            },
            placeholder: "Seleccionar...",
            onChange: (data) => {
              setValue("establishmentId", data?.value);
            },
            value: watch("establishmentId"),
            filter: true,
          }}
        />
      </div>
      <div className="grid-row-columns">
        <SelectOptionInputComponent
          errorComponentProps={{ text: errors?.productTypeCode?.message }}
          titleTextComponentProps={{
            text: "Tipo:",
          }}
          inputDataComponentProps={{
            options: allProductTypes,
            optionLabel: "name",
            optionValue: "code",
            placeholder: "Seleccionar...",
            onChange: (data) => {
              setValue("productTypeCode", data?.value);
            },
            value: watch("productTypeCode") || "",
          }}
        />
        <TextInputComponent
          errorComponentProps={{ text: errors?.code?.message }}
          titleTextComponentProps={{
            text: "Código: *",
          }}
          inputDataComponentProps={{
            placeholder: "Ej.: PROD001",
            onChange: (data) => {
              setValue("code", data?.target?.value);
            },
            value: watch("code") || "",
          }}
        />
        <TextInputComponent
          errorComponentProps={{ text: errors?.auxiliaryCode?.message }}
          titleTextComponentProps={{
            text: "Código Auxiliar: *",
          }}
          inputDataComponentProps={{
            placeholder: "Ej.: DLFPROD001",
            onChange: (data) => {
              setValue("auxiliaryCode", data?.target?.value, {
                shouldDirty: true,
              });
            },
            value: watch("auxiliaryCode") || "",
          }}
        />
        <TextInputComponent
          errorComponentProps={{ text: errors?.name?.message }}
          titleTextComponentProps={{
            text: "Nombre:*",
          }}
          inputDataComponentProps={{
            placeholder: "Ej.: Facturación electrónica",
            onChange: (data) => {
              setValue("name", data?.target?.value);
            },
            value: watch("name") || "",
          }}
        />
        <TextInputComponent
          errorComponentProps={{ text: errors?.description?.message }}
          titleTextComponentProps={{
            text: "Descripción:",
          }}
          inputDataComponentProps={{
            placeholder: "Ej.: Servicio de facturación",
            onChange: (data) => {
              setValue("description", data?.target?.value, {
                shouldDirty: true,
              });
            },
            value: watch("description") || "",
          }}
        />
        <SelectOptionInputComponent
          errorComponentProps={{ text: errors?.taxCatalogValue?.message }}
          titleTextComponentProps={{
            text: "Impuesto:*",
          }}
          inputDataComponentProps={{
            options: allTaxes,
            optionLabel: "name",
            optionValue: "code",
            placeholder: "Seleccionar...",
            useOptionAsValue: true,
            onChange: (data) => {
              setValue("taxCatalogValue", data?.value);
            },
            value: watch("taxCatalogValue") || "",
          }}
        />
        <NumberInputComponent
          errorComponentProps={{ text: errors?.price?.message }}
          titleTextComponentProps={{
            text: "Precio unitario: *",
          }}
          inputDataComponentProps={{
            placeholder: "Ej.: 15%",
            onChange: (data) => {
              setValue(
                "price",
                data?.value === undefined || data?.value === null
                  ? 0.0
                  : data?.value
              );
            },
            mode: "currency",
            currency: "USD",
            value: Number(watch("price") ? watch("price") : 0),
          }}
        />

        {isUpdate && (
          <div className="flex flex-col gap-1">
            <TextComponent
              text={"Estado actual:"}
              textType={"label"}
              textProps={{ className: "font-bold" }}
            />
            <Chip
              label={watch("status") === "1" ? "Activo" : "Inactivo"}
              className={
                watch("status") === "1" ? "p-chip-active" : "p-chip-inactive"
              }
            />
          </div>
        )}
      </div>
      <div className="grid-row-columns">
        <TitleDescriptionComponent
          titleTextComponentProps={{
            text: "Valor impuesto:",
          }}
          descriptionTextComponentProps={{
            text: numberToPercentageAdapter({
              decimalValue: watch("taxCatalogValue.value")
                ? watch("taxCatalogValue.value")
                : 0,
            }),
          }}
        />
        <TitleDescriptionComponent
          titleTextComponentProps={{
            text: "Precio final con impuestos:",
          }}
          descriptionTextComponentProps={{
            text: calculateValueDollarWithTax({
              value: watch("price") ? watch("price") : 0,
              percentage: watch("taxCatalogValue.value")
                ? watch("taxCatalogValue.value")
                : 0,
            }),
          }}
        />
      </div>
    </div>
  );
};
