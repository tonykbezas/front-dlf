import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import { IEmissionPointProps } from "@core/emission-point/emission-point.interface.domain";
import { IEstablishmentProps } from "@core/establishment/establishment.interface.domain";
import { ITransmitterProps } from "@core/transmitter/transmitter.interface.domain";
import SelectOptionInputComponent from "@molecules/data-inputs/select-option-input.component";
import { useEffect } from "react";
import { UseFormReturn } from "react-hook-form";

const ElectronicDocumentTributaryInformationSectionComponent = ({
  isWebPlatform,
  allTransmitterByUserId = [],
  allEmissionPointByEstablishmentId = [],
  allEstablishmentByTransmitterId = [],
  allElectronicDocumentTypes = [],
  useFormElectronicDocument,
  findEstablishmentByTransmitterSelected,
  findEmissionPointByEstablihsmentSelected,
}: {
  isWebPlatform: boolean;
  allEmissionPointByEstablishmentId: IEmissionPointProps[] | undefined;
  allEstablishmentByTransmitterId: IEstablishmentProps[] | undefined;
  allTransmitterByUserId: ITransmitterProps[] | undefined;
  allElectronicDocumentTypes: ICatalogValueProps[] | undefined;
  useFormElectronicDocument: UseFormReturn<any>;
  findEstablishmentByTransmitterSelected: (
    transmitterId: string
  ) => Promise<void>;
  findEmissionPointByEstablihsmentSelected: (
    establishmentId: string
  ) => Promise<void>;
}): JSX.Element => {
  const {
    setValue,
    watch,
    formState: { errors },
  } = useFormElectronicDocument;

  useEffect(() => {
    console.log({
      transmitter: useFormElectronicDocument?.watch(
        "transmitter"
      ),
    });
  }, [useFormElectronicDocument?.watch("transmitter")]);

  return (
    <div className={`pb-2 flex flex-col ` + isWebPlatform ? "pl-8" : "pl-0"}>
      <div
        className={`pt-2 pb-4 gap-4 ${
          isWebPlatform ? "grid grid-cols-4 gap-4" : "flex flex-col"
        }`}
      >
        <SelectOptionInputComponent
          componentContainerProps={{
            className: `${isWebPlatform ? "max-w-max" : "min-w-full"} pt-2`,
          }}
          titleTextComponentProps={{
            text: "Tipo de comprobante: *",
          }}
          onlyInput={true}
          errorComponentProps={{
            text: useFormElectronicDocument?.formState?.errors
              ?.electronicDocumentTypeCode?.message,
          }}
          inputDataComponentProps={{
            options: allElectronicDocumentTypes,
            optionLabel: "name",
            optionValue: "code",
            placeholder: "Seleccionar...",
            onChange: (data) => {
              useFormElectronicDocument?.setValue(
                "electronicDocumentTypeCode",
                data?.value
              );
              console.log({ data });
            },
            value: useFormElectronicDocument?.watch(
              "electronicDocumentTypeCode"
            ),
          }}
        />
      </div>
      <div
        className={`pt-2 pb-4 gap-4 ${
          isWebPlatform ? "grid grid-cols-4 gap-4" : "flex flex-col"
        }`}
      >
        <SelectOptionInputComponent
          componentContainerProps={{
            className: `${isWebPlatform ? "" : "min-w-full"}`,
          }}
          titleTextComponentProps={{
            text: "Emisor: *",
          }}
          onlyInput={true}
          errorComponentProps={{ text: errors?.transmitterUser?.message }}
          inputDataComponentProps={{
            options: allTransmitterByUserId,
            optionLabel: "businessName",
            valueTemplate: (item: ITransmitterProps) => {
              if (!item) {
                return (
                  <span className="p-dropdown-placeholder">Seleccionar...</span>
                );
              }
              return (
                <span>
                  {item?.rucNumber +
                    " - " +
                    item?.businessName}
                </span>
              );
            },
            itemTemplate: (item: ITransmitterProps) => {
              return (
                <span>
                  {item.rucNumber +
                    " - " +
                    item.businessName}
                </span>
              );
            },
            placeholder: "Seleccionar...",
            onChange: (data) => {
              console.log({onChangeTransmitter: data});
              findEstablishmentByTransmitterSelected(
                data?.value?.transmitterId
              );
              setValue("transmitter", data?.value);
            },
            useOptionAsValue: true,
            value: watch("transmitter"),
            filter: true,
          }}
        />
        <SelectOptionInputComponent
          componentContainerProps={{
            className: `${isWebPlatform ? "" : "min-w-full"}`,
          }}
          titleTextComponentProps={{
            text: "Establecimiento: *",
          }}
          onlyInput={true}
          errorComponentProps={{ text: errors?.establishment?.message }}
          inputDataComponentProps={{
            options: allEstablishmentByTransmitterId,
            optionLabel: "label",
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
              findEmissionPointByEstablihsmentSelected(
                data?.value?.establishmentId
              );
              setValue("establishment", data?.value);
            },
            useOptionAsValue: true,
            value: watch("establishment"),
            filter: true,
          }}
        />
        <SelectOptionInputComponent
          componentContainerProps={{
            className: `${isWebPlatform ? "" : "min-w-full"}`,
          }}
          titleTextComponentProps={{
            text: "Punto de emisión: *",
          }}
          onlyInput={true}
          errorComponentProps={{ text: errors?.emissionPoint?.message }}
          inputDataComponentProps={{
            options: allEmissionPointByEstablishmentId,
            optionLabel: "code",
            placeholder: "Seleccionar...",
            onChange: (data) => {
              setValue("emissionPoint", data?.value);
            },
            useOptionAsValue: true,
            value: watch("emissionPoint"),
            filter: true,
          }}
        />
      </div>
    </div>
  );
};

export default ElectronicDocumentTributaryInformationSectionComponent;
