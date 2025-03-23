import SvgIconsSprite from '@atoms/icons/svg-icons-sprite.component';
import TextComponent from '@atoms/texts/text.component';
import { IAccordionTabElementProps } from '@interfaces/global.interface';
import AccordionPanelComponent from '@molecules/panels/accordion-panel.component';
import { MenuList, MenuListItem } from 'konsta/react';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';

const AccordionMenuComponent = ({
  menuData,
  menuIndex,
  level,
  menuId,
}: {
  menuData: any[];
  menuIndex: number;
  level: number;
  menuId: string;
}) => {
  const [activeIndicesMain, setActiveIndicesMain] = useState<number | null>(null);
  const [selected, setSelected] = useState<string>();
  const {pathname} = useLocation();
  // const searchParams = useSearchParams();

  const generateMenu = ({
    menuDataOption,
    level,
    menuId,
  }: {
    menuDataOption: any;
    level: number;
    menuId: string;
  }) => {
    // const queryParams = searchParams.toString();
    // const fullPath = `${pathname}${queryParams ? '?' + queryParams : ''}`;
    const fullPath = pathname;
    return (
      <div
        key={'item-' + menuId}
        className={
          'nav-menu-option flex gap-2' +
          `${fullPath === menuDataOption?.route ? ' inner-borde' : ''}`
        }
      >
        {menuDataOption?.icon && <SvgIconsSprite id={`icon-${menuDataOption?.icon}`} />}

        <TextComponent
          text={menuDataOption.label}
          textType={menuDataOption?.route ? 'Link' : 'label'}
          textProps={{
            className: (level === 0 ? 'font-bold' : '') + ' menu-item-text',
            href: menuDataOption?.route,
          }}
        />
      </div>
    );
  };

  const generateAcordionMenu = ({
    menuDataOption,
    menuIndex,
    level,
    menuId,
  }: {
    menuDataOption: any;
    menuIndex: number;
    level: number;
    menuId: string;
  }): IAccordionTabElementProps => {
    return {
      headerTemplate: (
        // <div id={menuId} className="flex gap-2 w-full ">
        //   {menuDataOption?.icon && <SvgIconsSprite id={`icon-${menuDataOption?.icon}`} />}
        //   <TextComponent
        //     text={menuDataOption.label}
        //     textType={'label'}
        //     textProps={{
        //       className: 'menu-item-text font-bold',
        //     }}
        //   />
        // </div>
        <MenuList className="my-8 z-10 py-1 relative z-10 !m-0 !p-0 !flex !w-full ">
          <MenuListItem
            className="menu-item-konsta"
            title={menuDataOption.label}
            active={selected === 'home'}
            onClick={() => setSelected('home')}
            media={<SvgIconsSprite id={`icon-${menuDataOption?.icon}`} />}
          />
        </MenuList>
      ),
      headerClassName: 'nav-menu-header',
      children: (
        <div key={menuId + '-body'} className="gap-[0.125rem] flex flex-col">
          {menuDataOption?.items && menuDataOption?.items[0]?.items ? (
            <AccordionMenuComponent
              menuData={menuDataOption?.items}
              menuIndex={menuIndex + 1}
              level={level + 1}
              menuId={`menu-sub-option-${level}${menuIndex + 1}`}
            />
          ) : (
            <>
              {menuDataOption?.items?.map((item: any, index: number) => {
                return generateMenu({
                  menuDataOption: item,
                  level: level,
                  menuId: `${level}${menuIndex}${index}`,
                });
              })}
            </>
          )}
        </div>
      ),
    };
  };

  useEffect(() => {
    // const queryParams = searchParams.toString();
    // const fullPath = `${pathname}${queryParams ? '?' + queryParams : ''}`;
    const fullPath = pathname;
    const tab = menuData.findIndex((item) => {
      return item.items.some((option: any) => {
        return option?.route === fullPath;
      });
    });
    setActiveIndicesMain(tab);
  }, [pathname]);

  return (
    <AccordionPanelComponent
      key={menuId}
      panelsData={menuData?.map((item: any, index: number) => {
        return generateAcordionMenu({
          menuDataOption: item,
          menuIndex: index,
          level: level,
          menuId: `${level}${menuIndex}${index}`,
        });
      })}
      AccordionElementProps={{
        itemID: '',
        activeIndex: activeIndicesMain,
        onTabChange: (event) => {
          const index =
            event.index !== null
              ? typeof event.index === 'number'
                ? event.index
                : event.index[0]
              : null;
          setActiveIndicesMain(index);
        },
        style: {
          paddingLeft: `${level <= 1 ? 0 : level / 2}rem`,
        },
      }}
    />
  );
};

export default AccordionMenuComponent;
