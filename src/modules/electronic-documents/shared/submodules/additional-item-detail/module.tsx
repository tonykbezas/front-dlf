import CustomButtonComponent from "@atoms/buttons/custom-button.component";
import { useAppState } from "@contexts/app-state.context";
import { IColumnComponentProps } from "@interfaces/global.interface";
import { Button } from "primereact/button";
import { DataTableWithPopUpFomrComponent } from "@organisms/forms/data-table-with-pop-up-form.component";
import { AdditionalItemDetailFormFormComponent } from "./components/additional-item-detail-form.component";
import { IAdditionalItemDetailFormProps } from "./interfaces/additional-item-detail-form.interface";
import { useAdditionalItemDetail } from "./hooks/use-additional-item-detail.hook";

export const AdditionalItemDetailModule = ({
  tableData,
  disabledTable,
  getAllAdditionalItemDetailValues,
  setAllAdditionalItemDetailValues,
  // deleteAditionalItemDescriptionValue,
}: {
  tableData: IAdditionalItemDetailFormProps[] | undefined;
  disabledTable: boolean;
  getAllAdditionalItemDetailValues: () =>
    | IAdditionalItemDetailFormProps[]
    | undefined;
  setAllAdditionalItemDetailValues: (
    data: IAdditionalItemDetailFormProps[] | undefined
  ) => void;
  // deleteAditionalItemDescriptionValue: (rowIndex: number) => void,
}) => {
  const { platform } = useAppState();
  const {
    isSavingPaymentData,
    useFormAdditionalItemDetail,
    openAdditionalItemDetailForm,
    handleSubmitAdditionalItemDetailData,
    setOpenAdditionalItemDetailForm,
    deleteAdditionalItemDetailData,
  } = useAdditionalItemDetail({
    getAllAdditionalItemDetailValues:
      getAllAdditionalItemDetailValues,
    setAllAdditionalItemDetailValues:
      setAllAdditionalItemDetailValues,
  });

  const columns: IColumnComponentProps[] = [
    {
      header: "Nombre",
      body: (rowData: IAdditionalItemDetailFormProps) => {
        return <p>{rowData?.name || ""}</p>;
      },
    },
    {
      header: "Detalle",
      body: (rowData: IAdditionalItemDetailFormProps) => {
        return <p>{rowData?.value || ""}</p>;
      },
    },
    {
      header: "Acciones",
      align: "center",
      body: (rowData: IAdditionalItemDetailFormProps, { rowIndex }) => {
        return (
          <div className="flex flex-row justify-center gap-4">
            <Button
              icon="pi pi-pencil"
              disabled={disabledTable}
              onClick={() => {
                useFormAdditionalItemDetail.reset({
                  index: rowIndex,
                  name: rowData.name,
                  value: rowData.value,
                });
                setOpenAdditionalItemDetailForm(true);
              }}
              className="border py-2 border-{var(--primary-color)}"
            />

            <Button
              icon="pi pi-trash"
              className="border py-2 border-{var(--primary-color)}"
              onClick={() => deleteAdditionalItemDetailData(rowIndex)}
            />
          </div>
        );
      },
    },
  ];


  return (
    <DataTableWithPopUpFomrComponent
      title=""
      titlePopUp="Detalle adicional"
      titleTableContainerProps={{
        className: `flex flex-col gap-4 ${disabledTable ? "opacity-70" : ""}`,
      }}
      columns={columns}
      openPopUpForm={openAdditionalItemDetailForm}
      setOpenPopUpForm={setOpenAdditionalItemDetailForm}
      popUpForm={
        <AdditionalItemDetailFormFormComponent
          useFormAdditionalItemDetail={useFormAdditionalItemDetail}
          isSavingAdditionalItemDetailData={isSavingPaymentData}
          setOpenAdditionalItemDetailForm={
            setOpenAdditionalItemDetailForm
          }
          onSubmitSaveEmissionPointsAdditionalItemDetail={
            handleSubmitAdditionalItemDetailData
          }
        />
      }
      isLoadingTableData={false}
      titleActionButtons={
        <div
          className={`gap-2 ${
            platform === "web"
              ? "flex justify-end flex-wrap w-full"
              : "min-w-max grid grid-flow-col auto-cols-max place-content-center"
          }`}
        >
          <CustomButtonComponent
            buttonProps={{
              label: "Agregar descripción adicional",
              icon: "pi pi-tags",
              disabled: disabledTable,
              onClick: () => {
                useFormAdditionalItemDetail.reset({
                  index: -1,
                  name: undefined,
                  value: undefined,
                });
                setOpenAdditionalItemDetailForm(true);
              },
            }}
          />
        </div>
      }
      tableData={tableData}
    />
  );
};
