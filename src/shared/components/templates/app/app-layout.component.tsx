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
import { StorageService } from "@core/storage/storage-repository.service.infrastructure";
import { useMutationFindUserById } from "@core/user/use-queries.hook.application";
import { useAppState } from "@contexts/app-state.context";
import UsersModuleRoutes from "@modules/users/routes";
import { useQueryClient } from "@tanstack/react-query";

const AppLayoutComponent = () => {
  const {
    loadingSession,
    isAuthenticated,
    setLoadingSession,
    refreshAccessToken,
    logout,
  } = useSession();
  const queryClient = useQueryClient();
  const { updateUserData } = useAppState();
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
      ...UsersModuleRoutes,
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

  const {
    mutateAsync: asyncMutateFindUserById,
    isPending: isPendingFindUserById,
  } = useMutationFindUserById({});

  useEffect(() => {
    if (isAuthenticated) {
      loadSession();
    }
  }, [isAuthenticated]);

  const loadSession = async () => {
    setLoadingSession(true);
    const userId = await StorageService.getItem<string>("id");
    if (!userId) {
      setLoadingSession(false);
      return;
    }

    const refreshToken = await StorageService.getItem<string>("1");
    try {
      await refreshAccessToken(refreshToken);
      setLoadingSession(true);

      const userData = await asyncMutateFindUserById({
        payload: {
          id: userId,
        },
      });
      updateUserData(userData);
      setLoadingSession(false);
    } catch (error) {

      await queryClient.cancelQueries();
      queryClient.clear();

      await logout();
      // updateUserData(undefined);
      setLoadingSession(false);
    }
  };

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
