import CustomButtonComponent from '@atoms/buttons/custom-button.component';
import { useAppState } from '@contexts/app-state.context';
import { IColumnComponentProps } from '@interfaces/global.interface';
import DialogComponent from '@molecules/dialog/dialog.component';
import ModalComponent from '@molecules/modals/modal.component';
import PopupComponent from '@molecules/popups/popup.component';
import { TableComponent } from '@molecules/tables/table.component';
import TitleActionComponent from '@molecules/textset/title-action.component';
import { DialogButton } from 'konsta/react';
import { Button } from 'primereact/button';
import { useState } from 'react';

// import { Dialog } from 'konsta/react';

export const SecuencialTableComponent = ({
  allEmissionPointsSecuencials,
  isPendingAllEmissionPointsSecuencials,
}: any) => {
  const { platform } = useAppState();

  const [popupOpened, setPopupOpened] = useState(false);
  const [sheetOpened, setSheetOpened] = useState(false);
  const [basicOpened, setBasicOpened] = useState(false);

  const columns: IColumnComponentProps[] = [
    {
      header: 'Código secuencial',
      body: (rowData: any) => {
        return <p>{rowData?.code}</p>;
      },
    },
    {
      header: 'Tipo de comprobante',
      body: (rowData: any) => {
        return <p>{rowData?.code}</p>;
      },
    },
    {
      header: 'Secuencial',
      headerClassName: 'flex justify-center',

      bodyClassName: 'flex justify-center',
    },
    {
      header: 'Acciones',
      align: 'center',
      body: (rowData: any) => {
        return (
          <div className="flex flex-row justify-center gap-4">
            <Button
              icon="pi pi-pencil"
              //   onClick={() => router.push('/emission-point/edit/' + rowData?.emissionPointId)}
              onClick={() => {}}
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
        opened={basicOpened}
        onBackdropClick={setBasicOpened}
        title="Dialog Title"
        content="Dialog is a type of modal window that appears in front of app content to provide critical information, or prompt for a decision to be made."
        buttons={
          <>
            <DialogButton onClick={() => setBasicOpened(false)}>Action 2</DialogButton>
            <DialogButton onClick={() => setBasicOpened(false)}>Action 1</DialogButton>
          </>
        }
      />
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
                    setBasicOpened(true);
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
    </>
  );
};
