import CustomButtonComponent from "@atoms/buttons/custom-button.component";
import { useAppState } from "@contexts/app-state.context";
import { IColumnComponentProps } from "@interfaces/global.interface";
import { Button } from "primereact/button";
import { DataTableWithPopUpFomrComponent } from "@organisms/forms/data-table-with-pop-up-form.component";
import { AdditionalInformationFormFormComponent } from "./components/additional-information-form.component";
import { IAdditionalInformationFormProps } from "./interfaces/additional-information-form.interface";
import { useAdditionalInformation } from "./hooks/use-additional-information.hook";

export const AdditionalInformationSectionComponent = ({
  getAllAdditionalInformationValues,
  setAllAdditionalInformationValues,
  tableData,
}: {
  tableData: IAdditionalInformationFormProps[] | undefined;
  getAllAdditionalInformationValues: () =>
    | IAdditionalInformationFormProps[]
    | undefined;
  setAllAdditionalInformationValues: (
    data: IAdditionalInformationFormProps[] | undefined
  ) => void;
}) => {
  const { platform } = useAppState();
  const columns: IColumnComponentProps[] = [
    {
      header: "Título",
      body: (rowData: IAdditionalInformationFormProps) => {
        return <p>{rowData?.name || ""}</p>;
      },
    },
    {
      header: "Descripción",
      body: (rowData: IAdditionalInformationFormProps) => {
        return <p>{rowData?.value || ""}</p>;
      },
    },
    {
      header: "Acciones",
      align: "center",
      body: (rowData: IAdditionalInformationFormProps, { rowIndex }) => {
        return (
          <div className="flex flex-row justify-center gap-4">
            <Button
              icon="pi pi-pencil"
              onClick={() => {
                useFormAdditionalInformation.reset({
                  index: rowIndex,
                  name: rowData.name,
                  value: rowData.value,
                });
                setOpenAdditionalInformationForm(true);
              }}
              className="border py-2 border-{var(--primary-color)}"
            />
          </div>
        );
      },
    },
  ];

  const {
    isSavingPaymentData,
    useFormAdditionalInformation,
    openAdditionalInformationForm,
    handleSubmitAdditionalInformationData,
    setOpenAdditionalInformationForm,
  } = useAdditionalInformation({
    getAllAdditionalInformationValues: getAllAdditionalInformationValues,
    setAllAdditionalInformationValues: setAllAdditionalInformationValues,
  });

  return (
    <DataTableWithPopUpFomrComponent
      title="Información adicional"
      titlePopUp="Información adicional"
      columns={columns}
      openPopUpForm={openAdditionalInformationForm}
      setOpenPopUpForm={setOpenAdditionalInformationForm}
      popUpForm={
        <AdditionalInformationFormFormComponent
          useFormAdditionalInformation={useFormAdditionalInformation}
          isSavingAdditionalInformationData={isSavingPaymentData}
          setOpenAdditionalInformationForm={setOpenAdditionalInformationForm}
          onSubmitSaveEmissionPointsAdditionalInformation={
            handleSubmitAdditionalInformationData
          }
        />
      }
      isLoadingTableData={false}
      titleActionButtons={
        <div
          className={`gap-2 ${
            platform === "web"
              ? "flex justify-end flex-wrap"
              : "min-w-max grid grid-flow-col auto-cols-max place-content-center"
          }`}
        >
          <CustomButtonComponent
            buttonProps={{
              label: "Agregar información adicional",
              icon: "pi pi-tags",
              disabled: false,
              onClick: () => {
                useFormAdditionalInformation.reset({
                  index: -1,
                  name: undefined,
                  value: undefined,
                });
                setOpenAdditionalInformationForm(true);
              },
            }}
          />
        </div>
      }
      tableData={tableData || []}
    />
  );
};
