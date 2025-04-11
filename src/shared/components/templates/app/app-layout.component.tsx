import { IonRouterOutlet } from "@ionic/react";
import { KonstaProvider } from "konsta/react";
import { useEffect, useMemo } from "react";
import { Redirect, Route, Switch } from "react-router";
import DashboardLayoutComponent from "@templates/dashboard/dashboard-layout.component";
import GetAuthModuleRoutes from "@modules/auth/routes";
import CatalogsTypeModuleRoutes from "@modules/catalogs-type/routes";
import ClientsModuleRoutes from "@modules/clients/routes";
import DashboardModuleRoutes from "@modules/dashboard/routes";
import ElectronicDocumentsModuleRoutes from "@modules/electronic-documents/routes";
import EmissionPointsModuleRoutes from "@modules/emission-point/routes";
import EstablishmentsModuleRoutes from "@modules/establishments/routes";
import ProductsModuleRoutes from "@modules/products/routes";
import TaxesModuleRoutes from "@modules/taxes/routes";
import TransmittersModuleRoutes from "@modules/transmitter/routes";
import CatalogsModuleRoutes from "@modules/catalogs/routes";
import StadisticsPage from "@modules/dashboard/stadistics/page";
import NotFoundPage from "@modules/not-found/page";
import { useSession } from "@contexts/session.context";
import ProgressSpinnerComponent from "@atoms/progress-spinner/progress-spinner.component";

const AppLayoutComponent = () => {
  const { loadingSession, isAuthenticated } = useSession();
  const authenticatedRoutes = useMemo(
    () => [
      ...DashboardModuleRoutes,
      ...CatalogsModuleRoutes,
      ...CatalogsTypeModuleRoutes,
      ...ClientsModuleRoutes,
      ...ElectronicDocumentsModuleRoutes,
      ...EmissionPointsModuleRoutes,
      ...EstablishmentsModuleRoutes,
      ...ProductsModuleRoutes,
      ...TaxesModuleRoutes,
      ...TransmittersModuleRoutes,
    ],
    []
  );

  const dashboardRoutes = useMemo(
    () => (
      <Switch>
        <Route exact={true} path="/" component={StadisticsPage} />
        {authenticatedRoutes?.map((routeProps, index) => {
          return <Route key={"route-" + index} {...routeProps} />;
        })}
        <Route path="*" component={NotFoundPage} />
      </Switch>
    ),
    [isAuthenticated]
  );

  const authRoutes = useMemo(() => {
    return (
      <Switch>
        {GetAuthModuleRoutes({ isAuthenticated })?.map((routeProps, index) => {
          return <Route key={"route-auth-" + index} {...routeProps} />;
        })}
        <Route path="*">
          <Redirect to="/auth/signin" />
        </Route>
      </Switch>
    );
  }, [isAuthenticated]);
  
  // useEffect(()=>{
  //   console.log({loadingSession});
  // },[
  //   isAuthenticated
  // ]);

  return (
    <KonstaProvider theme="material" dark={false}>
      {loadingSession ? (
        <ProgressSpinnerComponent
          progressSpinnerContainerProps={{
            className:
              "w-screen h-screen flex justify-center items-center flex-col gap-2 absolute top-0 left-0",
          }}
          progressSpinnerProps={{
            className: "main-loading-covers-screen",
          }}
          progressSpinnerMessageProps={{
            titleDescriptionContainerProps: {
              className: "text-[var(--primary-color)]",
            },
            descriptionTextComponentProps: {},
            titleTextComponentProps: {
              text: "Cargando",
              textProps: { className: "font-bold" },
            },
          }}
          showMessage={true}
        />
      ) : (
        <IonRouterOutlet className="flex flex-col h-screen">
          {isAuthenticated ? (
            <DashboardLayoutComponent>
              {dashboardRoutes}
            </DashboardLayoutComponent>
          ) : (
            authRoutes
          )}
        </IonRouterOutlet>
      )}
    </KonstaProvider>
  );
};

export default AppLayoutComponent;
