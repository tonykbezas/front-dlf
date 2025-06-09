import { useAppState } from "@contexts/app-state.context";
import { useEffect } from "react";
import { Button } from "primereact/button";
import { ClientFormComponent } from "../../shared/components/client-form.component";
import { useCreateClient } from "../hooks/use-create-emission-point.hook";

export const ClientCreateContainer = () => {
  const { setStatusBarProps, currentPathname, platform } = useAppState();
  const {
    useFormClient,
    allClientTypes,
    allIdentificationTypes,
    allTransmitterByUserId,
    onSubmitCreateClients,
  } = useCreateClient();

  useEffect(() => {
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: "Información del nuevo cliente",
      titlesPath: [
        { title: "Clientes", path: "/clients/search/" },
        { title: "Nuevo cliente" },
      ],
      goBackRoute: "/clients/search/",
      showGoBackButton: true,
      statusBarChildren: (
        <>
          <Button
            className={` ${platform === "web" ? "" : "min-w-full"}`}
            label="Guardar"
            icon="pi-save"
            onClick={onSubmitCreateClients}
          />
        </>
      ),
    });
  }, []);

  return (
    <ClientFormComponent
      useFormClient={useFormClient}
      allTransmitterByUserId={allTransmitterByUserId || []}
      allClientTypes={allClientTypes || []}
      allIdentificationTypes={allIdentificationTypes || []}
    />
  );
};
