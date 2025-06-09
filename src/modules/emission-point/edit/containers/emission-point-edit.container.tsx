import { useEditEmissionPoint } from "../hooks/use-edit-emission-point.hook";
import ProgressSpinnerComponent from "@atoms/progress-spinner/progress-spinner.component";
import { SequentialTableComponent } from "../components/sequential-table.component";
import { useEffect } from "react";
import { Button } from "primereact/button";
import { useAppState } from "@contexts/app-state.context";
import { EmissionPointFormComponent } from "@modules/emission-point/shared/components/emission-point-form.component";

export const EmissionPointEditContainer = () => {
  const { setStatusBarProps, currentPathname, platform } = useAppState();
  const {
    useFormEditEmissionPoint,
    useFormSequential,
    allEstablishmentByTransmitterId,
    allSequentialByEmissionPointId,
    allElectronicDocumentTypes,
    isLoading,
    isPendingAllSequentialByEmissionPointId,
    isSavingSequentialData,
    openSequentialForm,
    allTransmittersByUserId,
    setOpenSequentialForm,
    onSubmitEditEmissionPoints,
    onSubmitSaveEmissionPointsSequential,
    findEstablishmentByTransmitterSelected,
  } = useEditEmissionPoint();

  const statusBar = {
    currentPath: currentPathname,
    pageTitle: "Información del punto de emisión",
    titlesPath: [
      { title: "Buscar puntos de emisión", path: "/emission-point/search/" },
    ],
    goBackRoute: "/emission-point/search",
    showGoBackButton: true,
    statusBarChildren: (
      <Button
        className={` ${platform === "web" ? "" : "min-w-full"}`}
        label="Actualizar"
        icon="pi-arrow-left"
        disabled={isLoading || !useFormEditEmissionPoint.formState.isDirty}
        onClick={onSubmitEditEmissionPoints}
      />
    ),
  };

  useEffect(() => {
    setStatusBarProps({ ...statusBar });
  }, [isLoading, useFormEditEmissionPoint?.formState?.isDirty]);

  return isLoading ? (
    <ProgressSpinnerComponent
      progressSpinnerContainerProps={{
        className:
          "w-full h-full flex justify-center items-center flex-col gap-2",
      }}
      showMessage={true}
    />
  ) : (
    <>
      <EmissionPointFormComponent
        useFormEmissionPoint={useFormEditEmissionPoint}
        allEstablishments={allEstablishmentByTransmitterId || []}
        allTransmittersByUserId={allTransmittersByUserId || []}
        findEstablishmentByTransmitterSelected={
          findEstablishmentByTransmitterSelected
        }
      />
      <SequentialTableComponent
        isSavingSequentialData={isSavingSequentialData}
        useFormSequential={useFormSequential}
        isPendingAllEmissionPointsSequential={
          isPendingAllSequentialByEmissionPointId
        }
        allEmissionPointsSequential={allSequentialByEmissionPointId}
        allElectronicDocumentTypes={allElectronicDocumentTypes}
        openSequentialForm={openSequentialForm}
        setOpenSequentialForm={setOpenSequentialForm}
        onSubmitSaveEmissionPointsSequential={
          onSubmitSaveEmissionPointsSequential
        }
      />
    </>
  );
};
