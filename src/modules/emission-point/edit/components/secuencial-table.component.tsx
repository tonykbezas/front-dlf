import CustomButtonComponent from '@atoms/buttons/custom-button.component';
import { useAppState } from '@contexts/app-state.context';
import { IColumnComponentProps } from '@interfaces/global.interface';
import DialogComponent from '@molecules/dialog/dialog.component';
import { TableComponent } from '@molecules/tables/table.component';
import TitleActionComponent from '@molecules/textset/title-action.component';
import { Button } from 'primereact/button';
import { SecuencialFormFormComponent } from './secuencial-form.component';
import { UseFormReturn } from 'react-hook-form';
import { ICatalogValueProps } from '@core/catalog-value/catalogue-value.interface.domain';
import { ISecuencialFormProps } from '../interface/secuencial-form.interface';
import { ISecuentialEmissionPointProps } from '@core/secuential-emission-point/secuential-emission-point.interface.domain';
import ProgressSpinnerComponent from '@atoms/progress-spinner/progress-spinner.component';
import { Dispatch, SetStateAction } from 'react';

export const SecuencialTableComponent = ({
  isSavingSecuencialData,
  allEmissionPointsSecuencials,
  isPendingAllEmissionPointsSecuencials,
  useFormSecuencial,
  allElectronicDocumentTypes,
  onSubmitSaveEmissionPoints,
  openSecuencialForm,
  setOpenSecuencialForm,
}: {
  isSavingSecuencialData: boolean;
  allEmissionPointsSecuencials: ISecuentialEmissionPointProps[] | undefined;
  isPendingAllEmissionPointsSecuencials: boolean;
  useFormSecuencial: UseFormReturn<ISecuencialFormProps>;
  allElectronicDocumentTypes: ICatalogValueProps[] | undefined;
  openSecuencialForm: boolean;
  setOpenSecuencialForm: Dispatch<SetStateAction<boolean>>;
  onSubmitSaveEmissionPoints: (e?: React.BaseSyntheticEvent) => Promise<void>;
}) => {
  const { platform } = useAppState();

  // const [popupOpened, setPopupOpened] = useState(false);
  // const [sheetOpened, setSheetOpened] = useState(false);
  // const [openSecuencialForm, setOpenSecuencialForm] = useState(false);

  const columns: IColumnComponentProps[] = [
    {
      header: 'Tipo de comprobante',
      body: (rowData: ISecuentialEmissionPointProps) => {
        return <p>{rowData?.electronicDocumentType?.name || ''}</p>;
      },
    },
    {
      header: 'Secuencial',
      headerClassName: 'flex justify-center',
      bodyClassName: 'flex justify-center',
      body: (rowData: ISecuentialEmissionPointProps) => {
        return <p>{rowData?.secuential || ''}</p>;
      },
    },
    {
      header: 'Acciones',
      align: 'center',
      body: (rowData: ISecuentialEmissionPointProps) => {
        return (
          <div className="flex flex-row justify-center gap-4">
            <Button
              icon="pi pi-pencil"
              onClick={() => {
                useFormSecuencial.reset({
                  electronicDocumentTypeCode: rowData.electronicDocumentType.code,
                  secuential: rowData.secuential,
                  secuentialEmissionPointId: rowData.secuentialEmissionPointId,
                });
                setOpenSecuencialForm(true);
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
      {/* <PopupComponent popupOpened={popupOpened} setPopupOpened={setPopupOpened} /> */}
      {/* <ModalComponent sheetOpened={sheetOpened} setSheetOpened={setSheetOpened} /> */}
      <DialogComponent
        className={`${platform === 'web' ? 'min-w-max flex flex-col' : 'w-full'} text-base rounded-lg`}
        opened={openSecuencialForm}
        onBackdropClick={setOpenSecuencialForm}
        title="Información del secuencial"
        titleFontSizeMaterial="text-lg font-bold"
        titleFontSizeIos="text-lg font-bold"
        content={
          <SecuencialFormFormComponent
            allElectronicDocumentTypes={allElectronicDocumentTypes}
            useFormSecuencial={useFormSecuencial}
            isSavingSecuencialData={isSavingSecuencialData}
            setOpenSecuencialForm={setOpenSecuencialForm}
            onSubmitSaveEmissionPoints={onSubmitSaveEmissionPoints}
          />
        }
      />

      {isPendingAllEmissionPointsSecuencials ? (
        <ProgressSpinnerComponent
          progressSpinnerContainerProps={{
            className: 'w-full h-full flex justify-center items-center flex-col gap-2',
          }}
          showMessage={true}
        />
      ) : (
        <div className="flex flex-col gap-4 pt-4">
          <TitleActionComponent
            titleDescriptionContainerProps={{
              className: 'statusbar-contianer flex justify-between flex-wrap gap-2 py-1',
            }}
            titleTextComponentProps={{
              textType: 'h2',
              text: 'Tabla de secuenciales',
              textProps: {
                className: 'truncate font-bold min-w-max text-lg',
              },
            }}
            titleActionsContainerProps={{
              className: ` ${platform === 'web' ? 'flex justify-end flex-wrap' : 'w-full overflow-x-auto'} gap-2`,
            }}
            actionButtons={
              <div
                className={`gap-2 ${platform === 'web' ? 'flex justify-end flex-wrap' : 'min-w-max grid grid-flow-col auto-cols-max place-content-center'}`}
              >
                <CustomButtonComponent
                  buttonProps={{
                    label: 'Crear secuencial',
                    icon: 'pi pi-save',
                    disabled: isPendingAllEmissionPointsSecuencials,
                    onClick: () => {
                      useFormSecuencial.reset({
                        electronicDocumentTypeCode: '',
                        secuential: '',
                        secuentialEmissionPointId: undefined,
                      });
                      setOpenSecuencialForm(true);
                    },
                  }}
                />
              </div>
            }
          />
          <TableComponent
            columns={columns}
            dataTableProps={{
              value: allEmissionPointsSecuencials || [],
              loading: isPendingAllEmissionPointsSecuencials,
            }}
          />
        </div>
      )}
    </>
  );
};
