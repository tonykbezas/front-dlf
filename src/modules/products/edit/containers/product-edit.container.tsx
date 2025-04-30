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
    onSubmitUpdateProduct,
  } = useEditProduct();

  // useEffect(() => {
  //   setStatusBarProps({
  //     currentPath: currentPathname,
  //     pageTitle: 'Información del producto',
  //     titlesPath: [
  //       { title: 'Productos', path: '/products/search/' },
  //       { title: 'Editar Producto' },
  //     ],
  //     goBackRoute: '/products/search/',
  //     showGoBackButton: true,
  //     statusBarChildren: (
  //       <>
  //         <Button
  //           className={` ${platform === 'web' ? '' : 'min-w-full'}`}
  //           label="Editar"
  //           icon="pi-save"
  //           onClick={useFormEditProduct.handleSubmit((data: any) => {
  //             mutateUpdateProduct({
  //               payload: {
  //                 establishmentId: data?.establishmentId,
  //                 transmitterId: Number(data?.transmitterId),
  //                 productTypeCode: data?.productTypeCode,
  //                 name: data?.name,
  //                 code: data?.code,
  //                 auxiliaryCode: data?.auxiliaryCode,
  //                 value: data?.value,
  //                 description: data?.description,
  //                 primaryTax: data?.primaryTax,
  //               },
  //               serviceOptions: { showAlertMessage: true },
  //             })})}
  //         />
  //       </>
  //     ),
  //   });
  // }, []);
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
    />
  );
};
