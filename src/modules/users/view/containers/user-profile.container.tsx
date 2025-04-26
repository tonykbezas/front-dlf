import { useEffect } from "react";
import { useAppState } from "@contexts/app-state.context";
import { Button } from "primereact/button";
import TitleDescriptionComponent from "@molecules/textset/title-description.component";
import { useUserProfile } from "../hooks/use-profile.hook";
import { Avatar } from "primereact/avatar";
import TextComponent from "@atoms/texts/text.component";
import { useIonRouter } from "@ionic/react";
import ProgressSpinnerComponent from "@atoms/progress-spinner/progress-spinner.component";

export const UserProfileContainer = ({ userId }: { userId?: string }) => {
  const router = useIonRouter();
  const { setStatusBarProps, currentPathname, platform, userData } =
    useAppState();
  const { userDataFound, isLoading } = useUserProfile({
    userId: userId || userData?.userId || "",
  });

  useEffect(() => {
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: "Perfil de usuario",
      titlesPath: [
        {
          title: `${userId ? "Perfil de usuario" : "Mi perfil"}`,
          path: `${userId ? "/users/profile/" + userId : "/profile"}`,
        },
      ],
      goBackRoute: "/",
      showGoBackButton: false,
      statusBarChildren: (
        <>
          {!userId && (
            <Button
              className={` ${platform === "web" ? "" : "min-w-full"}`}
              label="Cambiar contraseña"
              icon="pi-key"
              // onClick={onSubmitCreateEmissionPoints}
            />
          )}
          <Button
            className={` ${platform === "web" ? "" : "min-w-full"}`}
            label="Editar"
            icon="pi-user-edit"
            onClick={() => {
              router.push(
                `${userId ? "/users/profile/edit/" + userId : "/profile/edit"}`
              );
              // router.push("/users/profile/edit/" + userId);
            }}
          />
        </>
      ),
    });
  }, []);

  return (
    <div className="w-full h-full">
      {isLoading ? (
        <ProgressSpinnerComponent
          progressSpinnerContainerProps={{
            className:
              "w-full h-full m-auto flex justify-center items-center flex-col gap-2",
          }}
          showMessage={true}
        />
      ) : (
        <div className="flex flex-col gap-4 p-4 items-center">
          <div className="flex flex-col p-4 justify-center items-center">
            <Avatar
              className={"w-[128px] h-[128px]"}
              image={
                // userDataFound?.userDetail?.profileUrl ??
                "https://cdn-icons-png.flaticon.com/512/64/64572.png"
              }
              shape={"circle"}
            />
            <div className="profile-summary-card flex flex-col h-full justify-center items-center z-1">
              <span
                className={
                  "font-bold whitespace-nowrap overflow-hidden text-ellipsis"
                }
              >
                {"Administrador".toUpperCase()}
              </span>
              <span
                className={
                  " text-sm whitespace-nowrap overflow-hidden text-ellipsis"
                }
              >
                {userDataFound?.username || ""}
              </span>
              <span
                className={
                  " text-sm whitespace-nowrap overflow-hidden text-ellipsis"
                }
              >
                {userDataFound?.userDetail.fullname || ""}
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-6 w-full max-w-4xl">
            <TextComponent
              textType="h3"
              text={"Información personal"}
              textProps={{
                className: "p-2 truncate font-bold w-full text-center text-lg",
              }}
            />
            <div className="flex flex-col gap-8">
              <div className="grid grid-cols-2  gap-4">
                <TitleDescriptionComponent
                  titleDescriptionContainerProps={{
                    className: "flex flex-col gap-1 items-center",
                  }}
                  titleTextComponentProps={{
                    text: "Correo electrónico/Usuario: ",
                  }}
                  descriptionTextComponentProps={{
                    text: userDataFound?.username || "",
                  }}
                />
                <TitleDescriptionComponent
                  titleDescriptionContainerProps={{
                    className: "flex flex-col gap-1 items-center",
                  }}
                  titleTextComponentProps={{
                    text: "Nombre:",
                  }}
                  descriptionTextComponentProps={{
                    text: userDataFound?.userDetail.fullname || "",
                  }}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <TitleDescriptionComponent
                  titleDescriptionContainerProps={{
                    className: "flex flex-col gap-1 items-center",
                  }}
                  titleTextComponentProps={{
                    text: "Tipo identificación:",
                  }}
                  descriptionTextComponentProps={{
                    text: userDataFound?.userDetail?.identityType?.name || "",
                  }}
                />
                <TitleDescriptionComponent
                  titleDescriptionContainerProps={{
                    className: "flex flex-col gap-1 items-center",
                  }}
                  titleTextComponentProps={{
                    text: "Identificación:",
                  }}
                  descriptionTextComponentProps={{
                    text: userDataFound?.userDetail?.identityNumber || "",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
