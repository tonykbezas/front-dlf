import { IDivElementProps, IHeaderElementProps } from "@interfaces/global.interface";
import { ISafeArea } from "@templates/templates.interface";
import { MenuItem } from "primereact/menuitem";
import { Dispatch, SetStateAction } from "react";

export interface MainHeaderComponentProps {
  headerProps?: IHeaderElementProps,
  logoLinkContainer?: IDivElementProps,

  hideMenu: boolean;
  setHideMenu: (data: boolean) => void;
  breadCrumbTitles?: MenuItem[] | undefined;
  setShowMobileMenu: Dispatch<SetStateAction<boolean>>;
  showMobileMenu: boolean;
  insets: ISafeArea;
  logout?: () => void;
}
