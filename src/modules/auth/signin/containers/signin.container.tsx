import ImageComponent from "@atoms/multimedia/image.component";
import LoginInvoiceIcon from "@assets/images/invoice.webp";
import { useState } from "react";
import TextComponent from "@atoms/texts/text.component";
import TextInputComponent from "@molecules/data-inputs/text-input.component";
import CustomButtonComponent from "@atoms/buttons/custom-button.component";
import PasswordInputComponent from "@molecules/data-inputs/password-input.component";
import ProgressSpinnerComponent from "@atoms/progress-spinner/progress-spinner.component";
import { useIonRouter } from "@ionic/react";
import { useSignin } from "../hooks/use-signin.hook";

const SigninContainer = ({ isWebPlatform }: { isWebPlatform: boolean }) => {
  //   const [showPassword, setShowPassword] = useState(false);

  // const { setIsAuthenticated } = useAppState();

  const { useFormSignin, onSubmitSignin } = useSignin();

  const [isPendingSignin, setIsLoadSignin] = useState(false);
  const [error, setError] = useState("");

  const { setValue, watch, register } = useFormSignin;
  // const [formData, setFormData] = useState({
  //   username: "",
  //   password: "",
  // });

  // const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   const { name, value } = e.target;
  //   setFormData((prevData) => ({
  //     ...prevData,
  //     [name]: value,
  //   }));
  // };

  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   setIsLoadSignin(true);
  //   setError("");

  //   // const result = await signIn('keycloak', {
  //   //   redirect: false,
  //   //   username: formData.username,
  //   //   password: formData.password,
  //   // });

  //   // if (result?.error) {
  //   //   setError('Error de autenticación');
  //   //   setIsLoadSignin(false);
  //   // } else {
  //   // Redirigir a la página principal o la página a la que quieres que accedan
  //   // window.location.href = '/';
  //   router.goBack();
  //   // }
  // };

  return (
    <div className="min-h-screen w-full flex items-center justify-center login-background text-white">
      <div
        className={
          isWebPlatform
            ? "w-full h-full grid grid-cols-1 md:grid-cols-2 items-center p-6"
            : "w-full flex"
        }
      >
        {isWebPlatform && (
          <>
            <div className="min-w-max h-auto flex z-10  pr-6">
              <div
                className="flex flex-col max-w-md gap-8 p-6 mx-auto pl-2 pr-8 lg:px-6"
                style={{ transform: "translateY(-64px)" }}
              >
                <TextComponent
                  textType="h1"
                  text="Deleyf"
                  textProps={{ className: "max-w-min font-bold text-6xl" }}
                />
                <TextComponent
                  textType="p"
                  text="Sistema de gestión de comprobantes electrónicos"
                  textProps={{ className: "text-lg" }}
                />
                <div className="space-y-6 pl-4">
                  <TextComponent
                    textType="p"
                    text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
                    textProps={{
                      className:
                        "text-md text-gray-300 leading-relaxed text-justify",
                    }}
                  />

                  <TextComponent
                    textType="p"
                    text="Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt
                mollit anim id est laborum."
                    textProps={{
                      className:
                        "text-sm text-gray-300 leading-relaxed text-justify",
                    }}
                  />
                  {/* <p className="text-md text-gray-300 leading-relaxed text-justify">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
              <p className="text-sm text-gray-300 leading-relaxed text-justify">
                Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt
                mollit anim id est laborum.
              </p> */}
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-between aling-center w-full absolute inset-0 bottom-0 py-8">
              <div className="hidden md:flex h-full m-auto pt-16">
                <div className="translate-x-14 lg:translate-x-0 hidden md:flex w-px bg-gray-500 h-5/6"></div>
              </div>
              <ImageComponent
                imageContainerProps={{
                  className: "flex justify-center m-aut",
                }}
                imageProps={{
                  src: LoginInvoiceIcon,
                  alt: "Ícono de factura del login de Deleyf",
                  // width: 200,
                  // height: 200,
                  style: {
                    width: "200px",
                    height: "200px",
                  },
                  className: "translate-x-12 lg:translate-x-0",
                }}
              />
            </div>
          </>
        )}

        <div
          className={
            isWebPlatform
              ? "translate-x-12 lg:translate-x-0 p-4 lg:p-8 w-auto lg:w-full mx-auto z-10 gap-6 flex flex-col justify-center items-center"
              : "p-4 w-full mx-auto z-10 gap-6 flex flex-col justify-center items-center"
          }
        >
          <div className="w-full flex justify-center pb-6 pl-0 lg:pl-6">
            <TextComponent
              textType="h2"
              text="ACCESO"
              textProps={{
                className: "border-b-2 max-w-min font-bold text-xl",
              }}
            />
          </div>
          <div className="pl-0 lg:pl-6 flex flex-col justify-center w-full gap-6 items-center">
            <div className="flex flex-col gap-6 w-auto lg:w-full lg:max-w-md">
              <TextInputComponent
                onlyInput={true}
                titleTextComponentProps={{
                  text: "Identificación (RUC, Pasaporte, CI): *",
                }}
                inputDataComponentProps={{
                  id: "username",
                  name: "username",
                  placeholder: "Ej.: 1700012451001",
                  required: true,
                  // value: formData.username,
                  // onChange: () => setValue,
                  onChange: (event) => {
                    setValue("identificationNumber", event?.target?.value, {
                      shouldDirty: true,
                    });
                  },
                  value: watch("identificationNumber") || "",
                }}
              />
              <PasswordInputComponent
                onlyInput={true}
                titleTextComponentProps={{
                  text: "Contraseña: *",
                }}
                inputDataComponentProps={{
                  id: "password",
                  name: "password",
                  toggleMask: true,
                  feedback: false,
                  inputClassName: "w-full",
                  panelClassName: "panelClassName",
                  placeholder: "Ingrese una clave segura",
                  // value: formData.password,
                  // onChange: handleChange,

                  onChange: (event) => {
                    setValue("password", event?.target?.value, {
                      shouldDirty: true,
                    });
                  },
                  value: watch("password") || "",
                }}
              />

              {error && (
                <TextComponent
                  textType="h2"
                  text={error}
                  textProps={{ className: "w-full text-base text-center" }}
                />
              )}
              {!isPendingSignin && (
                <CustomButtonComponent
                  customButtonContainerProps={{
                    className: "w-full flex justify-center pt-4",
                  }}
                  buttonProps={{
                    className: "bg-white border-white text-black",
                    onClick: () => {
                      console.log("clicc");
                      onSubmitSignin();
                    },
                    // onClick: () => {
                    //   setIsAuthenticated(true);
                    //   // const { isAuthenticated } = useAppState();
                    // },
                  }}
                  iconTextComponentProps={{
                    iconTextContainerProps: {
                      className: "w-full flex justify-center",
                    },
                    textComponentProps: {
                      text: "Ingresar",
                      textProps: {
                        className: "text-sm font-bold pt-1 px-4",
                      },
                    },
                  }}
                />
              )}
            </div>
            {isPendingSignin && (
              <div className="flex flex-col">
                <ProgressSpinnerComponent
                  progressSpinnerContainerProps={{
                    className:
                      "w-full h-full flex justify-center items-center flex-col gap-2",
                  }}
                  showMessage={true}
                />
              </div>
            )}
            {!isPendingSignin && (
              <CustomButtonComponent
                customButtonContainerProps={{
                  className: "w-full flex justify-center",
                }}
                buttonProps={{
                  className: "bg-transparent border-white",
                }}
                iconTextComponentProps={{
                  iconTextContainerProps: {
                    className: "w-full flex justify-center",
                  },
                  textComponentProps: {
                    text: "Registrarse",
                    textProps: {
                      className: "text-sm font-bold pt-1 px-4",
                    },
                  },
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SigninContainer;
