import SvgIconsSprite from "@atoms/icons/svg-icons-sprite.component";
import { IMenuItemProps, useAppState } from "@contexts/app-state.context";
import { useIonRouter } from "@ionic/react";
import { MenuListItem } from "konsta/react";
import { Fragment, useEffect, useState } from "react";

const MenuItemsComponent = ({
  menuItems,
  parentData,
  level,
  closeMobileMenu,
}: {
  menuItems: IMenuItemProps[];
  parentData?: IMenuItemProps;
  level: number;
  closeMobileMenu?: () => void;
}) => {
  const router = useIonRouter();
  const [currentMenuData, setCurrentMenuData] = useState<IMenuItemProps>();
  const { currentPathname, currentItemSelected, setCurrentItemSelected } =
    useAppState();

  useEffect(() => {
    setCurrentMenuData({
      ...(parentData || { id: "", icon: "", label: "" }),
      items: menuItems,
    });
  }, [menuItems, parentData]);

  useEffect(() => {
    if (currentPathname) {
      setCurrentMenuData((previewData: any) => {
        return {
          ...previewData,
          items: previewData?.items
            ? previewData?.items?.map((item: IMenuItemProps) => {
                return {
                  ...item,
                  selected:
                    item?.items && item?.items?.length > 0
                      ? item?.items?.some((item: IMenuItemProps) => {
                          return item?.items
                            ? item?.items?.some((option: IMenuItemProps) => {
                                return option?.items
                                  ? option?.items?.some((option: any) => {
                                      return option?.route === currentPathname;
                                    })
                                  : option?.route === currentPathname;
                              })
                            : item?.route === currentPathname;
                        })
                      : item?.route === currentPathname,
                };
              })
            : undefined,
        };
      });
    }
  }, [currentPathname]);

  const selectItem = (itemId: string) => {
    setCurrentMenuData((previewData: any) => {
      const newData = {
        ...previewData,
        items: previewData?.items
          ? previewData?.items?.map((item: any) => {
              return {
                ...item,
                selected: item?.selected === true ? false : item?.id === itemId,
              };
            })
          : undefined,
      };
      return newData;
    });
  };

  return currentMenuData?.items?.map((item: any, index: number) => {
    const hasChildren = item?.items?.length > 0;
    return (
      <Fragment key={item?.id}>
        <MenuListItem
          title={item.label}
          media={item?.icon && <SvgIconsSprite id={`icon-${item?.icon}`} />}
          onClick={() => {
            if (currentItemSelected !== item?.id) selectItem(item?.id);

            if (!hasChildren) {
              console.log({closeMobileMenu});
              closeMobileMenu && closeMobileMenu();
              router.push(item?.route || "#");
            }

            if (item?.route) setCurrentItemSelected(item?.id);
          }}
          subtitle={
            hasChildren ? (
              item?.selected ? (
                <SvgIconsSprite id={`icon-up-arrow`} height={14} width={14} />
              ) : (
                <SvgIconsSprite id={`icon-down-arrow`} height={14} width={14} />
              )
            ) : undefined
          }
          active={item?.selected}
          className={
            "menuListItem " +
            (!hasChildren && item?.selected ? "!pointer-events-none " : "")
          }
          style={{
            paddingLeft: `${level}rem`,
          }}
        />
        {hasChildren && item?.selected && (
          <MenuItemsComponent
            menuItems={item?.items}
            parentData={item}
            level={level + 1}
            closeMobileMenu={closeMobileMenu}
          />
        )}
      </Fragment>
    );
  });
};

export default MenuItemsComponent;
