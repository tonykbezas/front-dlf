import { useForm } from "react-hook-form";
import { useCatalogType } from "../hooks/use-catalog-type.hook";
import { useEffect } from "react";
import ProgressSpinnerComponent from "@atoms/progress-spinner/progress-spinner.component";
import { Button } from "primereact/button";
import { useAppState } from "@contexts/app-state.context";
import { useParams } from "react-router";
import { CatalogTypeSharedContainer } from "@modules/catalogs-type/shared/containers/catalog-type-shared.container";

export const CatalogTypeEditContainer = () => {
  const params = useParams<{ id: string }>();
  const { catalogType, isPendingCatalogType, mutateUpdateCatalogType } =
    useCatalogType(String(params?.id));
  const useFormCatalogValue = useForm();
  const { setStatusBarProps, currentPathname } = useAppState();
  const { platform } = useAppState();
  useEffect(() => {
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: "Información del catálogo",
      titlesPath: [
        { title: "Catálogos", path: "/catalogs-type/search/" },
        { title: "Editar catálogo", path: "/catalogs-type/edit/" },
      ],
      goBackRoute: "/catalogs-type/search",
      showGoBackButton: true,
      statusBarChildren: (
        <>
          <Button
            className={` ${platform === "web" ? "" : "min-w-full"}`}
            label="Editar"
            icon="pi-save"
            onClick={useFormCatalogValue.handleSubmit((data: any) => {
              mutateUpdateCatalogType(
                {
                  catalogueTypeCode: data?.catalogueTypeCode.code,
                  code: data?.code,
                  name: data?.name,
                  description: data?.description,
                },
                String(params.id)
              );
              // router.push('/catalogs/search');
            })}
          />
        </>
      ),
    });
  }, []);
  return (
    <div className="gap-4">
      {isPendingCatalogType ? (
        <ProgressSpinnerComponent />
      ) : (
        <CatalogTypeSharedContainer
          useFormCatalog={useFormCatalogValue}
          defaultValues={{ catalogType, isPendingCatalogType }}
        />
      )}
    </div>
  );
};
