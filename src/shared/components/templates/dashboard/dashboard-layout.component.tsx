import { IonPage } from "@ionic/react";
// import "../../../styles/globals.styles.css";
import { ReactNode, useEffect, useMemo, useState } from "react";
import DashboardBodyLayoutComponent from "./dashboard-body-layout.component";
import { useAppState } from "@contexts/app-state.context";

const DashboardLayoutComponent = ({ children }: { children: ReactNode }) => {
  const { platform, hideMenu } = useAppState();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true); // Marca cuando el cliente está completamente hidratado
  }, []);

  const pageClass = useMemo(() => {
    if (!hydrated) return `body-app-with-menu`; // Valor predeterminado
    return `${
      platform === "web" && !hideMenu
        ? " body-app-with-menu"
        : " body-app-without-menu"
    }`;
  }, [platform, hideMenu, hydrated]);

  return (
    <IonPage className={pageClass}>
      {/* <Suspense fallback={<p>Cargando...</p>}> */}

      <DashboardBodyLayoutComponent>{children}</DashboardBodyLayoutComponent>
      {/* </Suspense> */}
    </IonPage>
  );
};

export default DashboardLayoutComponent;
