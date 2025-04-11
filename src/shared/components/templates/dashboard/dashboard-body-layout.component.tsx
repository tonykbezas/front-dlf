import { useState } from "react";
import { MainLayoutComponentProps } from "../templates.interface";
import ProgressSpinnerComponent from "@atoms/progress-spinner/progress-spinner.component";
import { MainHeaderComponent } from "@organisms/headers/main-header.component";
import MenuSvgSprite from "@atoms/icons/menu-svg-sprite.component";
import StatusBarComponent from "@molecules/bars/status-bar.component";
import { Navbar } from "konsta/react";
import { Button } from "primereact/button";
import SvgIconsSprite from "@atoms/icons/svg-icons-sprite.component";
import TextComponent from "@atoms/texts/text.component";
import { appInformation } from "@constants/app.constants";
import SummaryProfileCardComponent from "@molecules/cards/summary-profile-card.component";
import { useIonRouter } from "@ionic/react";
import { useAppState } from "@contexts/app-state.context";
import { useSession } from "@contexts/session.context";

const DashboardDesktopLayoutComponent = ({
  children,
  insets,
}: MainLayoutComponentProps): JSX.Element => {
  // const { data: session, status, update } = useSession();
  const {
    showLoadingScreen,
    showLoadingCoversScreen,
    platform,
    hideMenu,
    setHideMenu,
    showMobileMenu,
    setShowMobileMenu,
    statusBarProps,
    setStatusBarProps,
    currentPathname,
  } = useAppState();
  const [loading, setLoading] = useState(false);
  const router = useIonRouter();
  const { session, logout, loadingSession } = useSession();
  // const session = true;

  // useEffect(() => {
  //   update();
  // }, []);

  // useEffect(() => {
  //   if (status === 'unauthenticated') {
  //     // signIn('keycloak');

  //     router.push('/auth/signin');
  //   }
  // }, [status]);

  // useEffect(() => {
  //   if (status !== 'loading' && session && session?.error === 'RefreshAccessTokenError') {
  //     signOut();
  //   }
  //   if (session && !session?.error) {
  //     setTimeout(() => {
  //       setLoading && setLoading(false);
  //     });
  //   }
  // }, [session, status]);

  return (
    <>
      {/* {showLoadingCoversScreen && (
        <ProgressSpinnerComponent
          progressSpinnerContainerProps={{
            className:
              'w-screen h-screen flex justify-center items-center flex-col gap-2 absolute top-0 left-0',
            style: {
              zIndex: '999',
              background: 'rgba(0, 0, 0, 0.75)',
            },
          }}
          progressSpinnerProps={{
            className: 'loading-covers-screen',
            
          }}
          progressSpinnerMessageProps={{
            titleDescriptionContainerProps: {
              className: 'text-[var(--light-color)]',
            },
            descriptionTextComponentProps: {},
            titleTextComponentProps: {
              text: 'Cargando',
              textProps: { className: 'font-bold' },
            },
          }}
          showMessage={true}
        />
      )} */}
      {!hideMenu && (
        <MainHeaderComponent
          setHideMenu={setHideMenu}
          hideMenu={hideMenu}
          setShowMobileMenu={setShowMobileMenu}
          showMobileMenu={showMobileMenu}
          insets={insets}
          logout={() => logout && logout()}
        />
      )}
      {((hideMenu && platform === "web") ||
        (!showMobileMenu && platform !== "web")) && (
        <Navbar
          className="relative"
          // innerClassName="porModificar"
          title={
            <a href={appInformation?.rootPath || "/"}>
              <TextComponent
                textType="h1"
                text="Deleyf"
                textProps={{
                  className: `${platform === "web" ? "logo" : "small-logo"}`,
                }}
              />
            </a>
          }
          left={
            <Button
              onClick={() => {
                setHideMenu(false);
                setShowMobileMenu(true);
              }}
              className="primary-button px-2"
              style={{
                height: platform === "web" ? "40px" : "36px",
                width: platform === "web" ? "40px" : "36px",
              }}
            >
              <SvgIconsSprite id={`icon-menu`} height={24} width={24} />
            </Button>
          }
          right={
            <SummaryProfileCardComponent
              avatarProps={{ className: "w-11 h-11" }}
              avatarContianerProps={{
                className:
                  "flex flex-row-reverse gap-4 justify-center items-center",
              }}
              nameProfileProps={{
                className: `font-bold overflow-auto min-w-max text-right ${
                  platform === "web" ? "" : "text-sm"
                }`,
              }}
              nameProfileText={"Jonathan Caiza"}
              rolProfileProps={{
                className: `text-sm overflow-auto min-w-max text-right ${
                  platform === "web" ? "" : "text-xs"
                }`,
              }}
              rolProfileText={"Administrador"}
              hideProfileMenuButton={true}
            />
          }
        />
      )}
      <main
        className={`w-full h-full overflow-auto flex flex-col gap-2 ${
          platform === "web" ? " py-5 px-8" : " py-4 px-4"
        }`}
      >
        <StatusBarComponent
          statusBarProps={statusBarProps}
          setStatusBarProps={setStatusBarProps}
          currentPathname={currentPathname}
          platform={platform}
        />
        {children}
      </main>
      <MenuSvgSprite />
    </>
  );
  //  : (
  //   <ProgressSpinnerComponent
  //     progressSpinnerContainerProps={{
  //       className:
  //         "w-screen h-screen flex justify-center items-center flex-col gap-2",
  //     }}
  //     showMessage={true}
  //   />
  // );
};
export default DashboardDesktopLayoutComponent;
