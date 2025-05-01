import { useProduct } from "../hooks/use-product.hook";
import { Button } from "primereact/button";
import { useEffect } from "react";
import { useAppState } from "@contexts/app-state.context";
import { ProductFormComponent } from "@modules/products/shared/components/product-form.component";
import ProgressSpinnerComponent from "@atoms/progress-spinner/progress-spinner.component";

export const ProductCreateContainer = () => {
  const {
    useFormProduct,
    allEstablishmentByTransmitterId,
    allProductTypes,
    allTaxes,
    allTransmitterByUserId,
    isLoading,
    onSubmitCreateProduct,
    findEstablishmentByTransmitterSelected,
  } = useProduct();
  const { setStatusBarProps, currentPathname, platform } = useAppState();

  useEffect(() => {
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: "Información del nuevo producto",
      titlesPath: [
        { title: "Productos", path: "/products/search/" },
        { title: "Nuevo Producto" },
      ],
      goBackRoute: "/products/search/",
      showGoBackButton: true,
      statusBarChildren: (
        <>
          <Button
            className={` ${platform === "web" ? "" : "min-w-full"}`}
            label="Guardar"
            icon="pi-save"
            onClick={onSubmitCreateProduct}
          />
        </>
      ),
    });
  }, []);

  return isLoading ? (
    <ProgressSpinnerComponent
      progressSpinnerContainerProps={{
        className:
          "w-full h-full flex justify-center items-center flex-col gap-2",
      }}
      showMessage={true}
    />
  ) : (
    <ProductFormComponent
      useFormProduct={useFormProduct}
      allProductTypes={allProductTypes || []}
      allTaxes={allTaxes || []}
      allEstablishmentsByTransmitterId={allEstablishmentByTransmitterId || []}
      allTransmittersByUserId={allTransmitterByUserId || []}
      isUpdate={false}
      findEstablishmentByTransmitterSelected={findEstablishmentByTransmitterSelected}
    />
  );
};
