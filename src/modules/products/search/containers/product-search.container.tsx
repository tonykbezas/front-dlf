import { useEffect, useState } from "react";
import { useSearchProduct } from "../hooks/use-search-product.hook";
import { ProductTableComponent } from "../components/product-table.component";
import { ProductFilterComponent } from "../components/product-filter.component";
import { Button } from "primereact/button";
import { useAppState } from "@contexts/app-state.context";
import { useIonRouter } from "@ionic/react";

export const ProductSearchContainer = () => {
  const router = useIonRouter();
  const { currentPathname, platform, setStatusBarProps } = useAppState();
  const [visible, setVisible] = useState<boolean>(false);
  const {
    productPaginated,
    isPendingProductPaginated,
    useFormFilterProduct,
    mutateActiveProduct,
    mutateDeleteProduct,
    onCleanFilterProduct,
    onSubmitFilterProduct,
  } = useSearchProduct();

  useEffect(() => {
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: "Tabla de productos",
      titlesPath: [{ title: "Productos", path: "/products/search/" }],
      showGoBackButton: false,
      statusBarChildren: (
        <>
          <Button
            className={` ${platform === "web" ? "" : "min-w-full"}`}
            label="Nuevo"
            icon="pi-plus"
            onClick={() => router.push("/products/create")}
          />
          <Button
            className={` ${platform === "web" ? "" : "min-w-full"}`}
            label="Filtrar"
            icon="pi-filter"
            onClick={() => setVisible(!visible)}
          />
        </>
      ),
    });
  }, []);

  return (
    <div className="flex flex-col justify-between gap-4">
      <ProductFilterComponent
        onHide={() => setVisible(!visible)}
        visible={visible}
        onSubmitFilterProduct={onSubmitFilterProduct}
        onCleanFilterProduct={onCleanFilterProduct}
        useFormFilterProduct={useFormFilterProduct}
      />
      <ProductTableComponent
        onSubmitFilterProduct={onSubmitFilterProduct}
        productPaginated={productPaginated}
        isPendingProductPaginated={isPendingProductPaginated}
        mutateDeleteProduct={mutateDeleteProduct}
        mutateActiveProduct={mutateActiveProduct}
      />
    </div>
  );
};
