import { useAppState } from "@contexts/app-state.context";
import { useMutationFindUserById } from "@core/user/use-queries.hook.application";
import { IUserProps } from "@core/user/user.interface.domain";
import { useEffect, useMemo, useState } from "react";

export interface IUserProfileProps {
  userDataFound: IUserProps | undefined;
  isLoading: boolean;
}

export const useUserProfile = ({
  userId,
}: {
  userId: string;
}): IUserProfileProps => {
  const [isLoadInitData, setIsLoadInitData] = useState(true);
  const { updateUserData } = useAppState();
  const {
    data: userDataFound,
    isPending: isPendingUserData,
    mutateAsync: findAsyncUserData,
  } = useMutationFindUserById({});

  const loadInitData = async () => {
    setIsLoadInitData(true);
    const findUserDataResponse = await findAsyncUserData({
      payload: {
        id: userId,
      },
      serviceOptions: {
        showAlertMessage: true,
        customMessage: {
            severity: 'success',
            detail: 'Perfil de usuario cargado exitosamente',
            summary: 'Éxito'
        }
      },
    });
    updateUserData(findUserDataResponse);
    setIsLoadInitData(false);
  };

  const isLoading = useMemo(() => {
    return isPendingUserData || isLoadInitData;
  }, [isPendingUserData, isLoadInitData]);

  useEffect(() => {
    if (userId != null && userId != undefined && userId != "") {
      loadInitData();
    }
  }, [userId]);

  return {
    isLoading,
    userDataFound,
  };
};
