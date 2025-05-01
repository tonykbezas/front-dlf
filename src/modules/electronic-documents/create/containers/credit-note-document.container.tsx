import { useElectronicDocumentDetail } from '../hooks/use-electronic-document-detail.hook';
import CustomButtonComponent from '@atoms/buttons/custom-button.component';
import ProgressSpinnerComponent from '@atoms/progress-spinner/progress-spinner.component';
import { useEffect } from 'react';
import { Button } from 'primereact/button';
import { useAppState } from '@contexts/app-state.context';

const CredditNoteDocumentContainer = () => {
  // const { taxDocumentDetailItems, amountsData, setTaxDocumentDetailItems, totalValue } =
  // useElectronicDocumentDetail();
  // const { useFormBillDocument, onSubmitBillDocumentData } = useBillDocument({});
  const { setStatusBarProps, currentPathname } = useAppState();
  const { platform } = useAppState();

  useEffect(() => {
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: 'Detalle de la nota de crédito',
      titlesPath: [
        { title: 'Comprobantes', path: '/electronic-documents/search/' },
        { title: 'Nueva nota de crédito' },
      ],
      goBackRoute: '/electronic-documents/search',
      showGoBackButton: true,
      statusBarChildren: (
        <>
          <Button
            className={` ${platform === 'web' ? '' : 'min-w-full'}`}
            label="Nuevo"
            icon="pi-arrow-left"
            onClick={() => console.log('Nuevo')}
          />
          <Button
            className={` ${platform === 'web' ? '' : 'min-w-full'}`}
            label="Editar"
            icon="pi-arrow-left"
            onClick={() => console.log('Editar')}
          />
          <Button
            className={` ${platform === 'web' ? '' : 'min-w-full'}`}
            label="Guardar"
            icon="pi-arrow-left"
            onClick={() => console.log('Guardar')}
          />
        </>
      ),
    });
  }, []);

  return false ? (
    <ProgressSpinnerComponent
      progressSpinnerContainerProps={{
        className: 'w-full h-full flex justify-center items-center flex-col gap-2',
      }}
      showMessage={true}
    />
  ) : (
    <div className="pb-2">
      {/* <AccordionPanelComponent
        panelsData={[
          {
            header: <label className="font-bold">Emisor</label>,
            children: <EmitterSectionComponent transmitterUserSelected={undefined} establishmentSelected={undefined} emissionPointSelected={undefined} currentsequential={undefined} />,
          },
          {
            header: <label className="font-bold">Comprobantes</label>,
            children: (
              <TaxDocumentInformationSectionComponent useFormBillDocument={useFormBillDocument} />
            ),
          },
          {
            header: <label className="font-bold">Cliente</label>,
            children: <ClientSectionComponent useFormBillDocument={useFormBillDocument} />,
          },
          {
            header: <label className="font-bold">Detalle de la factura</label>,
            children: (
              <TaxDocumentDetailSectionComponent
                amountsData={amountsData}
                totalValue={totalValue}
                taxDocumentDetailItems={taxDocumentDetailItems}
                setTaxDocumentDetailItems={setTaxDocumentDetailItems}
                useFormBillDocument={useFormBillDocument}
              />
            ),
          },
        ]}
        AccordionElementProps={{ multiple: true, activeIndex: [1] }}
      /> */}
      <CustomButtonComponent
        customButtonContainerProps={{
          className: `${platform === 'web' ? 'panel-container !flex-row justify-end' : 'justify-end pt-4 pb-2'} w-full `,
        }}
        buttonProps={{
          label: 'Generar notade crédito',
          icon: 'pi pi-arrow-right',
          className: `flex-row-reverse ${platform === 'web' ? '' : 'py-3 w-full'}`,
          // onClick: onSubmitBillDocumentData,
        }}
      />
    </div>
  );
};

export default CredditNoteDocumentContainer;
