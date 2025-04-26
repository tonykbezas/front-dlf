import TextInputComponent from "@molecules/data-inputs/text-input.component";
import { UseFormReturn } from "react-hook-form";
import { IProfileProps } from "@core/profile/profile.interface.domain";
import { UploadFileInputComponent } from "@molecules/data-inputs/upload-file-input.component";
import TextComponent from "@atoms/texts/text.component";
import SelectOptionInputComponent from "@molecules/data-inputs/select-option-input.component";
import { useAppState } from "@contexts/app-state.context";
import { IUserFormProps } from "../interfaces/user-form.interface";
import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import { FileUploadHandlerEvent } from "primereact/fileupload";
import { Dispatch, SetStateAction } from "react";

export interface IProfileEditValues {
  profile: IProfileProps | undefined;
  isPendingProfile: boolean;
}

export const ProfileSharedContainer = ({
  allIdentificationTypes,
  useFormProfile,
  userProfilePhotoUrl,
  uploadedProfilePhotoFile,
  setUploadedProfilePhotoFile,
}: {
  allIdentificationTypes: ICatalogValueProps[] | undefined;
  useFormProfile: UseFormReturn<IUserFormProps>;
  userProfilePhotoUrl: string | null | undefined;
  uploadedProfilePhotoFile: File | null | undefined;
  setUploadedProfilePhotoFile: Dispatch<SetStateAction<File | null | undefined>>;
}) => {
  const {
    setValue,
    watch,
    formState: { errors },
  } = useFormProfile;

  return (
    <div className="flex flex-col gap-4 p-4 pb-8 items-center">
      <div className="flex flex-col p-4 justify-center items-center">
        <UploadFileInputComponent
          type="image"
          imageUploadProps={{
            defaultImageUrl: userProfilePhotoUrl,
            onImageUpload: (image) => {
              setUploadedProfilePhotoFile(image);
            },
            imageProps: {
              imageClassName: "h-full w-full",
            },
          }}
        />
        <div className="profile-summary-card flex flex-col h-full justify-center items-center z-1">
          <span
            className={
              "font-bold whitespace-nowrap overflow-hidden text-ellipsis"
            }
          >
            {"Administrador".toUpperCase()}
          </span>
          <span
            className={
              " text-sm whitespace-nowrap overflow-hidden text-ellipsis"
            }
          >
            {watch("username") || ""}
          </span>
          <span
            className={
              " text-sm whitespace-nowrap overflow-hidden text-ellipsis"
            }
          >
            {(watch("name") ? watch("name") + " " : "") +
              (watch("surname") ? watch("surname") : "")}
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-6 w-full max-w-4xl">
        <TextComponent
          textType="h3"
          text={"Información personal"}
          textProps={{
            className: "p-2 truncate font-bold w-full text-center text-lg",
          }}
        />
        <div className="flex flex-col gap-8">
          <div className="grid grid-cols-2  gap-4">
            <TextInputComponent
              errorComponentProps={{
                text: errors?.username?.message,
              }}
              onlyInput={true}
              titleTextComponentProps={{
                text: "Correo electrónico/Usuario: *",
              }}
              inputDataComponentProps={{
                id: "username",
                name: "username",
                placeholder: "Ej.: deleyf@deleyf.com",
                required: true,
                onChange: (event) => {
                  setValue("username", event?.target?.value, {
                    shouldDirty: true,
                  });
                },
                value: watch("username") || "",
              }}
            />

            <TextInputComponent
              errorComponentProps={{
                text: errors?.name?.message,
              }}
              onlyInput={true}
              titleTextComponentProps={{
                text: "Nombre: *",
              }}
              inputDataComponentProps={{
                id: "name",
                name: "name",
                placeholder: "Ej.: Deleyf S.A.S",
                required: true,
                onChange: (event) => {
                  setValue("name", event?.target?.value, {
                    shouldDirty: true,
                  });
                },
                value: watch("name") || "",
              }}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <SelectOptionInputComponent
              onlyInput={true}
              errorComponentProps={{
                text: errors?.identityTypeId?.message,
              }}
              titleTextComponentProps={{ text: "Tipo de identificación: *" }}
              inputDataComponentProps={{
                options: allIdentificationTypes?.map((item) => ({
                  ...item,
                  value: item.catalogueValueId,
                })),
                optionLabel: "name",
                // optionValue: "catalogueValueId",
                placeholder: "Seleccionar",
                onChange: (data) => {
                  console.log({ identityTypeId2: data?.value });
                  setValue("identityTypeId", data?.value, {
                    shouldDirty: true,
                  });
                },
                value: watch("identityTypeId") || "",
              }}
            />

            <TextInputComponent
              errorComponentProps={{
                text: errors?.identityNumber?.message,
              }}
              onlyInput={true}
              titleTextComponentProps={{
                text: "Identificación: *",
              }}
              inputDataComponentProps={{
                id: "identityNumber",
                name: "identityNumber",
                placeholder: "Ej.: 1700012451001",
                required: true,
                onChange: (event) => {
                  setValue("identityNumber", event?.target?.value, {
                    shouldDirty: true,
                  });
                },
                value: watch("identityNumber") || "",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
