import ImageComponent from "@atoms/multimedia/image.component";
import LoginInvoiceIcon from "@assets/images/invoice.webp";
import { useState } from "react";
import TextComponent from "@atoms/texts/text.component";
import TextInputComponent from "@molecules/data-inputs/text-input.component";
import CustomButtonComponent from "@atoms/buttons/custom-button.component";
import PasswordInputComponent from "@molecules/data-inputs/password-input.component";
import ProgressSpinnerComponent from "@atoms/progress-spinner/progress-spinner.component";
import { useIonRouter } from "@ionic/react";
import SelectOptionInputComponent from "@molecules/data-inputs/select-option-input.component";
import { useSignup } from "../hooks/use-signup.hook";

const SignupContainer = ({ isWebPlatform }: { isWebPlatform: boolean }) => {
  const router = useIonRouter();
  const { useFormSignup, onSubmitSignup } = useSignup();
  const [isPendingSignup, setIsLoadSignup] = useState(false);
  const [error, setError] = useState("");
  const {
    setValue,
    watch,
    formState: { errors },
  } = useFormSignup;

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
            <div className="min-w-max h-auto flex z-10 pr-4">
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
                <div className="space-y-6 pl-4 ">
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
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between aling-center w-full absolute inset-0 bottom-0 py-8">
              <div className="hidden md:flex h-full m-auto pt-16">
                <div className="hidden md:flex w-px bg-gray-500 h-5/6"></div>
              </div>
              <ImageComponent
                imageContainerProps={{
                  className: "flex justify-center m-auto",
                  style: {
                    // maxWidth: "auto",
                    // height: "200px",
                    // maxHeight: "200px",
                  },
                }}
                imageProps={{
                  src: LoginInvoiceIcon,
                  alt: "Ícono de factura del login de Deleyf",
                  // className: "translate-x-0",
                  style: {
                    // maxWidth: "auto",
                    display: "flex",
                    height: "240px",
                    maxHeight: "200px",
                  },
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
          <div className="pl-0 lg:pl-6 flex flex-col justify-center w-full items-center gap-2">
            <TextComponent
              textType="h3"
              text="Registrar nuevo usuario"
              textProps={{
                className: "w-full font-bold text-xl text-center pb-4",
              }}
            />
            <div
              className={`max-h-[55vh] overflow-auto scroll-access px-10 py-6 flex flex-col gap-5 w-auto lg:w-full lg:max-w-md rounded-lg ${
                errors && Object.keys(errors).length === 0
                  ? ""
                  : "bg-[var(--primary-color)]"
              }`}
            >
              <TextInputComponent
                errorComponentProps={{
                  text: errors?.name?.message,
                }}
                onlyInput={true}
                titleTextComponentProps={{
                  text: "Nombre (Empresa o Personal): *",
                }}
                inputDataComponentProps={{
                  id: "name",
                  name: "name",
                  placeholder: "Ej.: Deleyf S.A.S",
                  required: true,
                  onChange: (event) => {
                    setValue("name", event?.target?.value, {
                      shouldDirty: true,
                    });
                  },
                  value: watch("name") || "",
                }}
              />
              <TextInputComponent
                errorComponentProps={{
                  text: errors?.surname?.message,
                }}
                onlyInput={true}
                titleTextComponentProps={{
                  text: "Apellido (Opcional):",
                }}
                inputDataComponentProps={{
                  id: "surname",
                  name: "surname",
                  placeholder: "Ej.: Deleyf S.A.S",
                  required: true,
                  onChange: (event) => {
                    setValue("surname", event?.target?.value, {
                      shouldDirty: true,
                    });
                  },
                  value: watch("surname") || "",
                }}
              />
              <TextInputComponent
                errorComponentProps={{
                  text: errors?.email?.message,
                }}
                onlyInput={true}
                titleTextComponentProps={{
                  text: "Correo (Corporativo o personal): *",
                }}
                inputDataComponentProps={{
                  id: "email",
                  name: "email",
                  placeholder: "Ej.: deleyf@deleyf.com",
                  required: true,
                  onChange: (event) => {
                    setValue("email", event?.target?.value, {
                      shouldDirty: true,
                    });
                  },
                  value: watch("email") || "",
                }}
              />
              <SelectOptionInputComponent
                errorComponentProps={{
                  text: errors?.identificationType?.message,
                }}
                onlyInput={true}
                componentContainerProps={{
                  className: `${isWebPlatform ? "" : "min-w-full"}`,
                }}
                titleTextComponentProps={{ text: "Tipo de identificación: *" }}
                inputDataComponentProps={{
                  options: [
                    {
                      label: "Cédula",
                      value: 1,
                      name: "Cédula",
                      id: 1,
                    },
                  ],
                  optionLabel: "name",
                  optionValue: "id",
                  placeholder: "Seleccionar",
                  useOptionAsValue: true,
                  onChange: (data) => {
                    console.log({ data });
                    setValue("identificationType", data?.value);
                  },
                  value: watch("identificationType") || null,
                }}
              />
              <TextInputComponent
                errorComponentProps={{
                  text: errors?.identificationNumber?.message,
                }}
                onlyInput={true}
                titleTextComponentProps={{
                  text: "Identificación: *",
                }}
                inputDataComponentProps={{
                  id: "identificationNumber",
                  name: "identificationNumber",
                  placeholder: "Ej.: 1700012451001",
                  required: true,
                  onChange: (event) => {
                    setValue("identificationNumber", event?.target?.value, {
                      shouldDirty: true,
                    });
                  },
                  value: watch("identificationNumber") || "",
                }}
              />
              <PasswordInputComponent
                errorComponentProps={{
                  text: errors?.password?.message,
                }}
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
                  autoComplete: "new-password",
                  onChange: (event) => {
                    setValue("password", event?.target?.value, {
                      shouldDirty: true,
                    });
                  },
                  value: watch("password") || "",
                }}
              />
            </div>

            {error && (
              <TextComponent
                textType="h2"
                text={error}
                textProps={{ className: "w-full text-base text-center" }}
              />
            )}

            {!isPendingSignup && (
              <CustomButtonComponent
                customButtonContainerProps={{
                  className: "w-full flex justify-center py-4",
                }}
                buttonProps={{
                  className: "bg-white border-white text-black",
                  onClick: () => {
                    onSubmitSignup();
                  },
                }}
                iconTextComponentProps={{
                  iconTextContainerProps: {
                    className: "w-full flex justify-center",
                  },
                  textComponentProps: {
                    text: "Registrarse",
                    textProps: {
                      className: "text-sm font-bold px-4",
                    },
                  },
                }}
              />
            )}
            {isPendingSignup && (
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
            {!isPendingSignup && (
              <CustomButtonComponent
                customButtonContainerProps={{
                  className: "w-full flex justify-center",
                }}
                buttonProps={{
                  className: "bg-transparent border-white",
                  onClick: () => {
                    router.push("/auth/signin");
                  },
                }}
                iconTextComponentProps={{
                  iconTextContainerProps: {
                    className: "w-full flex justify-center",
                  },
                  textComponentProps: {
                    text: "Iniciar sesión",
                    textProps: {
                      className: "text-sm font-bold px-4",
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

export default SignupContainer;
