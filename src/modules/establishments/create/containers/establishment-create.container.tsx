import CustomButtonComponent from "@atoms/buttons/custom-button.component";
import TitleActionComponent from "@molecules/textset/title-action.component";
import { useEstablishment } from "../hooks/use-establishment.hook";
import { IEstablishmentPayload } from "@core/establishment/establishment.interface.domain";
import { EstablishmentSharedContainer } from "../../shared/containers/establishment-shared.container";

export const EstablishmentCreateContainer = () => {
  const { useFormEstablishment, mutateSaveEstablishment } = useEstablishment();
  return (
    <div>
      <TitleActionComponent
        titleTextComponentProps={{
          text: "Información del nuevo establecimiento",
        }}
        actionButtons={
          <CustomButtonComponent
            buttonProps={{
              label: "Guardar",
              icon: "pi pi-save",
              onClick: useFormEstablishment.handleSubmit(
                (data: IEstablishmentPayload) => {
                  mutateSaveEstablishment({
                    payload: { ...data, transmitterId: 6 },
                    serviceOptions: { showAlertMessage: true },
                  });
                }
              ),
            }}
          />
        }
      />
      <EstablishmentSharedContainer
        useFormEstablishment={useFormEstablishment}
      />
    </div>
  );
};
