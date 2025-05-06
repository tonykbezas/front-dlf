import { IEmissionPointProps } from "@core/emission-point/emission-point.interface.domain";
import { IEstablishmentProps } from "@core/establishment/establishment.interface.domain";
import { ITransmitterUserProps } from "@core/transmitter-user/transmitter-user.interface.domain";
import SelectOptionInputComponent from "@molecules/data-inputs/select-option-input.component";
import { UseFormReturn } from "react-hook-form";

const EmitterSelectionDataComponent = ({
  isWebPlatform,
  allTransmitterByUserId = [],
  allEmissionPointByEstablishmentId = [],
  allEstablishmentByTransmitterId = [],
  useFormElectronicDocument,
  findEstablishmentByTransmitterSelected,
  findEmissionPointByEstablihsmentSelected,
}: {
  isWebPlatform: boolean;
  allEmissionPointByEstablishmentId: IEmissionPointProps[] | undefined;
  allEstablishmentByTransmitterId: IEstablishmentProps[] | undefined;
  allTransmitterByUserId: ITransmitterUserProps[] | undefined;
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

  return (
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
          optionLabel: "transmitter.businessName",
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
            findEstablishmentByTransmitterSelected(data?.value?.transmitterId);
            setValue("transmitterUser", data?.value);
          },
          useOptionAsValue: true,
          value: watch("transmitterUser"),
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
          // disabled: allEstablishmentByTransmitterId?.length === 1 || !Boolean(transmitterUserSelected),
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
          // emptyFilterMessage: 'No se encontraron resultados',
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
          // disabled:
          //   allEmissionPointByEstablishmentId?.length === 1 ||
          //   !Boolean(establishmentSelected),
          onChange: (data) => {
            setValue("emissionPoint", data?.value);
          },
          useOptionAsValue: true,
          value: watch("emissionPoint"),
          filter: true,
          // emptyFilterMessage: 'No se encontraron resultados',
        }}
      />
    </div>
  );
};

export default EmitterSelectionDataComponent;
