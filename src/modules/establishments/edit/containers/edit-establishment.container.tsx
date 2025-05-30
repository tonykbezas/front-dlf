import ProgressSpinnerComponent from "@atoms/progress-spinner/progress-spinner.component";
import { EstablishmentFormComponent } from "@modules/establishments/shared/components/establishment-form.component";
import { Button } from "primereact/button";
import { useEffect } from "react";
import { useAppState } from "@contexts/app-state.context";
import { useEditEstablishment } from "../hooks/use-edit-establishment.hook";

export const EstablishmentEditContainer = () => {
  const { setStatusBarProps, currentPathname, platform } = useAppState();
  const {
    useFormEstablishment,
    allEstablishmentTypes,
    allTransmitterByUserId,
    isLoading,
    onSubmitUpdateEstablishment,
  } = useEditEstablishment();

  useEffect(() => {
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: "Información de establecimiento",
      titlesPath: [
        {
          title: "Establecimientos",
          path: "/establishments/search",
        },
        { title: "Editar establecimiento", path: "/establishments/edit" },
      ],
      goBackRoute: "/establishments/search",
      showGoBackButton: true,
      statusBarChildren: (
        <>
          <Button
            className={` ${platform === "web" ? "" : "min-w-full"}`}
            label="Guardar"
            icon="pi-user-edit"
            onClick={onSubmitUpdateEstablishment}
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
