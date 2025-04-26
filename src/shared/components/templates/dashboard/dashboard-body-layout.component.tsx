import { MainLayoutComponentProps } from "../templates.interface";
import { MainHeaderComponent } from "@organisms/headers/main-header.component";
import MenuSvgSprite from "@atoms/icons/menu-svg-sprite.component";
import StatusBarComponent from "@molecules/bars/status-bar.component";
import { Navbar } from "konsta/react";
import { Button } from "primereact/button";
import SvgIconsSprite from "@atoms/icons/svg-icons-sprite.component";
import TextComponent from "@atoms/texts/text.component";
import { appInformation } from "@constants/app.constants";
import SummaryProfileCardComponent from "@molecules/cards/summary-profile-card.component";
import { useAppState } from "@contexts/app-state.context";
import { useSession } from "@contexts/session.context";
import { useIonRouter } from "@ionic/react";

const DashboardDesktopLayoutComponent = ({
  children,
  insets,
}: MainLayoutComponentProps): JSX.Element => {
  const {
    platform,
    hideMenu,
    setHideMenu,
    showMobileMenu,
    setShowMobileMenu,
    statusBarProps,
    setStatusBarProps,
    currentPathname,
  } = useAppState();
  const { logout } = useSession();
  const { userData } = useAppState();
  const router = useIonRouter();

  return (
    <>
      {!hideMenu && (
        <MainHeaderComponent
          setHideMenu={setHideMenu}
          hideMenu={hideMenu}
          setShowMobileMenu={setShowMobileMenu}
          showMobileMenu={showMobileMenu}
          insets={insets}
          logout={() => {
            logout();
            platform === "web" ? setHideMenu(false) : setHideMenu(true);
            setShowMobileMenu(false);
          }}
        />
      )}
      {((hideMenu && platform === "web") ||
        (!showMobileMenu && platform !== "web")) && (
        <Navbar
          className="relative"
          title={
            // <a href={appInformation?.rootPath || "/"}>
            <TextComponent
              textType="h1"
              text="Deleyf"
              textProps={{
                className: `${
                  platform === "web" ? "logo" : "small-logo "
                } hover:bg-[var(--secondary-color-step-100)] rounded-lg py-1 px-2 hover:cursor-pointer`,
                onClick: () => {
                  router.push("/");
                },
              }}
            />
            // </a>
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
                className: `font-bold ${
                  platform === "web" ? "min-w-max" : "w-[120px]"
                } whitespace-nowrap overflow-hidden text-ellipsis text-right ${
                  platform === "web" ? "" : "text-sm"
                }`,
              }}
              nameProfileText={
                (userData?.userDetail?.name
                  ? userData?.userDetail?.name + " "
                  : "") +
                (userData?.userDetail?.surname || userData?.username || "")
              }
              rolProfileProps={{
                className: `text-sm ${
                  platform === "web" ? "min-w-max" : "w-[120px]"
                } whitespace-nowrap overflow-hidden text-ellipsis text-right ${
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
};
export default DashboardDesktopLayoutComponent;
