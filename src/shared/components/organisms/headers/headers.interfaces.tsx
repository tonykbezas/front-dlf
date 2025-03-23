import { IDivElementProps, IHeaderElementProps, ILinkElementProps } from "@interfaces/global.interface";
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
}
