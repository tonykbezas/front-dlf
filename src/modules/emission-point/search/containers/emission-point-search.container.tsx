import CustomButtonComponent from "@atoms/buttons/custom-button.component";
import TitleActionComponent from "@molecules/textset/title-action.component";
import { useEffect, useState } from "react";
import { TableEmissionPointsComponent } from "../components/table-emission-point.component";
import { FilterEmissionPointsComponent } from "../components/filter-emission-point.component";
import { useEmissionPoints } from "../hooks/use-search-emission-point.hook";
import { useIonRouter } from "@ionic/react";
import { useAppState } from "@contexts/app-state.context";
import { Button } from "primereact/button";

export const EmissionPointSearchContainer = () => {
  const [visible, setVisible] = useState<boolean>(false);
  const router = useIonRouter();
  const { platform, setStatusBarProps, currentPathname } = useAppState();
  const {
    allEstablishments,
    useFormFilterEmissionPoints,
    emissionPointsPaginated,
    isPendingEmissionPointsPaginated,
    onSubmitFilterEmissionPoints,
    onCleanFilterEmissionPoints,
    mutateDeleteEmissionPoint,
    mutateActiveEmissionPoint,
  } = useEmissionPoints();

  useEffect(() => {
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: "Tabla de puntos de emisión",
      titlesPath: [{ title: "Puntos de emisión" }],
      showGoBackButton: false,
      statusBarChildren: (
        <>
          <Button
            className={` ${platform === "web" ? "" : "min-w-full"}`}
            label="Nuevo"
            icon="pi-plus"
            onClick={() => router.push("/emission-point/create")}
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
      <FilterEmissionPointsComponent
        onHide={() => setVisible(!visible)}
        visible={visible}
        onSubmitFilterEmissionPoints={onSubmitFilterEmissionPoints}
        onCleanFilterEmissionPoints={onCleanFilterEmissionPoints}
        allEstablishments={allEstablishments}
        useFormFilterEmissionPoints={useFormFilterEmissionPoints}
      />
      <TableEmissionPointsComponent
        onSubmitFilterEmissionPoints={onSubmitFilterEmissionPoints}
        mutateDeleteEmissionPoint={mutateDeleteEmissionPoint}
        mutateActiveEmissionPoint={mutateActiveEmissionPoint}
        emissionPointsPaginated={emissionPointsPaginated}
        isPendingEmissionPointsPaginated={isPendingEmissionPointsPaginated}
      />
    </div>
  );
};
