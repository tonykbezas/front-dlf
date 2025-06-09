import IconTextComponent from "@atoms/icons/icon-text.component";
import SvgIconsSprite from "@atoms/icons/svg-icons-sprite.component";
import {
  IDivElementProps,
  ILabelElementProps,
  ISpanElementProps,
} from "@interfaces/global.interface";
import { useIonRouter } from "@ionic/react";
import { Avatar, AvatarProps } from "primereact/avatar";
import { Button, ButtonProps } from "primereact/button";
import { TieredMenu } from "primereact/tieredmenu";
import { LegacyRef, useRef } from "react";

const SummaryProfileCardComponent = ({
  avatarContianerProps,
  avatarProps,
  summaryProfileCardComponentContianerProps,
  profileMenuButton,
  nameProfileProps,
  nameProfileText,
  rolProfileProps,
  rolProfileText,
  hideProfileMenuButton,
  logout,
}: {
  summaryProfileCardComponentContianerProps?: IDivElementProps;
  avatarContianerProps?: IDivElementProps;
  avatarProps?: AvatarProps;
  profileMenuButton?: ButtonProps;
  nameProfileProps?: ISpanElementProps;
  nameProfileText?: string;
  rolProfileProps?: ILabelElementProps;
  rolProfileText?: string;
  hideProfileMenuButton?: boolean;
  logout?: () => void;
}): JSX.Element => {
  const profileMenu = useRef<TieredMenu | undefined>(null);
  const router = useIonRouter();

  return (
    <div
      {...summaryProfileCardComponentContianerProps}
      className={
        summaryProfileCardComponentContianerProps?.className ??
        "flex justify-between gap-4 h-16 py-1 px-2 relative"
      }
    >
      <div
        {...avatarContianerProps}
        className={
          "hover:bg-[var(--secondary-color-step-100)] rounded-lg py-1 px-2 hover:cursor-pointer " +
          (avatarContianerProps?.className ??
            "flex flex-row gap-4 justify-center items-center")
        }
        onClick={() => {
           router.push("/profile");
        }}
      >
        <Avatar
          {...avatarProps}
          className={avatarProps?.className ?? "w-12 h-12"}
          image={
            avatarProps?.image ??
            "https://cdn-icons-png.flaticon.com/512/64/64572.png"
          }
          shape={avatarProps?.shape ?? "circle"}
        />
        <div className="profile-summary-card flex flex-col h-full justify-center z-1">
          <span
            {...nameProfileProps}
            className={
              nameProfileProps?.className ??
              "font-bold w-[150px] whitespace-nowrap overflow-hidden text-ellipsis"
            }
          >
            {nameProfileText || "Invitado"}
          </span>
          <span
            {...rolProfileProps}
            className={
              rolProfileProps?.className ??
              "text-sm w-[150px] whitespace-nowrap overflow-hidden text-ellipsis"
            }
          >
            {rolProfileText || "Invitado"}
          </span>
        </div>
      </div>

      {!hideProfileMenuButton && (
        <>
          <TieredMenu
            model={[
              {
                label: "Cerrar Sesión",
                icon: "pi pi-sign-in",
                template: (data) => {
                  return (
                    <IconTextComponent
                      iconTextContainerProps={{
                        className: "p-menuitem-link !pt-[0.5rem] !pb-[0.5rem]",
                        onClick: (e: any) => {
                          logout && logout();
                          profileMenu?.current && profileMenu.current.toggle(e);
                        },
                      }}
                      textComponentProps={{
                        text: data.label,
                      }}
                      iconComponentProps={{
                        iconElementProps: {
                          iconName: " ",
                          iconProps: {
                            className: `p-menuitem-icon icon ${data.icon}`,
                          },
                        },
                      }}
                    />
                  );
                },
              },
            ]}
            popup
            ref={profileMenu as LegacyRef<TieredMenu> | undefined}
            breakpoint="767px"
            className="!left-[auto] !right-2"
            appendTo={"self"}
          />
          <Button
            {...profileMenuButton}
            onClick={(e: any) =>
              profileMenu.current && profileMenu?.current?.toggle(e)
            }
            className={
              profileMenuButton?.className ?? "primary-button p-1 py-2"
            }
          >
            <SvgIconsSprite id={`icon-menu-points`} />
          </Button>
        </>
      )}
    </div>
  );
};

export default SummaryProfileCardComponent;
