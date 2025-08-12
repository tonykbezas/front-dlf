import { useAppState } from "@contexts/app-state.context";
import { useEffect, useMemo } from "react";
import ElectronicDocumentEditFormComponent from "../component/electronicdocument-edit-form.component";
import { useSession } from "@contexts/session.context";

const ElectronicDocumentEditContainer = () => {
  const { setStatusBarProps, currentPathname, platform, userData } = useAppState();
  const { session } = useSession();
  const isWebPlatform = useMemo(() => platform === "web", [platform]);

  useEffect(() => {
    console.log({userData, session});
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: "Información del comprobante",
      titlesPath: [
        { title: "Comprobantes", path: "/electronic-documents/search/" },
        { title: "Nueva factura" },
      ],
      goBackRoute: "/electronic-documents/search",
      showGoBackButton: true,
    });
  }, []);

  return <ElectronicDocumentEditFormComponent isWebPlatform={isWebPlatform} />;
};

export default ElectronicDocumentEditContainer;

// // import ElectronicDocumentFormComponent from "@modules/electronic-documents/shared/containers/electronic-document-form.component";
// import { useEditElectronicDocument } from "../hooks/use-edit-electronic-document.hook";
// import ProgressSpinnerComponent from "@atoms/progress-spinner/progress-spinner.component";
// import { useEffect, useMemo } from "react";
// import { useAppState } from "@contexts/app-state.context";
// import ElectronicDocumentEditFormComponent from "../component/electronicdocument-edit-form.component";

// const ElectronicDocumentEditContainer = () => {
//   const { setStatusBarProps, currentPathname, platform } = useAppState();
//   const { electronicDocumentData, isLoading } = useEditElectronicDocument();
//   const isWebPlatform = useMemo(() => platform === "web", [platform]);

//   useEffect(() => {
//     setStatusBarProps({
//       currentPath: currentPathname,
//       pageTitle: "Información del comprobante",
//       titlesPath: [
//         { title: "Comprobantes", path: "/electronic-documents/search/" },
//         { title: "Editar factura" },
//       ],
//       goBackRoute: "/electronic-documents/search",
//       showGoBackButton: true,
//     });
//   }, []);

//   return isLoading ? (
//     <ProgressSpinnerComponent
//       progressSpinnerContainerProps={{
//         className:
//           "w-full h-full flex justify-center items-center flex-col gap-2",
//       }}
//       showMessage={true}
//     />
//   ) : (
//     <ElectronicDocumentEditFormComponent />
//   );
// };

// export default ElectronicDocumentEditContainer;
