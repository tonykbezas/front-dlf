import { MenuList } from "konsta/react";
import MenuItemsComponent from "./menu-items.component";
import { useAppState } from "@contexts/app-state.context";

const NavbarMenuComponent = ({
  closeMobileMenu,
}: {
  closeMobileMenu?: () => void;
}) => {
  const { menuData } = useAppState();

  return (
    <MenuList className="menuList">
      <MenuItemsComponent menuItems={menuData || []} level={0} closeMobileMenu={closeMobileMenu}/>
    </MenuList>
  );
};

export default NavbarMenuComponent;
