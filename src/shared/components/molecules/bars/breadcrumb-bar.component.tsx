import TextComponent from "@atoms/texts/text.component";
import { ITitlesPathProps } from "@contexts/app-state.context";
import { useIonRouter } from "@ionic/react";
import {
  Breadcrumbs,
  BreadcrumbsCollapsed,
  BreadcrumbsItem,
  BreadcrumbsSeparator,
  List,
  ListItem,
  Popover,
} from "konsta/react";
import { useMemo, useRef, useState } from "react";

const BreadcrumbBarComponent = ({ items }: { items?: ITitlesPathProps[] }) => {
  const router = useIonRouter();
  const popoverTargetRef = useRef(null);
  const [popoverOpened, setPopoverOpened] = useState(false);

  const startRoute = useMemo(
    () => (items ? items.length > 0 && items[0] : undefined),
    [items]
  );
  const middleRoutes = useMemo(
    () =>
      items && items.length > 1 ? items?.slice(1, items.length - 1) : undefined,
    [items]
  );
  const lastRoute = useMemo(
    () => (items && items.length > 1 ? items[items.length - 1] : undefined),
    [items]
  );

  const openPopover = (targetRef: any) => {
    popoverTargetRef.current = targetRef;
    setPopoverOpened(true);
  };

  return (
    startRoute &&
    items && (
      <>
        <Breadcrumbs>
          <BreadcrumbsItem
            className="!p-0"
            active={!lastRoute || lastRoute === startRoute}
          >
            <TextComponent
              textType="label"
              text={startRoute?.title}
              textProps={{
                onClick: () => {
                  router.push(startRoute?.path || "#");
                },
                className: `py-1 px-3 truncate ${
                  !lastRoute || lastRoute === startRoute
                    ? ""
                    : "hover:bg-[var(--secondary-color-step-300)] hover:cursor-pointer"
                }`,
              }}
            />
          </BreadcrumbsItem>
          {middleRoutes &&
            middleRoutes?.length > 0 &&
            lastRoute !== middleRoutes[0] && (
              <>
                <BreadcrumbsSeparator />
                <BreadcrumbsCollapsed
                  className="popover-breadcrumbs-collapsed"
                  onClick={() => openPopover(".popover-breadcrumbs-collapsed")}
                />
              </>
            )}
          {lastRoute && lastRoute !== startRoute && (
            <>
              <BreadcrumbsSeparator />
              <BreadcrumbsItem className="text-ellipsis !p-0" active>
                <TextComponent
                  textType="label"
                  text={lastRoute?.title}
                  textProps={{
                    className: "py-1 px-3 truncate",
                  }}
                />
              </BreadcrumbsItem>
            </>
          )}
        </Breadcrumbs>
        {middleRoutes && lastRoute !== middleRoutes[0] && (
          <Popover
            opened={popoverOpened}
            className="bg-[var(--light-color)] min-w-max  max-w-full rounded-lg"
            target={popoverTargetRef.current}
            onBackdropClick={() => setPopoverOpened(false)}
          >
            <List nested>
              {middleRoutes.map((item, index) => {
                return (
                  <ListItem
                    key={"middleItems-" + index}
                    link
                    title={item?.title}
                    className="truncate"
                    onClick={() => setPopoverOpened(false)}
                  />
                );
              })}
            </List>
          </Popover>
        )}
      </>
    )
  );
};

export default BreadcrumbBarComponent;
