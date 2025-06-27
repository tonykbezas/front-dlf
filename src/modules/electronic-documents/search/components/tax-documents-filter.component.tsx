import SelectOptionInputComponent from "@molecules/data-inputs/select-option-input.component";
import { MainFilterComponent } from "@organisms/filters/main-filter.component";
import TextInputComponent from "@molecules/data-inputs/text-input.component";
import { UseFormReturn } from "react-hook-form";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import DateInputComponent from "@molecules/data-inputs/date-input.component";
import { IClientValueProps } from "@core/client/client-value.interface.domain";
import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import { IEmissionPointProps } from "@core/emission-point/emission-point.interface.domain";
import { IEstablishmentProps } from "@core/establishment/establishment.interface.domain";
import { ITransmitterUserProps } from "@core/transmitter-user/transmitter-user.interface.domain";

export interface ITaxDocumentsFilterProps {
  visible: boolean;
  useFormTaxDocumentsFilter: UseFormReturn<any>;

  allClientesByNameOrIdentification: IClientValueProps[];
  allElectronicDocumentTypes: ICatalogValueProps[];
  allEmissionPoints: IEmissionPointProps[];
  allEstablishments: IEstablishmentProps[];
  allTransmitterByUserId: ITransmitterUserProps[];
  isPendingAllClientesByNameOrIdentification: boolean;
  searchClienteByText: (searchClienteByText: string) => void;
  setEstablishmentSelected: Dispatch<
    SetStateAction<IEstablishmentProps | undefined>
  >;
  setTransmitterSelected: Dispatch<
    SetStateAction<ITransmitterUserProps | undefined>
  >;
  onHide: () => void;
  onSubmitTaxDocumentsFilter: (page?: number) => Promise<void>;
  onCleanTaxDocumentsFilter: () => Promise<void>;
}

export const TaxDocumentsFilterComponent = ({
  visible,
  useFormTaxDocumentsFilter,
  allClientesByNameOrIdentification,
  allElectronicDocumentTypes,
  allEmissionPoints,
  allEstablishments,
  allTransmitterByUserId,
  isPendingAllClientesByNameOrIdentification,
  searchClienteByText,
  setEstablishmentSelected,
  setTransmitterSelected,
  onHide,
  onSubmitTaxDocumentsFilter,
  onCleanTaxDocumentsFilter,
}: ITaxDocumentsFilterProps) => {
  const { setValue, watch } = useFormTaxDocumentsFilter;
  const [clientSelected, setClientSelected] = useState();

  return (
    <MainFilterComponent
      sidebarProps={{ visible, onHide }}
      onSearch={onSubmitTaxDocumentsFilter}
      onClean={onCleanTaxDocumentsFilter}
    >
      <SelectOptionInputComponent
        titleTextComponentProps={{
          text: "Tipo de comprobante:",
        }}
        onlyInput={true}
        inputDataComponentProps={{
          options: allElectronicDocumentTypes,
          optionLabel: "name",
          optionValue: "code",
          placeholder: "Seleccionar...",
          onChange: (data) => {
            setValue("typeCode", data?.value);
          },
          value: watch("typeCode"),
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: "Clave de acceso:",
          textProps: {
            className: "font-medium",
          },
        }}
        onlyInput={true}
        inputDataComponentProps={{
          onChange: (data) => {
            setValue("accessKey", data?.target?.value);
          },
          value: watch("accessKey"),
          placeholder: "Ej.: 1106202501131598103300110010010000000021234567814",
        }}
      />
      <DateInputComponent
        titleTextComponentProps={{
          text: "Fecha de emisión desde:",
        }}
        onlyInput={true}
        inputDataComponentProps={{
          placeholder: "Seleccionar...",
          onChange: (data) => {
            setValue("startEmissionDate", data?.value);
          },
          maxDate: new Date(),
          value: watch("startEmissionDate"),
        }}
      />
      <DateInputComponent
        titleTextComponentProps={{
          text: "Fecha de emisión hasta:",
        }}
        onlyInput={true}
        inputDataComponentProps={{
          placeholder: "Seleccionar...",
          onChange: (data) => {
            setValue("endEmissionDate", data?.value);
          },
          minDate: watch("startEmissionDate") || undefined,
          maxDate: new Date(),
          value: watch("endEmissionDate"),
        }}
      />
      {/* <AsyncSelectOptionSearchComponent
        defaultValue={clientSelected}
        selectOptionInputComponentProps={{
          titleTextComponentProps: {
            text: "Buscar y seleccionar cliente:",
          },
          inputDataComponentProps: {
            placeholder: "C.I. o nombre",
            options: allClientesByNameOrIdentification?.map((item) => ({
              ...item,
              label: item.identityNumber + " - " + item.name,
            })),
            optionLabel: "label",
            onChange: (data: any) => {
              if (data?.value?.clientId) {
                setValue("searchedClientData", data?.value);
                setClientSelected(data?.value);
              }
              if (data?.value === undefined) {
                setClientSelected(undefined);
                setValue("searchedClientData", undefined);
              }
            },
          },
          componentContainerProps: {
            className: `${"w-full max-w-md flex flex-col gap-1"}`,
          },
        }}
        loading={isPendingAllClientesByNameOrIdentification}
        asyncSearchFunction={(eventData) =>
          searchClienteByText(eventData?.value || "")
        }
      /> */}
      <SelectOptionInputComponent
        titleTextComponentProps={{
          text: "Emisor:",
        }}
        onlyInput={true}
        inputDataComponentProps={{
          options: allTransmitterByUserId,
          optionLabel: "transmitter.businessName",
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
            setTransmitterSelected(data?.value);
            // findEstablishmentByTransmitterSelected(data?.value?.transmitterId);
            setValue("transmitterUser", data?.value);
          },
          useOptionAsValue: true,
          value: watch("transmitterUser"),
          filter: true,
        }}
      />
      <SelectOptionInputComponent
        titleTextComponentProps={{
          text: "Establecimiento:",
        }}
        onlyInput={true}
        inputDataComponentProps={{
          options: allEstablishments,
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
            setEstablishmentSelected(data?.value);
            // findEmissionPointByEstablihsmentSelected(
            //   data?.value?.establishmentId
            // );
            setValue("establishment", data?.value);
          },
          useOptionAsValue: true,
          value: watch("establishment"),
          filter: true,
        }}
      />
      <SelectOptionInputComponent
        titleTextComponentProps={{
          text: "Punto de emisión:",
        }}
        onlyInput={true}
        inputDataComponentProps={{
          options: allEmissionPoints,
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
      <SelectOptionInputComponent
        titleTextComponentProps={{
          text: "Estado",
          textProps: {
            className: "font-medium",
          },
        }}
        onlyInput={true}
        inputDataComponentProps={{
          options: [
            { name: "Activo", value: "1" },
            { name: "Inactivo", value: "0" },
            { name: "Todos", value: "" },
          ],
          optionLabel: "name",
          optionValue: "value",
          useOptionAsValue: false,
          placeholder: "Seleccionar...",
          onChange: (data) => {
            setValue("status", data?.value);
          },
          value: watch("status"),
        }}
      />
    </MainFilterComponent>
  );
};
