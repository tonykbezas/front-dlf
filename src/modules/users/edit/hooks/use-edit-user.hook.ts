import { CatalogTypeCodes } from "@constants/catalogs-type/catalogs-type.constant";
import { useAppState } from "@contexts/app-state.context";
import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import { useQueryGetCatalogueByCode } from "@core/catalog-value/use-queries.hook.application";
import {
  useMutationFindUserById,
  useMutationPatchUser,
} from "@core/user/use-queries.hook.application";
import { IUserFormProps } from "@modules/users/shared/interfaces/user-form.interface";
import { Dispatch, SetStateAction, useEffect, useMemo, useState } from "react";
import { useForm, UseFormReturn } from "react-hook-form";

export interface IEditUserProps {
  // userData: IUserProps | undefined;
  isLoading: boolean;
  useFormEditUser: UseFormReturn<IUserFormProps>;
  allIdentificationTypes: ICatalogValueProps[] | undefined;
  uploadedProfilePhotoFile: File | null | undefined;
  userProfilePhotoUrl: string | null | undefined;
  setUserProfilePhotoUrl: Dispatch<SetStateAction<string | null | undefined>>;
  setUploadedProfilePhotoFile: Dispatch<
    SetStateAction<File | null | undefined>
  >;
  onSubmitEditUserProfile: (e?: React.BaseSyntheticEvent) => Promise<void>;
}

export const useEditUser = ({ userId }: { userId: string }): IEditUserProps => {
  const [loadingUpdateForm, setLoadingUpdateForm] = useState(true);
  const [uploadedProfilePhotoFile, setUploadedProfilePhotoFile] =
    useState<File | null>();
  const [userProfilePhotoUrl, setUserProfilePhotoUrl] = useState<
    string | null
  >();

  const { updateUserData } = useAppState();

  const useFormEditUser = useForm<IUserFormProps>();

  const { isPending: isPendingUserData, mutateAsync: findAsyncUserData } =
    useMutationFindUserById({});
  const {
    data: allIdentificationTypes,
    isPending: isPendingAllIdentificationTypes,
  } = useQueryGetCatalogueByCode({
    payload: { catalogTypeCode: CatalogTypeCodes.IDENTIFICATION_TYPE_CODE },
    serviceOptions: { showAlertMessage: false },
  });
  const { mutate: mutateUpdateUser, isPending: isPendingUpdateUser } =
    useMutationPatchUser({});

  const loadInitData = async () => {
    const findUserDataResponse = await findAsyncUserData({
      payload: {
        id: userId,
      },
      serviceOptions: {
        showAlertMessage: true,
        customMessage: {
          severity: "success",
          detail: "Perfil cargado exitosamente para su actualización",
          summary: "Éxito",
        },
      },
    });
    if (findUserDataResponse) {
      updateUserData(findUserDataResponse);
      resetFormData({
        username: findUserDataResponse.username,
        surname: findUserDataResponse.userDetail.surname,
        name: findUserDataResponse.userDetail.name,
        fullname: findUserDataResponse.userDetail.fullname,
        identityTypeId: findUserDataResponse.userDetail.identityTypeId,
        identityNumber: findUserDataResponse.userDetail.identityNumber,
      });
    }
  };

  const resetFormData = (_userData: IUserFormProps) => {
    setLoadingUpdateForm(true);

    useFormEditUser.reset({
      fullname: _userData.fullname,
      identityNumber: _userData.identityNumber,
      identityTypeId: _userData.identityTypeId,
      name: _userData.name,
      surname: _userData.surname,
      username: _userData.username,
    });
    setTimeout(() => {
      setLoadingUpdateForm(false);
    });
  };

  const handleSubmitUpdateUserData = async (formData: IUserFormProps) => {
    console.log({ formData });
    // const formData: IUserFormProps = useFormEditUser?.getValues();
    mutateUpdateUser({
      payload: {
        id: userId,
        fullname: formData.fullname,
        identityNumber: formData.identityNumber,
        identityTypeId: Number(formData.identityTypeId),
        name: formData.name,
        surname: formData.surname,
        username: formData.username,
      },
      serviceOptions: {
        showAlertMessage: true,
      },
    });
  };

  const onSubmitEditUserProfile = useFormEditUser.handleSubmit(
    handleSubmitUpdateUserData
  );

  const isLoading = useMemo(() => {
    return (
      isPendingUserData ||
      isPendingAllIdentificationTypes ||
      loadingUpdateForm ||
      isPendingUpdateUser
    );
  }, [
    isPendingUserData,
    isPendingAllIdentificationTypes,
    loadingUpdateForm,
    isPendingUpdateUser,
  ]);

  useEffect(() => {
    if (userId != null && userId != undefined && userId != "") {
      loadInitData();
    }
  }, [userId]);

  return {
    allIdentificationTypes,
    isLoading,
    useFormEditUser,
    uploadedProfilePhotoFile,
    userProfilePhotoUrl,
    setUserProfilePhotoUrl,
    setUploadedProfilePhotoFile,
    onSubmitEditUserProfile,
  };
};
