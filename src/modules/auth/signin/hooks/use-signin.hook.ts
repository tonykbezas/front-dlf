// import { useAppState } from "@contexts/app-state.context";
import { useSession } from "@contexts/session.context";
import { ILoginPayloadProps } from "@core/auth/auth.interface.domain";
import { useIonRouter } from "@ionic/react";
import { useEffect } from "react";
import { useForm, UseFormReturn } from "react-hook-form";
import { useHistory } from "react-router-dom";

export interface ISigninFormProps {
  identificationNumber: string;
  password: string;
}

export const defaultSigninFormValues: ISigninFormProps = {
  identificationNumber: "",
  password: "",
};

export interface ISigninSaveProps {
  useFormSignin: UseFormReturn<ISigninFormProps>;
  // isPendingSignin: boolean;
  onSubmitSignin: () => void;
}

export const useSignin = (): ISigninSaveProps => {
  const { session, isAuthenticated, login, setLoadingSession } = useSession();
  // const router = useIonRouter();
  const history = useHistory();

  const useFormSignin = useForm<ISigninFormProps>({
    defaultValues: defaultSigninFormValues,
  });

  const handleSubmitSignin = async () => {
    const formData: ISigninFormProps = useFormSignin?.getValues();
    if (!formData.identificationNumber || !formData.password) {
      console.log("Complete los campos");
      return;
    }

    const loginPayload: ILoginPayloadProps = {
      username: formData.identificationNumber,
      password: formData.password,
    };

    login(loginPayload).then(() => {
      setLoadingSession(true);
      history.push("/");
    });
  };

  const onSubmitSignin = useFormSignin.handleSubmit(handleSubmitSignin);

  return {
    useFormSignin,
    onSubmitSignin,
  };
};
