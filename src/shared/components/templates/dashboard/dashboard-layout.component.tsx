import { isPlatform } from "@ionic/react";
import { ReactNode, useEffect, useMemo, useState } from "react";
import { useAppState } from "@contexts/app-state.context";
import DashboardAndroidLayoutComponent from "./dashboard-android-layout.component";
import { ISafeArea } from "@templates/templates.interface";
import { SafeArea, SafeAreaInsets } from "capacitor-plugin-safe-area";
import { Page } from "konsta/react";
import DashboardDesktopLayoutComponent from "./dashboard-body-layout.component";

const DashboardLayoutComponent = ({ children }: { children: ReactNode }) => {
  const defaultInsets = {
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  };
  const { platform, hideMenu } = useAppState();
  const [hydrated, setHydrated] = useState(false);
  const [insets, setInsets] = useState<ISafeArea>(defaultInsets);

  const configureSafeAreas = async () => {
    const safeAreaData = await SafeArea.getSafeAreaInsets();
    const { insets } = safeAreaData;
    setInsets(insets ? insets : defaultInsets);

    SafeArea.addListener("safeAreaChanged", (data: SafeAreaInsets) => {
      setInsets(data?.insets ? data.insets : defaultInsets);
    });
  };

  useEffect(() => {
    setHydrated(true);
    configureSafeAreas();
  }, []);

  const pageClass = useMemo(() => {
    if (!hydrated) return `body-app-with-menu`; // Valor predeterminado
    return `${
      platform === "web" && !hideMenu
        ? " body-app-with-menu"
        : " body-app-without-menu"
    }`;
  }, [platform, hideMenu, hydrated]);

  return isPlatform("android") && platform !== "web"? (
    <>
      <div
        style={{
          display: "flex",
          width: "100%",
          paddingTop: `${insets.top}px`,
          background: "var(--primary-color)",
          zIndex: "999",
        }}
      ></div>
      <DashboardAndroidLayoutComponent insets={insets}>
        {children}
      </DashboardAndroidLayoutComponent>
    </>
  ) : (
    <Page className={pageClass}>
      <DashboardDesktopLayoutComponent insets={insets}>
        {children}
      </DashboardDesktopLayoutComponent>
    </Page>
  );
};

export default DashboardLayoutComponent;
