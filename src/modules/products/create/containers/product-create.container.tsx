import { useProduct } from "../hooks/use-product.hook";
import { IProductPayload } from "@core/product/product.interface.domain";
import { Button } from "primereact/button";
import { useEffect } from "react";
import { useAppState } from "@contexts/app-state.context";
import { ProductFormComponent } from "@modules/products/shared/components/product-form.component";
import { IProductFormProps } from "@modules/products/shared/interfaces/product-form.interface";

export const ProductCreateContainer = () => {
  const { useFormProduct, mutateSaveProduct } = useProduct();
  const { setStatusBarProps, currentPathname } = useAppState();
  const { platform } = useAppState();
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
            onClick={useFormProduct.handleSubmit((data: IProductFormProps) => {
              mutateSaveProduct({
                payload: {
                  ...data,
                  establishmentId: 12,
                  transmitterId: 6,
                },
                serviceOptions: { showAlertMessage: true },
              });
            })}
          />
        </>
      ),
    });
  }, []);
  
  return (
    <div>
      <ProductFormComponent
        useFormProduct={useFormProduct}
        allProductTypes={[]}
        allTaxes={[]}
      />
    </div>
  );
};
