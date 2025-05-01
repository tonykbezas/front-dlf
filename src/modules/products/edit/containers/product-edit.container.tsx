import ProgressSpinnerComponent from "@atoms/progress-spinner/progress-spinner.component";
import { useEditProduct } from "../hooks/use-edit-product.hook";
import { Button } from "primereact/button";
import { useEffect } from "react";
import { useAppState } from "@contexts/app-state.context";
import { ProductFormComponent } from "@modules/products/shared/components/product-form.component";

export const ProductEditContainer = () => {
  const { platform, setStatusBarProps, currentPathname } = useAppState();
  const {
    isLoading,
    useFormEditProduct,
    allProductTypes,
    allTaxes,
    allTransmitterByUserId,
    allEstablishmentByTransmitterId,
    findEstablishmentByTransmitterSelected,
    onSubmitUpdateProduct,
  } = useEditProduct();

  const statusBar = {
    currentPath: currentPathname,
    pageTitle: "Información del producto",
    titlesPath: [
      {
        title: "Productos",
        path: "/products/search",
      },
      { title: "Editar producto" },
    ],
    goBackRoute: "/products/search",
    showGoBackButton: true,
    statusBarChildren: (
      <Button
        className={` ${platform === "web" ? "" : "min-w-full"}`}
        label="Actualizar"
        icon="pi-arrow-left"
        disabled={isLoading || !useFormEditProduct.formState.isDirty}
        onClick={onSubmitUpdateProduct}
      />
    ),
  };

  useEffect(() => {
    setStatusBarProps({ ...statusBar });
  }, [isLoading, useFormEditProduct?.formState?.isDirty]);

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
      useFormProduct={useFormEditProduct}
      allProductTypes={allProductTypes || []}
      allTaxes={allTaxes || []}
      allEstablishmentsByTransmitterId={allEstablishmentByTransmitterId || []}
      allTransmittersByUserId={allTransmitterByUserId || []}
      isUpdate={true}
      findEstablishmentByTransmitterSelected={
        findEstablishmentByTransmitterSelected
      }
    />
  );
};
