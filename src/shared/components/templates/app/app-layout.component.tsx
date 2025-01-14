import { IonRouterOutlet } from "@ionic/react";
import ClientProvider from "@providers/client-provider";
import DashboardLayoutComponent from "@templates/dashboard/dashboard-layout.component";
import { KonstaProvider } from "konsta/react";
import { Redirect, Route, RouteProps } from "react-router";

const AppLayoutComponent = ({ routeList }: { routeList: RouteProps[] }) => {
  return (
    <ClientProvider session={null}>
      <KonstaProvider theme="material">
        <IonRouterOutlet>
          <DashboardLayoutComponent>
            <Route path="/" exact={true}>
              <Redirect to="/dashboard" />
            </Route>
            {routeList?.map((routeProps, index) => {
              return <Route {...routeProps} key={"route-" + index} />;
            })}
          </DashboardLayoutComponent>
        </IonRouterOutlet>
      </KonstaProvider>
    </ClientProvider>
  );
};

export default AppLayoutComponent;
