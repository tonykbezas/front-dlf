import CustomButtonComponent from "@atoms/buttons/custom-button.component";
import { useEffect, useState } from "react";
import { TaxDocumentsFilterComponent } from "../components/tax-documents-filter.component";
import { TaxDocumentsTableComponent } from "../components/tax-documents-table.component";
import { useTaxDocumentsSearch } from "../hooks/use-tax-documents-search.hook";
import { useAppState } from "@contexts/app-state.context";
import { useIonRouter } from "@ionic/react";

export const TaxDocumentsSearchContainer = () => {
  const { setStatusBarProps, currentPathname, platform } = useAppState();
  const [visible, setVisible] = useState<boolean>(false);
  const router = useIonRouter();
  const {
    taxDocumentsPaginated,
    useFormTaxDocumentsFilter,
    isLoading,
    allClientesByNameOrIdentification,
    allElectronicDocumentTypes,
    allEmissionPoints,
    allEstablishments,
    allTransmitterByUserId,
    isPendingAllClientesByNameOrIdentification,
    searchClienteByText,
    setEstablishmentSelected,
    setTransmitterSelected,
    onCleanTaxDocumentsFilter,
    onSubmitTaxDocumentsFilter,
  } = useTaxDocumentsSearch();

  useEffect(() => {
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: "Tabla de comprobantes electrónicos",
      titlesPath: [{ title: "Buscar comprobantes electrónicos" }],
      statusBarChildren: (
        <>
          <CustomButtonComponent
            buttonProps={{
              className: ` ${platform === "web" ? "" : "min-w-full"}`,
              label: "Nuevo",
              icon: "pi pi-plus",
              onClick: () => {
                router.push("/electronic-documents/create");
              },
            }}
          />
          <CustomButtonComponent
            buttonProps={{
              className: ` ${platform === "web" ? "" : "min-w-full"}`,
              label: "Filtrar",
              icon: "pi pi-filter",
              onClick: () => setVisible(!visible),
            }}
          />
        </>
      ),
    });
  }, []);

  return (
    <div className="flex flex-col justify-between gap-4">
      <TaxDocumentsFilterComponent
        onHide={() => setVisible(!visible)}
        visible={visible}
        useFormTaxDocumentsFilter={useFormTaxDocumentsFilter}
        allClientesByNameOrIdentification={allClientesByNameOrIdentification || []}
        allElectronicDocumentTypes={allElectronicDocumentTypes || []}
        allEmissionPoints={allEmissionPoints || []}
        allEstablishments={allEstablishments || []}
        allTransmitterByUserId={allTransmitterByUserId || []}
        isPendingAllClientesByNameOrIdentification={isPendingAllClientesByNameOrIdentification}
        searchClienteByText={searchClienteByText}
        setEstablishmentSelected={setEstablishmentSelected}
        setTransmitterSelected={setTransmitterSelected}
        onSubmitTaxDocumentsFilter={onSubmitTaxDocumentsFilter}
        onCleanTaxDocumentsFilter={onCleanTaxDocumentsFilter}
      />
      <TaxDocumentsTableComponent
        isPendingTaxDocumentsPaginated={isLoading}
        onSubmitTaxDocumentsFilter={onSubmitTaxDocumentsFilter}
        taxDocumentsPaginated={taxDocumentsPaginated}
      />
    </div>
  );
};
