import { useEstablishment } from "../hooks/use-save-establishment.hook";
import ProgressSpinnerComponent from "@atoms/progress-spinner/progress-spinner.component";
import { useEffect } from "react";
import { useAppState } from "@contexts/app-state.context";
import { Button } from "primereact/button";
import { EstablishmentFormComponent } from "@modules/establishments/shared/components/establishment-form.component";

export const EstablishmentCreateContainer = () => {
  const { setStatusBarProps, currentPathname, platform } = useAppState();
  const {
    useFormEstablishment,
    allEstablishmentTypes,
    allTransmitterByUserId,
    isLoading,
    onSubmitSaveEstablishment,
  } = useEstablishment();

  useEffect(() => {
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: "Información del nuevo establecimiento",
      titlesPath: [
        {
          title: "Establecimientos",
          path: "/establishments/search",
        },
        { title: "Nuevo establecimiento", path: "/establishments/create" },
      ],
      goBackRoute: "/establishments/search",
      showGoBackButton: true,
      statusBarChildren: (
        <>
          <Button
            className={` ${platform === "web" ? "" : "min-w-full"}`}
            label="Guardar"
            icon="pi-user-edit"
            onClick={onSubmitSaveEstablishment}
          />
        </>
      ),
    });
  }, []);

  return (
    <div className="w-full h-full">
      {isLoading ? (
        <ProgressSpinnerComponent
          progressSpinnerContainerProps={{
            className:
              "w-full h-full m-auto flex justify-center items-center flex-col gap-2",
          }}
          showMessage={true}
        />
      ) : (
        <EstablishmentFormComponent
          allEstablishmentTypes={allEstablishmentTypes || []}
          allTransmitterByUserId={allTransmitterByUserId || []}
          useFormEstablishment={useFormEstablishment}
        />
      )}
    </div>
  );
};
