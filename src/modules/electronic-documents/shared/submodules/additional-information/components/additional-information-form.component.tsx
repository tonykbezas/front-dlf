import { UseFormReturn } from "react-hook-form";
import CustomButtonComponent from "@atoms/buttons/custom-button.component";
import { useAppState } from "@contexts/app-state.context";
import { Dispatch, SetStateAction } from "react";
import { IAdditionalInformationFormProps } from "../interfaces/additional-information-form.interface";
import TextInputComponent from "@molecules/data-inputs/text-input.component";

export const AdditionalInformationFormFormComponent = ({
  isSavingAdditionalInformationData,
  useFormAdditionalInformation,
  setOpenAdditionalInformationForm,
  onSubmitSaveEmissionPointsAdditionalInformation,
}: {
  isSavingAdditionalInformationData: boolean;
  useFormAdditionalInformation: UseFormReturn<IAdditionalInformationFormProps>;
  setOpenAdditionalInformationForm: Dispatch<SetStateAction<boolean>>;
  onSubmitSaveEmissionPointsAdditionalInformation: (
    e?: React.BaseSyntheticEvent
  ) => Promise<void>;
}) => {
  const { platform } = useAppState();
  const {
    setValue,
    watch,
    formState: { errors },
  } = useFormAdditionalInformation;

  return (
    <div className="flex flex-col">
      <div className="flex flex-col w-full gap-4 py-2">
        <TextInputComponent
          errorComponentProps={{
            text: errors?.name?.message,
          }}
          componentContainerProps={{ className: "w-full" }}
          titleTextComponentProps={{
            text: "Título: *",
          }}
          inputDataComponentProps={{
            placeholder: "Ej.: Tiempo de entrega",
            onChange: (event) => {
              setValue("name", event?.target?.value || "", {
                shouldDirty: true,
              });
            },
            value: watch("name") || "",
          }}
        />
        <TextInputComponent
          errorComponentProps={{
            text: errors?.value?.message,
          }}
          componentContainerProps={{ className: "w-full" }}
          titleTextComponentProps={{
            text: "Descripción: *",
          }}
          inputDataComponentProps={{
            placeholder: "Ej.: 1 semana",
            onChange: (event) => {
              setValue("value", event?.target?.value || "", {
                shouldDirty: true,
              });
            },
            value: watch("value") || "",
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
            disabled: isSavingAdditionalInformationData,
            onClick: () => {
              setOpenAdditionalInformationForm(false);
            },
          }}
        />
        <CustomButtonComponent
          buttonProps={{
            label: "Guardar",
            className: platform === "web" ? undefined : "w-full",
            disabled: isSavingAdditionalInformationData,
            onClick: onSubmitSaveEmissionPointsAdditionalInformation,
          }}
        />
      </div>
    </div>
  );
};
