import TextInputComponent from "@molecules/data-inputs/text-input.component";
import { UseFormReturn } from "react-hook-form";
import SelectOptionInputComponent from "@molecules/data-inputs/select-option-input.component";
import TitleDescriptionComponent from "@molecules/textset/title-description.component";
import { Chip } from "primereact/chip";
import { calculateWithTaxAdapter } from "@utils/adapters/number-value.adapter";
import { IProductFormProps } from "../interfaces/product-form.interface";
import { ITaxProps } from "@core/tax/tax.interface.domain";
import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import { ITransmitterUserProps } from "@core/transmitter-user/transmitter-user.interface.domain";
import { IEstablishmentProps } from "@core/establishment/establishment.interface.domain";
import TextComponent from "@atoms/texts/text.component";

export const ProductFormComponent = ({
  allTaxes,
  allProductTypes,
  allEstablishmentsByTransmitterId,
  allTransmittersByUserId,
  isUpdate,
  useFormProduct,
}: {
  allTaxes: ITaxProps[];
  allProductTypes: ICatalogValueProps[];
  allTransmittersByUserId: ITransmitterUserProps[];
  allEstablishmentsByTransmitterId: IEstablishmentProps[];
  isUpdate?: boolean;
  useFormProduct: UseFormReturn<IProductFormProps>;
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
          errorComponentProps={{ text: errors?.transmitter?.message }}
          inputDataComponentProps={{
            options: allTransmittersByUserId,
            optionLabel: "transmitter.businessName",
            disabled: allTransmittersByUserId?.length === 1,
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
              // setTransmitterSelected(data?.value);
              setValue("transmitter", data?.value);
            },
            useOptionAsValue: true,
            value: watch("transmitter"),
            filter: true,
          }}
        />
        <SelectOptionInputComponent
          titleTextComponentProps={{
            text: "Establecimiento: *",
          }}
          errorComponentProps={{ text: errors?.establishment?.message }}
          inputDataComponentProps={{
            options: allEstablishmentsByTransmitterId,
            optionLabel: "label",
            disabled:
              allEstablishmentsByTransmitterId?.length === 1 ||
              !Boolean(watch("transmitter")),
            valueTemplate: (item) => {
              if (!item) {
                return (
                  <span className="p-dropdown-placeholder">Seleccionar...</span>
                );
              }
              return <span>{item.code + " - " + item.name}</span>;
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
              // setEstablishmentSelected(data?.value);
              setValue("establishment", data?.value);
            },
            useOptionAsValue: true,
            value: watch("establishment"),
            filter: true,
          }}
        />
      </div>
      <div className="grid-row-columns">
        <SelectOptionInputComponent
          titleTextComponentProps={{
            text: "Tipo:",
          }}
          inputDataComponentProps={{
            options: allProductTypes,
            optionLabel: "name",
            optionValue: "code",
            placeholder: "Seleccionar...",
            onChange: (data) => {
              console.log({ data });
              setValue("productTypeCode", data?.value);
            },
            value: watch("productTypeCode"),
          }}
        />
        <TextInputComponent
          titleTextComponentProps={{
            text: "Código: *",
          }}
          inputDataComponentProps={{
            placeholder: "Ej.: PROD001",
            onChange: (data) => {
              setValue("code", data?.target?.value);
            },
            value: watch("code"),
          }}
        />
        <TextInputComponent
          titleTextComponentProps={{
            text: "Código Auxiliar:",
          }}
          inputDataComponentProps={{
            placeholder: "Ej.: DLFPROD001",
            onChange: (data) => {
              setValue("auxiliaryCode", data?.target?.value);
            },
            value: watch("auxiliaryCode") || '',
          }}
        />
        <TextInputComponent
          titleTextComponentProps={{
            text: "Nombre:*",
          }}
          inputDataComponentProps={{
            placeholder: "Ej.: IMP001",
            onChange: (data) => {
              setValue("name", data?.target?.value);
            },
            value: watch("name"),
          }}
        />
        <TextInputComponent
          titleTextComponentProps={{
            text: "Descripción: *",
          }}
          inputDataComponentProps={{
            placeholder: "Ej.: Impuesto a la renta",
            onChange: (data) => {
              setValue("description", data?.target?.value);
            },
            value: watch("description"),
          }}
        />
        <SelectOptionInputComponent
          titleTextComponentProps={{
            text: "Impuesto:*",
          }}
          inputDataComponentProps={{
            options: allTaxes,
            optionLabel: "name",
            // optionValue: "code",
            placeholder: "Seleccionar...",
            useOptionAsValue: true,
            onChange: (data) => {
              // const selectedTax = allTaxes?.find(
              //   (tax) => tax.code === data?.value
              // );
              setValue("taxCatalogValue", data?.value);
            },
            value: watch("taxCatalogValue"),
          }}
        />
        <TextInputComponent
          titleTextComponentProps={{
            text: "Precio unitario: *",
          }}
          inputDataComponentProps={{
            placeholder: "Ej.: 15%",
            onChange: (data) => {
              setValue(
                "price",
                +data?.target?.value === undefined ? 0.0 : +data?.target?.value
              );
            },
            value: String(watch("price") ? watch("price") : 0),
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
            text: "Valor impuestos:",
          }}
          descriptionTextComponentProps={{
            text: String(
              watch("taxCatalogValue.value")
                ? watch("taxCatalogValue.value")
                : 0
            ),
          }}
        />
        <TitleDescriptionComponent
          titleTextComponentProps={{
            text: "Precio final con impuestos:",
          }}
          descriptionTextComponentProps={{
            text: String(
              calculateWithTaxAdapter({
                value: watch("price") ? watch("price") : 0,
                percentage: watch("taxCatalogValue.value")
                  ? watch("taxCatalogValue.value")
                  : 0,
              })
            ),
          }}
        />
      </div>
    </div>
  );
};
