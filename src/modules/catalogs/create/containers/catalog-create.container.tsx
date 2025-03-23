import { CatalogSharedContainer } from "../../shared/containers/catalog-shared.container";
import { useCatalog } from "../hooks/use-catalog.hook";
import { useEffect } from "react";
import { useAppState } from "@contexts/app-state.context";
import { Button } from "primereact/button";
import { useIonRouter } from "@ionic/react";

export const CatalogCreateContainer = () => {
  const { mutate: mutateSaveCatalogValue, useFormCatalog } = useCatalog();
  const { setStatusBarProps, currentPathname } = useAppState();
  const { platform } = useAppState();
  useEffect(() => {
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: "Información del nuevo catálogo",
      titlesPath: [
        { title: "Catálogos", path: "/catalogs/search/" },
        { title: "Nuevo catálogo", path: "/catalogs/create/" },
      ],
      goBackRoute: "/catalogs/search",
      showGoBackButton: true,
      statusBarChildren: (
        <>
          <Button
            className={` ${platform === "web" ? "" : "min-w-full"}`}
            label="Guardar"
            icon="pi-save"
            onClick={useFormCatalog.handleSubmit((data: any) => {
              mutateSaveCatalogValue({
                catalogueTypeCode: data?.catalogueTypeCode.code,
                code: data?.code,
                name: data?.name,
                description: data?.description,
              });
            })}
          />
        </>
      ),
    });
  }, []);
  return (
    <div className="gap-4">
      <CatalogSharedContainer useFormCatalog={useFormCatalog} />
    </div>
  );
};
