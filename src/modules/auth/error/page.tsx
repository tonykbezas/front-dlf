import TitleDescriptionComponent from "@molecules/textset/title-description.component";
import CustomButtonComponent from "@atoms/buttons/custom-button.component";
import ProgressSpinnerComponent from "@atoms/progress-spinner/progress-spinner.component";
import { useState } from "react";
import { useIonRouter } from "@ionic/react";
import { useParams } from "react-router";

export default function AuthError() {
  // const { data: session, status } = useSession();
  const [loading, setLoading] = useState(false);
  // const searchParams = useSearchParams();

  const { error } = useParams<{ error: string }>();
  const router = useIonRouter();
  // const error = searchParams.get('error');

  let errorMessage = "Hubo un problema con la autenticación.";

  switch (error) {
    case "OAuthSignin":
      errorMessage = "Error en el proceso de autenticación.";
      break;
    case "OAuthCallback":
      errorMessage = "Error en la respuesta.";
      break;
    case "OAuthCreateAccount":
      errorMessage = "Error al crear la cuenta.";
      break;
    case "EmailCreateAccount":
      errorMessage = "Error al crear la cuenta con el correo electrónico.";
      break;
    case "Callback":
      errorMessage = "Error en la respuesta de autenticación.";
      break;
    case "OAuthAccountNotLinked":
      errorMessage = "La cuenta no está vinculada al proveedor.";
      break;
    case "OAuthSessionRequired":
      errorMessage = "Se requiere iniciar sesión para acceder a este recurso.";
      break;
    default:
      errorMessage = "Hubo un error desconocido.";
  }

  // useEffect(() => {
  //   if (status !== "loading" && session && !session?.error) {
  //     router.push("/dashboard", { scroll: false });
  //   }
  // }, [session, status]);

  return (
    <div className="flex flex-col gap-5 w-screen h-screen justify-center items-center">
      <TitleDescriptionComponent
        titleDescriptionContainerProps={{
          className: "w-full flex flex-col justify-center items-center",
        }}
        titleTextComponentProps={{
          text: "Error de acceso",
          textProps: {
            className: "font-bold text-center",
            style: {
              fontSize: "48px",
              fontWeight: "700",
            },
          },
        }}
        descriptionTextComponentProps={{
          text: errorMessage,
          textProps: {
            className: "w-auto text-center",
          },
        }}
      />
      {loading && (
        <ProgressSpinnerComponent
          progressSpinnerContainerProps={{
            className: "w-auto h-auto flex justify-center aling-items-center",
          }}
        />
      )}
      <CustomButtonComponent
        buttonProps={{
          disabled: loading,
          onClick: () => {
            setLoading(true);
            router.push("/dashboard");
          },
          label: "Volver a intentar",
        }}
        customButtonContainerProps={{
          className: "flex justify-center",
        }}
      />
    </div>
  );
}
