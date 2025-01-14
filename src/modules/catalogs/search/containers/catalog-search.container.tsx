import { useEffect, useState } from "react";
import { useCatalogValue } from "../hooks/use-catalogs-value.hook";
import { TableCatalogsComponent } from "../components/table-catalogs.component";
import { FilterCatalogsComponent } from "../components/filter-catalogs.component";
import { useAppState } from "@contexts/app-state.context";
import { Button } from "primereact/button";
import { useIonRouter } from "@ionic/react";

export const CatalogSearchContainer = () => {
  const router = useIonRouter();
  const [visible, setVisible] = useState<boolean>(false);
  const sidebarProps = {
    visible: visible,
    onHide: () => setVisible(!visible),
  };
  const {
    catalogsValuePaginated,
    isPendingCatalogsValuePaginated,
    onSubmitFilterCatalogsValue,
    useFormFilterCatalogsValue,
    allCatalogsType,
    mutateDeleteCatalogueValue,
    onCleanFilterCatalogsValue,
    mutateActiveCatalogValue,
  } = useCatalogValue();
  const { setStatusBarProps, currentPathname } = useAppState();
  const { platform } = useAppState();
  useEffect(() => {
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: "Tabla de catálogos",
      titlesPath: [{ title: "Catálogos", path: "/catalogs/search/" }],
      goBackRoute: "/catalogs/search",
      showGoBackButton: false,
      statusBarChildren: (
        <>
          <Button
            className={` ${platform === "web" ? "" : "min-w-full"}`}
            label="Nuevo"
            icon="pi-plus"
            onClick={() => router.push("/catalogs/create")}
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
    <main className="">
      <div className="flex flex-col justify-between gap-4">
        <FilterCatalogsComponent
          onHide={() => setVisible(!visible)}
          visible={visible}
          onSubmitFilterCatalogsValue={onSubmitFilterCatalogsValue}
          onCleanFilterCatalogsValue={onCleanFilterCatalogsValue}
          // allCatalogsType={allCatalogsType}
          useFormFilterCatalogsValue={useFormFilterCatalogsValue}
        />

        <TableCatalogsComponent
          catalogsValuePaginated={catalogsValuePaginated}
          onSubmitFilterCatalogsValue={onSubmitFilterCatalogsValue}
          mutateDeleteCatalogueValue={mutateDeleteCatalogueValue}
          mutateActiveCatalogValue={mutateActiveCatalogValue}
          isPendingCatalogsValuePaginated={isPendingCatalogsValuePaginated}
        />
      </div>
    </main>
  );
};
