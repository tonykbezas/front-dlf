import { useAppState } from "@contexts/app-state.context";
import DialogComponent from "@molecules/dialog/dialog.component";
import { TableComponent } from "@molecules/tables/table.component";
import TitleActionComponent from "@molecules/textset/title-action.component";
import ProgressSpinnerComponent from "@atoms/progress-spinner/progress-spinner.component";
import { IDataTableWithPopUpFomrProps } from "./forms.interfaces";

export const DataTableWithPopUpFomrComponent = ({
  title,
  titlePopUp,
  columns,
  openPopUpForm,
  setOpenPopUpForm,
  popUpForm,
  isLoadingTableData,
  titleActionButtons,
  tableData,
  titleTableContainerProps,
}: IDataTableWithPopUpFomrProps) => {
  const { platform } = useAppState();

  return (
    <>
      <DialogComponent
        className={`${
          platform === "web" ? "min-w-max flex flex-col" : "w-full"
        } text-base rounded-lg`}
        opened={openPopUpForm}
        onBackdropClick={setOpenPopUpForm}
        title={titlePopUp}
        titleFontSizeMaterial="text-lg font-bold"
        titleFontSizeIos="text-lg font-bold"
        content={popUpForm}
      />

      {isLoadingTableData ? (
        <ProgressSpinnerComponent
          progressSpinnerContainerProps={{
            className:
              "w-full h-full flex justify-center items-center flex-col gap-2",
          }}
          showMessage={true}
        />
      ) : (
        <div
          {...titleTableContainerProps}
          className={
            titleTableContainerProps?.className || "flex flex-col gap-4 pt-4"
          }
        >
          <TitleActionComponent
            titleDescriptionContainerProps={{
              className:
                "statusbar-contianer flex justify-between flex-wrap gap-2 py-1",
            }}
            titleTextComponentProps={{
              textType: "h2",
              text: title,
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
            actionButtons={titleActionButtons}
          />
          {tableData && (
            <div className="w-full flex justify-center items-center">
              <TableComponent
                columns={columns}
                dataTableProps={{
                  className: "w-full !min-h-full",
                  value: tableData,
                  loading: isLoadingTableData,
                }}
              />
            </div>
          )}
        </div>
      )}
    </>
  );
};
