import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import SelectOptionInputComponent from "@molecules/data-inputs/select-option-input.component";
import TextInputComponent from "@molecules/data-inputs/text-input.component";
import { UseFormReturn } from "react-hook-form";
import CustomButtonComponent from "@atoms/buttons/custom-button.component";
import { useAppState } from "@contexts/app-state.context";
import { Dispatch, SetStateAction } from "react";
import { ISequentialFormProps } from "../interface/sequential-form.interface";

export const SequentialFormFormComponent = ({
  isSavingSequentialData,
  useFormSequential,
  allElectronicDocumentTypes,
  setOpenSequentialForm,
  onSubmitSaveEmissionPointsSequential,
}: {
  isSavingSequentialData: boolean;
  useFormSequential: UseFormReturn<ISequentialFormProps>;
  allElectronicDocumentTypes: ICatalogValueProps[] | undefined;
  setOpenSequentialForm: Dispatch<SetStateAction<boolean>>;
  onSubmitSaveEmissionPointsSequential: (
    e?: React.BaseSyntheticEvent
  ) => Promise<void>;
}) => {
  const { platform } = useAppState();
  const {
    setValue,
    watch,
    formState: { errors },
  } = useFormSequential;

  return (
    <div className="flex flex-col">
      <div className="flex flex-col w-full gap-4 py-2">
        <SelectOptionInputComponent
          errorComponentProps={{
            text: errors?.electronicDocumentTypeCode?.message,
          }}
          componentContainerProps={{ className: "w-full" }}
          titleTextComponentProps={{
            text: "Tipo de comprobante electrónico:",
          }}
          onlyInput={true}
          inputDataComponentProps={{
            options: (allElectronicDocumentTypes || []) as any,
            optionLabel: "name",
            optionValue: "code",
            placeholder: "Seleccionar...",
            onChange: (data) => {
              setValue("electronicDocumentTypeCode", data?.value, {
                shouldDirty: true,
              });
            },
            value: watch("electronicDocumentTypeCode"),
            filter: true,
            required: true,
            emptyFilterMessage: "No se encontraron resultados",
            emptyMessage: "No se encontraron resultados",
          }}
        />
        <TextInputComponent
          errorComponentProps={{
            text: errors?.sequential?.message,
          }}
          componentContainerProps={{ className: "w-full" }}
          titleTextComponentProps={{
            text: "Código de punto de emisión: *",
          }}
          inputDataComponentProps={{
            placeholder: "Ej.: 000000001",
            onChange: (event) => {
              setValue("sequential", event?.target?.value, {
                shouldDirty: true,
              });
            },
            value: watch("sequential") || "",
          }}
        />
      </div>

      <div
        className={
          (platform === "web"
            ? "flex items-center justify-end space-x-2 rtl:space-x-reverse"
            : "w-full flex flex-col-reverse gap-4") + " pt-6"
        }
      >
        <CustomButtonComponent
          buttonProps={{
            label: "Cancelar",
            className: platform === "web" ? undefined : "w-full",
            outlined: true,
            disabled: isSavingSequentialData,
            onClick: () => {
              setOpenSequentialForm(false);
            },
          }}
        />
        <CustomButtonComponent
          buttonProps={{
            label: "Guardar",
            className: platform === "web" ? undefined : "w-full",
            disabled: isSavingSequentialData,
            onClick: onSubmitSaveEmissionPointsSequential,
          }}
        />
      </div>
    </div>
  );
};
