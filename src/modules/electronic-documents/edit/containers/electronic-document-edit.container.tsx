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