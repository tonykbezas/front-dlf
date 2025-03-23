import { IonPage } from "@ionic/react";
import { ReactNode, useEffect, useMemo, useState } from "react";
import DashboardBodyLayoutComponent from "./dashboard-body-layout.component";
import { useAppState } from "@contexts/app-state.context";
// import { useHistory } from "react-router";

const DashboardLayoutComponent = ({ children }: { children: ReactNode }) => {
  const { platform, hideMenu } = useAppState();
  const [hydrated, setHydrated] = useState(false);
  // const history = useHistory();

  useEffect(() => {
    setHydrated(true);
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
