import TextComponent from "@atoms/texts/text.component";
import { MainHeaderComponentProps } from "./headers.interfaces";
import NavbarMenuComponent from "@molecules/bars/navbar-menu.component";
import { Button } from "primereact/button";
import SvgIconsSprite from "@atoms/icons/svg-icons-sprite.component";
import { Navbar, Page, Panel } from "konsta/react";
import { useEffect } from "react";
import { useAppState } from "@contexts/app-state.context";
import SummaryProfileCardComponent from "@molecules/cards/summary-profile-card.component";
import { useHistory } from "react-router";

export const MainHeaderComponent = ({
  headerProps,
  logoLinkContainer,
  setHideMenu,
  hideMenu,
  showMobileMenu,
  setShowMobileMenu,
  insets,
  logout,
}: MainHeaderComponentProps) => {
  const history = useHistory();
  const { platform, userData } = useAppState();

  useEffect(() => {
    console.log({ platform });
  }, [platform]);

  return platform === "web" ? (
    <header
      {...headerProps}
      className={
        headerProps?.className ||
        "lateral-menu-bar min-w-72 items-stretch max-h-screen overflow-hidden flex flex-col gap-1 justify-between"
      }
    >
      <Navbar
        className="relative"
        title={
          <div {...logoLinkContainer} onClick={() => history.push("/")}>
            <TextComponent
              textType="h1"
              text="Deleyf"
              textProps={{
                className: "logo",
              }}
            />
          </div>
        }
        right={
          <Button
            onClick={() => {
              setHideMenu(true);
            }}
            className="primary-button px-2"
            style={{
              height: "40px",
              width: "40px",
            }}
          >
            <SvgIconsSprite id={`icon-menu`} height={24} width={24} />
          </Button>
        }
      />
      {!hideMenu && (
        <>
          <NavbarMenuComponent />
          <SummaryProfileCardComponent
            rolProfileText={"Administrador"}
            nameProfileText={
              (userData?.userDetail?.name
                ? userData?.userDetail?.name + " "
                : "") +
              (userData?.userDetail?.surname || userData?.username || "")
            }
            logout={() => logout && logout()}
          />
        </>
      )}
    </header>
  ) : (
    <Panel
      side="left"
      opened={showMobileMenu}
      onBackdropClick={() => setShowMobileMenu(false)}
      style={{
        paddingTop: `${insets.top}px`,
        // paddingBottom: `${insets.bottom}px`,
        paddingBottom: "1rem",
        paddingLeft: `${insets.left}px`,
        // paddingRight: `${insets.right}px`,
      }}
    >
      <Page
        className={
          "relative items-stretch max-h-screen overflow-hidden flex flex-col gap-1 justify-around"
        }
      >
        <Navbar
          className="relative"
          titleClassName="!h-10 pb-2"
          title={
            <div {...logoLinkContainer} onClick={() => history.push("/")}>
              <TextComponent
                textType="h1"
                text="Deleyf"
                textProps={{
                  className: "logo",
                }}
              />
            </div>
          }
          right={
            <Button
              onClick={() => {
                setShowMobileMenu(false);
              }}
              className="primary-button px-2"
              style={{
                height: "40px",
                width: "40px",
              }}
            >
              <SvgIconsSprite id={`icon-menu`} height={24} width={24} />
            </Button>
          }
        />
        <NavbarMenuComponent closeMobileMenu={() => setShowMobileMenu(false)} />
        <SummaryProfileCardComponent
          rolProfileText={"Administrador"}
          nameProfileText={
            (userData?.userDetail?.name
              ? userData?.userDetail?.name + " "
              : "") +
            (userData?.userDetail?.surname || userData?.username || "")
          }
          logout={() => logout && logout()}
        />
      </Page>
    </Panel>
  );
};
