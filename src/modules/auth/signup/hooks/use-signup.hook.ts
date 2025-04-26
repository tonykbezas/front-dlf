import { useSession } from "@contexts/session.context";
import {
  ILoginPayloadProps,
  ISignupPayloadProps,
} from "@core/auth/auth.interface.domain";
import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, UseFormReturn } from "react-hook-form";
import { useHistory } from "react-router-dom";
import { SignupUserFormSchema } from "../schemas/client-tax-document-form.schema";

export interface ISignupFormProps {
  name?: string;
  surname?: string;
  email?: string;
  identificationType?: ICatalogValueProps;
  identificationNumber?: string;
  password?: string;
}

export const defaultSignupFormValues: ISignupFormProps = {
  email: undefined,
  name: undefined,
  surname: undefined,
  identificationType: undefined,
  identificationNumber: undefined,
  password: undefined,
};

export interface ISignupSaveProps {
  useFormSignup: UseFormReturn<ISignupFormProps>;
  // isPendingSignup: boolean;
  onSubmitSignup: () => void;
}

export const useSignup = (): ISignupSaveProps => {
  const { session, isAuthenticated, signup, setLoadingSession } = useSession();
  // const router = useIonRouter();
  const history = useHistory();

  const useFormSignup = useForm<ISignupFormProps>({
    defaultValues: defaultSignupFormValues,
    resolver: zodResolver(SignupUserFormSchema),
  });

  const handleSubmitSignup = async () => {
    const formData: ISignupFormProps = useFormSignup?.getValues();
    if (
      !formData?.identificationType ||
      !formData.identificationNumber ||
      !formData.password ||
      !formData.name ||
      !formData.email ||
      !formData.password
    ) {
      console.log("Complete los campos");
      return;
    }

    const signupPayload: ISignupPayloadProps = {
      fullname:
        formData.name + (formData.surname ? " " + formData.surname : ""),
      identityNumber: formData.identificationNumber,
      identityTypeId: Number(formData.identificationType.catalogueValueId),
      name: formData.name,
      surname: formData.surname,
      username: formData.email.toLowerCase(),
      password: formData.password,
    };

    signup(signupPayload).then((isSignup) => {
      if (isSignup) {
        setLoadingSession(true);
        history.push("/");
      }
    });
  };

  const onSubmitSignup = useFormSignup.handleSubmit(handleSubmitSignup);

  return {
    useFormSignup,
    onSubmitSignup,
  };
};
