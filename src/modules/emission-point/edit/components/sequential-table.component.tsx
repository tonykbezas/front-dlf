import CustomButtonComponent from "@atoms/buttons/custom-button.component";
import { useAppState } from "@contexts/app-state.context";
import { IColumnComponentProps } from "@interfaces/global.interface";
import DialogComponent from "@molecules/dialog/dialog.component";
import { TableComponent } from "@molecules/tables/table.component";
import TitleActionComponent from "@molecules/textset/title-action.component";
import { Button } from "primereact/button";
import { UseFormReturn } from "react-hook-form";
import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import ProgressSpinnerComponent from "@atoms/progress-spinner/progress-spinner.component";
import { Dispatch, SetStateAction } from "react";
import { ISequentialFormProps } from "../interface/sequential-form.interface";
import { ISequentialEmissionPointProps } from "@core/sequential-emission-point/sequential-emission-point.interface.domain";
import { SequentialFormFormComponent } from "./sequential-form.component";

export const SequentialTableComponent = ({
  isSavingSequentialData,
  allEmissionPointsSequential,
  isPendingAllEmissionPointsSequential,
  useFormSequential,
  allElectronicDocumentTypes,
  onSubmitSaveEmissionPointsSequential,
  openSequentialForm,
  setOpenSequentialForm,
}: {
  isSavingSequentialData: boolean;
  allEmissionPointsSequential: ISequentialEmissionPointProps[] | undefined;
  isPendingAllEmissionPointsSequential: boolean;
  useFormSequential: UseFormReturn<ISequentialFormProps>;
  allElectronicDocumentTypes: ICatalogValueProps[] | undefined;
  openSequentialForm: boolean;
  setOpenSequentialForm: Dispatch<SetStateAction<boolean>>;
  onSubmitSaveEmissionPointsSequential: (
    e?: React.BaseSyntheticEvent
  ) => Promise<void>;
}) => {
  const { platform } = useAppState();

  const columns: IColumnComponentProps[] = [
    {
      header: "Tipo de comprobante",
      body: (rowData: ISequentialEmissionPointProps) => {
        return <p>{rowData?.electronicDocumentType?.name || ""}</p>;
      },
    },
    {
      header: "Secuencial",
      headerClassName: "flex justify-center",
      bodyClassName: "flex justify-center",
      body: (rowData: ISequentialEmissionPointProps) => {
        return <p>{rowData?.secuential || ""}</p>;
      },
    },
    {
      header: "Acciones",
      align: "center",
      body: (rowData: ISequentialEmissionPointProps) => {
        return (
          <div className="flex flex-row justify-center gap-4">
            <Button
              icon="pi pi-pencil"
              onClick={() => {
                useFormSequential.reset({
                  electronicDocumentTypeCode:
                    rowData.electronicDocumentType.code,
                  sequential: rowData.secuential,
                  sequentialEmissionPointId: rowData.secuentialEmissionPointId,
                });
                setOpenSequentialForm(true);
              }}
              className="border py-2 border-{var(--primary-color)}"
            />
          </div>
        );
      },
    },
  ];

  return (
    <>
      <DialogComponent
        className={`${
          platform === "web" ? "min-w-max flex flex-col" : "w-full"
        } text-base rounded-lg`}
        opened={openSequentialForm}
        onBackdropClick={setOpenSequentialForm}
        title="Información del secuencial"
        titleFontSizeMaterial="text-lg font-bold"
        titleFontSizeIos="text-lg font-bold"
        content={
          <SequentialFormFormComponent
            allElectronicDocumentTypes={allElectronicDocumentTypes}
            useFormSequential={useFormSequential}
            isSavingSequentialData={isSavingSequentialData}
            setOpenSequentialForm={setOpenSequentialForm}
            onSubmitSaveEmissionPointsSequential={onSubmitSaveEmissionPointsSequential}
          />
        }
      />

      {isPendingAllEmissionPointsSequential ? (
        <ProgressSpinnerComponent
          progressSpinnerContainerProps={{
            className:
              "w-full h-full flex justify-center items-center flex-col gap-2",
          }}
          showMessage={true}
        />
      ) : (
        <div className="flex flex-col gap-4 pt-4">
          <TitleActionComponent
            titleDescriptionContainerProps={{
              className:
                "statusbar-contianer flex justify-between flex-wrap gap-2 py-1",
            }}
            titleTextComponentProps={{
              textType: "h2",
              text: "Tabla de secuenciales",
              textProps: {
                className: "truncate font-bold min-w-max text-lg",
              },
            }}
            titleActionsContainerProps={{
              className: ` ${
                platform === "web"
                  ? "flex justify-end flex-wrap"
                  : "w-full overflow-x-auto"
              } gap-2`,
            }}
            actionButtons={
              <div
                className={`gap-2 ${
                  platform === "web"
                    ? "flex justify-end flex-wrap"
                    : "min-w-max grid grid-flow-col auto-cols-max place-content-center"
                }`}
              >
                <CustomButtonComponent
                  buttonProps={{
                    label: "Crear secuencial",
                    icon: "pi pi-save",
                    disabled: isPendingAllEmissionPointsSequential,
                    onClick: () => {
                      useFormSequential.reset({
                        electronicDocumentTypeCode: "",
                        sequential: "",
                        sequentialEmissionPointId: undefined,
                      });
                      setOpenSequentialForm(true);
                    },
                  }}
                />
              </div>
            }
          />
          <TableComponent
            columns={columns}
            dataTableProps={{
              value: allEmissionPointsSequential || [],
              loading: isPendingAllEmissionPointsSequential,
            }}
          />
        </div>
      )}
    </>
  );
};
