import { useProfile } from "../hooks/use-transmitter-user.hook";
import { useEffect } from "react";
import { useAppState } from "@contexts/app-state.context";
import { Button } from "primereact/button";
import { ProfileSharedContainer } from "../../shared/components/profile-form.component";
import { useIonRouter } from "@ionic/react";

export const TransmitterUserContainer = () => {
  const router = useIonRouter();
  const { setStatusBarProps, currentPathname, platform } = useAppState();

  useEffect(() => {
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: "Crear nuevo de usuario",
      titlesPath: [
        {
          title: "Nuevo usuario",
          path: "/users/create",
        },
      ],
      goBackRoute: "/",
      showGoBackButton: false,
      statusBarChildren: (
        <>
          <Button
            className={` ${platform === "web" ? "" : "min-w-full"}`}
            label="Guardar"
            icon="pi-user-edit"
            onClick={() => {
              console.log("Guardar...");
            }}
          />
        </>
      ),
    });
  }, []);

  return <div>Formulario creación de nuevo usuario....</div>;
};
