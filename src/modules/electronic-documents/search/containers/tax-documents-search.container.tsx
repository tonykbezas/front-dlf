import CustomButtonComponent from '@atoms/buttons/custom-button.component';
import { useEffect, useState } from 'react';
import { TaxDocumentsFilterComponent } from '../components/tax-documents-filter.component';
import { TaxDocumentsTableComponent } from '../components/tax-documents-table.component';
import { useTaxDocumentsSearch } from '../hooks/use-tax-documents-search.hook';
import { useAppState } from '@contexts/app-state.context';
import { useIonRouter } from '@ionic/react';

export const TaxDocumentsSearchContainer = () => {
  const { setStatusBarProps, currentPathname, platform } = useAppState();
  const [visible, setVisible] = useState<boolean>(false);
  const router = useIonRouter();
  const {
    allTaxDocuments,
    isPendingTaxDocumentsPaginated,
    taxDocumentsPaginated,
    useFormTaxDocumentsFilter,
    onCleanTaxDocumentsFilter,
    onSubmitTaxDocumentsFilter,
  } = useTaxDocumentsSearch();

  useEffect(() => {
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: 'Tabla de comprobantes electrónicos',
      titlesPath: [{ title: 'Buscar comprobantes electrónicos' }],
      // goBackRoute: '/electronic-documents/search',
      // showGoBackButton: true,
      statusBarChildren: (
        // <Button
        //   className={` ${platform === 'web' ? '' : 'min-w-full'}`}
        //   label="Guardar"
        //   icon="pi-arrow-left"
        //   // onClick={onSubmitCreateEmissionPoints}
        // />
        <>
          <CustomButtonComponent
            buttonProps={{
              className: ` ${platform === 'web' ? '' : 'min-w-full'}`,
              label: 'Nuevo',
              icon: 'pi pi-plus',
              onClick: () => {
                router.push('/electronic-documents/create');
              },
            }}
          />
          <CustomButtonComponent
            buttonProps={{
              className: ` ${platform === 'web' ? '' : 'min-w-full'}`,
              label: 'Filtrar',
              icon: 'pi pi-filter',
              onClick: () => setVisible(!visible),
            }}
          />
        </>
      ),
    });
  }, []);

  return (
    <div className="flex flex-col justify-between gap-4">
      {/* <TitleActionComponent
        titleTextComponentProps={{ text: 'Tabla de puntos de emisión' }}
        actionButtons={
          <>
            <CustomButtonComponent
              buttonProps={{
                label: 'Nuevo',
                icon: 'pi pi-plus',
                onClick: () => {
                  router.push('/electronic-documents/create');
                },
              }}
            />
            <CustomButtonComponent
              buttonProps={{
                label: 'Filtrar',
                icon: 'pi pi-filter',
                onClick: () => setVisible(!visible),
              }}
            />
          </>
        }
      /> */}
      <TaxDocumentsFilterComponent
        onHide={() => setVisible(!visible)}
        visible={visible}
        onSubmitTaxDocumentsFilter={onSubmitTaxDocumentsFilter}
        onCleanTaxDocumentsFilter={onCleanTaxDocumentsFilter}
        allTaxDocuments={allTaxDocuments}
        useFormTaxDocumentsFilter={useFormTaxDocumentsFilter}
      />
      <TaxDocumentsTableComponent
        isPendingTaxDocumentsPaginated={isPendingTaxDocumentsPaginated}
        onSubmitTaxDocumentsFilter={onSubmitTaxDocumentsFilter}
        taxDocumentsPaginated={taxDocumentsPaginated}
      />
    </div>
  );
};
