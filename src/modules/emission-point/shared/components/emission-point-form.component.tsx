import { IEmissionPointProps } from "@core/emission-point/emission-point.interface.domain";
import { IEstablishmentProps } from "@core/establishment/establishment.interface.domain";
import { ITransmitterUserProps } from "@core/transmitter-user/transmitter-user.interface.domain";
import SelectOptionInputComponent from "@molecules/data-inputs/select-option-input.component";
import TextInputComponent from "@molecules/data-inputs/text-input.component";
import { UseFormReturn } from "react-hook-form";
import { IEmissionPointFormProps } from "../interfaces/emission-point-form.interface";

export interface IEmissionPointEditValues {
  emissionPoint: IEmissionPointProps | undefined;
  isPendingEmissionPoint: boolean;
}

export const EmissionPointFormComponent = ({
  useFormEmissionPoint,
  allTransmittersByUserId,
  allEstablishments,
  findEstablishmentByTransmitterSelected,
}: {
  useFormEmissionPoint: UseFormReturn<IEmissionPointFormProps>;
  allTransmittersByUserId: ITransmitterUserProps[];
  allEstablishments: IEstablishmentProps[];
  findEstablishmentByTransmitterSelected: (
    transmitterId: string
  ) => Promise<void>;
}) => {
  const {
    setValue,
    watch,
    formState: { errors },
  } = useFormEmissionPoint;

  return (
    <div className="flex flex-wrap w-full gap-4">
      <SelectOptionInputComponent
        componentContainerProps={{ className: "w-full lg:w-1/3 xl:w-1/4" }}
        titleTextComponentProps={{
          text: "Emisor: *",
        }}
        errorComponentProps={{ text: errors?.transmitterId?.message }}
        onlyInput={true}
        inputDataComponentProps={{
          options: allTransmittersByUserId,
          optionLabel: "transmitter?.businessName",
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
                {item?.transmitter?.rucNumber +
                  " - " +
                  item?.transmitter?.businessName}
              </span>
            );
          },
          placeholder: "Seleccionar...",
          onChange: (data) => {
            setValue("transmitterId", data?.value);
            findEstablishmentByTransmitterSelected(data?.value);
          },
          value: watch("transmitterId") || '',
          filter: true,
        }}
      />
      <SelectOptionInputComponent
        errorComponentProps={{ text: errors?.establishmentId?.message }}
        componentContainerProps={{ className: "w-full lg:w-1/3 xl:w-1/4" }}
        titleTextComponentProps={{
          text: "Establecimiento:",
        }}
        onlyInput={true}
        inputDataComponentProps={{
          options: (allEstablishments || []) as any,
          optionLabel: "name",
          optionValue: "establishmentId",
          placeholder: "Seleccionar...",
          disabled: !watch("transmitterId"),
          onChange: (data) => {
            setValue("establishmentId", data?.value, { shouldDirty: true });
          },
          value: watch("establishmentId"),
          filter: true,
          emptyFilterMessage: "No se encontraron resultados",
          emptyMessage: "No se encontraron resultados",
        }}
      />
      <TextInputComponent
        errorComponentProps={{ text: errors?.code?.message }}
        componentContainerProps={{ className: "w-full lg:w-1/3 xl:w-1/4" }}
        titleTextComponentProps={{
          text: "Código de punto de emisión: *",
        }}
        inputDataComponentProps={{
          placeholder: "Ej.: 001",
          onChange: (event) => {
            setValue("code", event?.target?.value, { shouldDirty: true });
          },
          value: watch("code") || '',
        }}
      />
    </div>
  );
};
