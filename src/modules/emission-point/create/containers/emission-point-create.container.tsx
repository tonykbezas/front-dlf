import { EmissionPointFormComponent } from "../../shared/components/emission-point-form.component";
import { useCreateEmissionPoint } from "../hooks/use-create emission-point.hook";
import { useAppState } from "@contexts/app-state.context";
import { useEffect } from "react";
import { Button } from "primereact/button";

export const EmissionPointsCreateContainer = () => {
  const { setStatusBarProps, currentPathname, platform } = useAppState();
  const {
    allEstablishmentByTransmitterId,
    useFormEmissionPoint,
    allTransmittersByUserId,
    findEstablishmentByTransmitterSelected,
    onSubmitCreateEmissionPoints,
  } = useCreateEmissionPoint();

  useEffect(() => {
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: "Información del nuevo punto de emisión",
      titlesPath: [
        { title: "Buscar puntos de emisión", path: "/emission-point/search/" },
      ],
      goBackRoute: "/emission-point/search",
      showGoBackButton: true,
      statusBarChildren: (
        <Button
          className={` ${platform === "web" ? "" : "min-w-full"}`}
          label="Guardar"
          icon="pi-arrow-left"
          onClick={onSubmitCreateEmissionPoints}
        />
      ),
    });
  }, []);

  return (
    <EmissionPointFormComponent
      useFormEmissionPoint={useFormEmissionPoint}
      allEstablishments={allEstablishmentByTransmitterId || []}
      allTransmittersByUserId={allTransmittersByUserId || []}
      findEstablishmentByTransmitterSelected={findEstablishmentByTransmitterSelected}
    />
  );
};
