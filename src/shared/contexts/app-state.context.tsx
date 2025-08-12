import { Capacitor } from "@capacitor/core";
import { menuData } from "@dataTest/menu-items.data";
import { useMediaQueryStyle } from "@utils/helpers/use-media-query-style.hook";
import React, { createContext, useContext, useState } from "react";
import { IUserProps } from "@core/user/user.interface.domain";
import { ITransmitterProps } from "@core/transmitter/transmitter.interface.domain";
import { StorageService } from "@core/storage/storage-repository.service.infrastructure";

export interface ITitlesPathProps {
  title: string;
  path?: string;
}

export interface IStatusbarProps {
  titlesPath?: ITitlesPathProps[];
  pageTitle?: string;
  currentPath?: string;
  goBackRoute?: string;
  showGoBackButton?: boolean;
  statusBarChildren?: React.ReactElement;
}

export interface IToggleMenuItem {
  key: string;
  parentKey?: string;
  type?: "path" | "menu";
}

export interface IUserAndTransmittersData extends IUserProps{
  transmitters: ITransmitterProps[];
}
export interface IAppStateContextProps {
  statusBarProps?: IStatusbarProps;
  setStatusBarProps: React.Dispatch<
    React.SetStateAction<IStatusbarProps | undefined>
  >;
  showLoadingScreen: boolean;
  setShowLoadingScreen: React.Dispatch<React.SetStateAction<boolean>>;
  showLoadingCoversScreen: boolean;
  setShowLoadingCoversScreen: React.Dispatch<React.SetStateAction<boolean>>;
  currentPathname?: string;
  platform: "web" | "ios" | "android" | string;
  toggleMenuItem: (data: IToggleMenuItem) => void;
  openItems: Record<string, boolean>;
  setOpenItems: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  pathItems: Record<string, boolean>;
  setPathItems: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  menuData: IMenuItemProps[];
  menuItemIdSelected?: string;
  setMenuItemIdSelected: React.Dispatch<
    React.SetStateAction<string | undefined>
  >;
  hideMenu: boolean;
  setHideMenu: React.Dispatch<React.SetStateAction<boolean>>;
  showMobileMenu: boolean;
  setShowMobileMenu: React.Dispatch<React.SetStateAction<boolean>>;
  currentItemSelected?: string;
  setCurrentItemSelected: React.Dispatch<
    React.SetStateAction<string | undefined>
  >;
  userData: IUserAndTransmittersData | undefined | null;
  updateUserData: (userData?: IUserProps) => void;
}

export interface IMenuItemProps {
  id: string;
  label: string;
  icon: string;
  route?: string;
  items?: IMenuItemProps[];
}

const AppStateContext = createContext<IAppStateContextProps | undefined>(
  undefined
);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const isMobile = useMediaQueryStyle("(max-width: 800px)");

  const [statusBarProps, setStatusBarProps] = useState<IStatusbarProps>();
  const [showLoadingScreen, setShowLoadingScreen] = useState<boolean>(false);
  const [showLoadingCoversScreen, setShowLoadingCoversScreen] =
    useState<boolean>(false);
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});
  const [pathItems, setPathItems] = useState<Record<string, boolean>>({});
  const [menuItemIdSelected, setMenuItemIdSelected] = useState<string>();
  const [currentItemSelected, setCurrentItemSelected] = useState<string>();
  const [userData, setUserData] = useState<
    IUserAndTransmittersData | undefined | null
  >();

  const [hideMenu, setHideMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const toggleMenuItem = ({ type, key }: IToggleMenuItem) => {
    if (type === "path") {
      setOpenItems({});
      setPathItems((prev) => {
        return {
          ...prev,
          [key]: true,
        };
      });
    } else {
      setOpenItems((prev) => {
        return {
          ...prev,
          [key]: !prev[key],
        };
      });
    }
  };

  const updateUserData = async (userData?: IUserProps) => {
    const userTransmitters =
      (await StorageService.getItem<ITransmitterProps[]>("userTransmitters")) ||
      [];
    setUserData(
      userData
        ? {
            ...userData,
            transmitters: userTransmitters,
          }
        : undefined
    );
  };

  return (
    <AppStateContext.Provider
      value={{
        statusBarProps,
        setStatusBarProps,
        showLoadingScreen,
        setShowLoadingScreen,
        showLoadingCoversScreen,
        setShowLoadingCoversScreen,
        platform:
          Capacitor.getPlatform() === "web"
            ? isMobile
              ? "android"
              : "web"
            : Capacitor.getPlatform(),
        toggleMenuItem,
        openItems,
        setOpenItems,
        pathItems,
        setPathItems,
        menuData: menuData,
        setMenuItemIdSelected,
        menuItemIdSelected,
        hideMenu,
        setHideMenu,
        setShowMobileMenu,
        showMobileMenu,
        setCurrentItemSelected,
        currentItemSelected,
        updateUserData,
        userData,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error("useAppState debe ser usado dentro de un AppStateProvider");
  }
  return context;
};
