import TextComponent from "@atoms/texts/text.component";
import { MainHeaderComponentProps } from "./headers.interfaces";
import { appInformation } from "@constants/app.constants";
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
}: MainHeaderComponentProps) => {
  const history = useHistory();
  const { platform } = useAppState();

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
            nameProfileText={"Jonathan Caiza"}
          />
        </>
      )}
    </header>
  ) : (
    <Panel
      side="left"
      opened={showMobileMenu}
      onBackdropClick={() => setShowMobileMenu(false)}
    >
      <Page
        className={
          "items-stretch  max-h-screen overflow-hidden flex flex-col gap-1 justify-between"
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
        <NavbarMenuComponent />
        <SummaryProfileCardComponent />
      </Page>
    </Panel>
  );
};
