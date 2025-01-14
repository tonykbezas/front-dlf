import { MenuList } from 'konsta/react';
import MenuItemsComponent from './menu-items.component';
import { useAppState } from '@contexts/app-state.context';

const NavbarMenuComponent = () => {
  const { menuData } = useAppState();

  return (
    <MenuList className="menuList">
      <MenuItemsComponent menuItems={menuData || []} level={0} />
    </MenuList>
  );
};

export default NavbarMenuComponent;
