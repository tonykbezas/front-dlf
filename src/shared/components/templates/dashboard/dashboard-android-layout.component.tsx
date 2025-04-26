import { MainLayoutComponentProps } from "../templates.interface";
import ProgressSpinnerComponent from "@atoms/progress-spinner/progress-spinner.component";
import { MainHeaderComponent } from "@organisms/headers/main-header.component";
import MenuSvgSprite from "@atoms/icons/menu-svg-sprite.component";
import StatusBarComponent from "@molecules/bars/status-bar.component";
import { Button } from "primereact/button";
import SvgIconsSprite from "@atoms/icons/svg-icons-sprite.component";
import TextComponent from "@atoms/texts/text.component";
import { appInformation } from "@constants/app.constants";
import SummaryProfileCardComponent from "@molecules/cards/summary-profile-card.component";
import {
  IonButtons,
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
} from "@ionic/react";
import { useAppState } from "@contexts/app-state.context";
import { useSession } from "@contexts/session.context";

const DashboardAndroidLayoutComponent = ({
  children,
  insets,
}: MainLayoutComponentProps): JSX.Element => {
  const { logout } = useSession();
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
    userData,
  } = useAppState();
  // const [loading, setLoading] = useState(false);
  const session = true;

  return session ? (
    <IonPage
      className="h-full flex flex-col"
      style={{
        // paddingTop: `${insets.top}px`,
        // paddingBottom: `${insets.bottom}px`,
        paddingBottom: "0.5rem",
        paddingLeft: `${insets.left}px`,
        paddingRight: `${insets.right}px`,
      }}
    >
      {!hideMenu && (
        <MainHeaderComponent
          setHideMenu={setHideMenu}
          hideMenu={hideMenu}
          setShowMobileMenu={setShowMobileMenu}
          showMobileMenu={showMobileMenu}
          insets={insets}
          logout={async () => {
            await logout();
            setHideMenu(true);
          }}
        />
      )}
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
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
          </IonButtons>
          <IonTitle className="px-2">
            <a href={appInformation?.rootPath || "/"}>
              <TextComponent
                textType="h1"
                text="Deleyf"
                textProps={{
                  className: `${platform === "web" ? "logo" : "small-logo"}`,
                }}
              />
            </a>
          </IonTitle>
          <IonButtons slot="end">
            <SummaryProfileCardComponent
              summaryProfileCardComponentContianerProps={{
                className: `flex justify-between gap-4 ${platform === "web" ? "h-20 pl-[18px] py-4 px-3" : "h-16 py-1 px-2"}  relative`
              }}
              avatarProps={{ className: "w-11 h-11" }}
              avatarContianerProps={{
                className:
                  "flex flex-row-reverse gap-4 justify-center items-center",
              }}
              nameProfileProps={{
                className: `font-bold ${ platform === "web" ? "min-w-max" : "w-[108px]"} whitespace-nowrap overflow-hidden text-ellipsis text-right ${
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
                className: `text-sm ${ platform === "web" ? "min-w-max" : "w-[108px]"} whitespace-nowrap overflow-hidden text-ellipsis text-right ${
                  platform === "web" ? "" : "text-xs"
                }`,
              }}
              rolProfileText={"Administrador"}
              hideProfileMenuButton={true}
            />
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <div
          className={
            " w-full h-full overflow-auto flex flex-col gap-2 py-4 px-4"
          }
        >
          <StatusBarComponent
            statusBarProps={statusBarProps}
            setStatusBarProps={setStatusBarProps}
            currentPathname={currentPathname}
            platform={platform}
          />
          {children}
        </div>
      </IonContent>
      <MenuSvgSprite />
    </IonPage>
  ) : (
    <ProgressSpinnerComponent
      progressSpinnerContainerProps={{
        className:
          "w-screen h-screen flex justify-center items-center flex-col gap-2",
      }}
      showMessage={true}
    />
  );
};
export default DashboardAndroidLayoutComponent;
