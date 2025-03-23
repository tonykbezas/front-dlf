import { useEditProfile } from "../hooks/use-edit-profile.hook";
import ProgressSpinnerComponent from "@atoms/progress-spinner/progress-spinner.component";
import { IProfilePayload } from "@core/profile/profile.interface.domain";
import { Button } from "primereact/button";
import { useEffect } from "react";
import { useAppState } from "@contexts/app-state.context";
import { useParams } from "react-router";
import { ProfileSharedContainer } from "@modules/users/shared/profile-shared.container";
// import { ProfileSharedContainer } from "@modules/profile/shared/profile-shared.container";

export const ProfileEditContainer = () => {
  const params = useParams<{ id: string }>();
  const { profile, isPendingProfile, mutateUpdateProfile, useFormEditProfile } =
    useEditProfile(String(params?.id));
  const { setStatusBarProps, currentPathname } = useAppState();
  const { platform } = useAppState();
  useEffect(() => {
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: "Información del impuesto",
      titlesPath: [
        { title: "Impuestos", path: "/profiles/search/" },
        { title: "Nuevo Impuesto" },
      ],
      goBackRoute: "/profilees/search",
      showGoBackButton: true,
      statusBarChildren: (
        <>
          <Button
            className={` ${platform === "web" ? "" : "min-w-full"}`}
            label="Editar"
            icon="pi-save"
            onClick={useFormEditProfile.handleSubmit(
              (data: IProfilePayload) => {
                mutateUpdateProfile(data);
              }
            )}
          />
        </>
      ),
    });
  }, []);

  return (
    <div>
      {isPendingProfile ? (
        <ProgressSpinnerComponent />
      ) : (
        <ProfileSharedContainer
          useFormProfile={useFormEditProfile}
          defaultValues={{ profile, isPendingProfile }}
        />
      )}
    </div>
  );
};
