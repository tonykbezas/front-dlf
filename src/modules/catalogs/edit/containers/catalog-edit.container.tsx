import { useCatalogValue } from "../hooks/use-catalog-value.hook";
import { useForm } from "react-hook-form";
import ProgressSpinnerComponent from "@atoms/progress-spinner/progress-spinner.component";
import { Button } from "primereact/button";
import { useEffect } from "react";
import { useAppState } from "@contexts/app-state.context";
import { useParams } from "react-router";
import { CatalogSharedContainer } from "@modules/catalogs/shared/containers/catalog-shared.container";

export const CatalogEditContainer = () => {
  // const params = useParams();

  const params = useParams<{ id: string }>();
  const { catalogValue, isPendingCatalogValue, mutateUpdateCatalogsValue } =
    useCatalogValue(String(params?.id));
  const useFormCatalogValue = useForm();

  const { setStatusBarProps, currentPathname } = useAppState();
  const { platform } = useAppState();
  useEffect(() => {
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: "Información del catálogo",
      titlesPath: [
        { title: "Catálogos", path: "/catalogs/search/" },
        { title: "Editar catálogo", path: "/catalogs/edit/" },
      ],
      goBackRoute: "/catalogs/search",
      showGoBackButton: true,
      statusBarChildren: (
        <>
          <Button
            className={` ${platform === "web" ? "" : "min-w-full"}`}
            label="Editar"
            icon="pi-save"
            onClick={useFormCatalogValue.handleSubmit((data: any) => {
              mutateUpdateCatalogsValue(
                {
                  catalogueTypeCode: data?.catalogueTypeCode.code,
                  code: data?.code,
                  name: data?.name,
                  description: data?.description,
                },
                String(params.id)
              );
            })}
          />
        </>
      ),
    });
  }, []);

  return (
    <div className="gap-4">
      {!catalogValue ? (
        <ProgressSpinnerComponent />
      ) : (
        <CatalogSharedContainer
          useFormCatalog={useFormCatalogValue}
          defaultValues={{ catalogValue, isPendingCatalogValue }}
        />
      )}
    </div>
  );
};
