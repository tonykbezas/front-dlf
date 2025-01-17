import { IonRouterOutlet } from "@ionic/react";
import { KonstaProvider } from "konsta/react";
import { useMemo } from "react";
import { Redirect, Route, Switch } from "react-router";
import DashboardLayoutComponent from "@templates/dashboard/dashboard-layout.component";
import GetAuthModuleRoutes from "@modules/auth/routes";
import { useAppState } from "@contexts/app-state.context";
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

const AppLayoutComponent = () => {
  const { isAuthenticated } = useAppState();

  const authenticatedRoutes = useMemo(
    () => [
      ...CatalogsModuleRoutes,
      ...CatalogsTypeModuleRoutes,
      ...ClientsModuleRoutes,
      ...DashboardModuleRoutes,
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

  const authRoutes = useMemo(
    () => (
      <Switch>
        {GetAuthModuleRoutes({ isAuthenticated })?.map((routeProps, index) => {
          return <Route key={"route-auth-" + index} {...routeProps} />;
        })}
        <Route path="*">
          <Redirect to="/auth/signin" />
        </Route>
      </Switch>
    ),
    [isAuthenticated]
  );

  return (
    <KonstaProvider theme="material">
      <IonRouterOutlet>
        {isAuthenticated ? (
          <DashboardLayoutComponent>{dashboardRoutes}</DashboardLayoutComponent>
        ) : (
          authRoutes
        )}
      </IonRouterOutlet>
    </KonstaProvider>
  );
};

export default AppLayoutComponent;
