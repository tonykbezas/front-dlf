import ProgressSpinnerComponent from "@atoms/progress-spinner/progress-spinner.component";
import { Button } from "primereact/button";
import { useEffect } from "react";
import { useAppState } from "@contexts/app-state.context";
import { ProfileSharedContainer } from "@modules/users/shared/components/profile-form.component";
import { useEditUser } from "../hooks/use-edit-user.hook";

export const EditUserProfileContainer = ({ userId }: { userId?: string }) => {
  const { setStatusBarProps, currentPathname, platform, userData } =
    useAppState();
  const {
    isLoading,
    useFormEditUser,
    allIdentificationTypes,
    uploadedProfilePhotoFile,
    userProfilePhotoUrl,
    setUploadedProfilePhotoFile,
    onSubmitEditUserProfile,
  } = useEditUser({
    userId: userId || userData?.userId || "",
  });

  useEffect(() => {
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: "Editar perfil de usuario",
      titlesPath: [
        {
          title: `${userId ? "Perfil de usuario" : "Mi perfil"}`,
          path: `${userId ? "/users/profile/" + userId : "/profile"}`,
        },
        { title: "Editar perfil", path: "/profile/edit" },
      ],
      goBackRoute: "/profile",
      showGoBackButton: true,
      statusBarChildren: (
        <>
          <Button
            className={` ${platform === "web" ? "" : "min-w-full"}`}
            label="Guardar"
            icon="pi-user-edit"
            onClick={onSubmitEditUserProfile}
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
        <ProfileSharedContainer
          useFormProfile={useFormEditUser}
          allIdentificationTypes={allIdentificationTypes}
          uploadedProfilePhotoFile={uploadedProfilePhotoFile}
          setUploadedProfilePhotoFile={setUploadedProfilePhotoFile}
          userProfilePhotoUrl={userProfilePhotoUrl}
        />
      )}
    </div>
  );
};
