import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import DateInputComponent from "@molecules/data-inputs/date-input.component";
import SelectOptionInputComponent from "@molecules/data-inputs/select-option-input.component";
import TitleDescriptionComponent from "@molecules/textset/title-description.component";
import { UseFormReturn } from "react-hook-form";
import { IElectronicDocumentFormDataProps } from "../../interfaces/electronic-document-form.interface";
import { DefaultValues } from "@constants/app.constants";
import { ITransmitterUserProps } from "@core/transmitter-user/transmitter-user.interface.domain";
import { IEstablishmentProps } from "@core/establishment/establishment.interface.domain";
import { IEmissionPointProps } from "@core/emission-point/emission-point.interface.domain";
import { ITransmitterProps } from "@core/transmitter/transmitter.interface.domain";

const ElectronicDocumentInformationSectionComponent = ({
  isWebPlatform,
  useFormElectronicDocument,
  allCurrencyTypes,
  transmitterSelected,
  establishmentSelected,
  emissionPointSelected,
}: {
  isWebPlatform: boolean;
  allCurrencyTypes: ICatalogValueProps[];
  useFormElectronicDocument: UseFormReturn<IElectronicDocumentFormDataProps>;

  transmitterSelected?: ITransmitterProps;
  establishmentSelected?: IEstablishmentProps;
  emissionPointSelected?: IEmissionPointProps;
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
      </div>
      <div
        className={
          isWebPlatform ? "grid-row-columns" : "flex flex-col gap-4 p-4 px-6"
        }
      >
        <TitleDescriptionComponent
          titleDescriptionContainerProps={{
            className: isWebPlatform ? undefined : "",
          }}
          titleTextComponentProps={{
            text: "RUC:",
          }}
          descriptionTextComponentProps={{
            text:
              transmitterSelected?.rucNumber ||
              DefaultValues.DEFAULT_DESCRIPTION_TEXT,
          }}
        />
        <TitleDescriptionComponent
          titleDescriptionContainerProps={{
            className: isWebPlatform ? undefined : "",
          }}
          titleTextComponentProps={{
            text: "Razón social:",
          }}
          descriptionTextComponentProps={{
            text:
              transmitterSelected?.tradename ||
              DefaultValues.DEFAULT_DESCRIPTION_TEXT,
          }}
        />
        <TitleDescriptionComponent
          titleDescriptionContainerProps={{
            className: isWebPlatform ? undefined : "",
          }}
          titleTextComponentProps={{
            text: "Nombre comercial:",
          }}
          descriptionTextComponentProps={{
            text:
              transmitterSelected?.businessName ||
              DefaultValues.DEFAULT_DESCRIPTION_TEXT,
          }}
        />
        <TitleDescriptionComponent
          titleDescriptionContainerProps={{
            className: isWebPlatform ? undefined : "",
          }}
          titleTextComponentProps={{
            text: "Dirección matriz:",
          }}
          descriptionTextComponentProps={{
            text:
              (transmitterSelected?.contact &&
                transmitterSelected?.contact[0]?.location
                  ?.completeAddress) ||
              DefaultValues.DEFAULT_DESCRIPTION_TEXT,
          }}
        />
        <TitleDescriptionComponent
          titleDescriptionContainerProps={{
            className: isWebPlatform ? undefined : "",
          }}
          titleTextComponentProps={{
            text: "Contribuyente especial:",
          }}
          descriptionTextComponentProps={{
            text: transmitterSelected?.obligedAccounting
              ? "Si"
              : "No",
          }}
        />
        <TitleDescriptionComponent
          titleDescriptionContainerProps={{
            className: isWebPlatform ? undefined : "",
          }}
          titleTextComponentProps={{
            text: "Nombre establecimiento:",
          }}
          descriptionTextComponentProps={{
            text:
              establishmentSelected?.name ||
              DefaultValues.DEFAULT_DESCRIPTION_TEXT,
          }}
        />
        <TitleDescriptionComponent
          titleDescriptionContainerProps={{
            className: isWebPlatform ? undefined : "",
          }}
          titleTextComponentProps={{
            text: "Dirección establecimiento:",
          }}
          descriptionTextComponentProps={{
            text:
              establishmentSelected?.location?.completeAddress ||
              DefaultValues.DEFAULT_DESCRIPTION_TEXT,
          }}
        />
        <TitleDescriptionComponent
          titleDescriptionContainerProps={{
            className: isWebPlatform ? undefined : "",
          }}
          titleTextComponentProps={{
            text: "Código establecimiento:",
          }}
          descriptionTextComponentProps={{
            text:
              establishmentSelected?.code ||
              DefaultValues.DEFAULT_DESCRIPTION_TEXT,
          }}
        />
        <TitleDescriptionComponent
          titleDescriptionContainerProps={{
            className: isWebPlatform ? undefined : "",
          }}
          titleTextComponentProps={{
            text: "Punto de emisión:",
          }}
          descriptionTextComponentProps={{
            text:
              emissionPointSelected?.code ||
              DefaultValues.DEFAULT_DESCRIPTION_TEXT,
          }}
        />
      </div>
    </div>
  );
};

export default ElectronicDocumentInformationSectionComponent;
