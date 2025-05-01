import AccordionPanelComponent from "@molecules/panels/accordion-panel.component";
import ClientSectionComponent from "../components/client-section.component";
import EmitterSectionComponent from "../components/emitter-section.component";
import TaxDocumentDetailSectionComponent from "../components/tax-document-detail-section.component";
import TaxDocumentInformationSectionComponent from "../components/tax-document-information-section.component";
import { useElectronicDocumentDetail } from "../hooks/use-electronic-document-detail.hook";
import CustomButtonComponent from "@atoms/buttons/custom-button.component";
import { useElectronicDocument } from "../hooks/use-electronic-document.hook";
import ProgressSpinnerComponent from "@atoms/progress-spinner/progress-spinner.component";
import { useEffect, useMemo } from "react";
import EmitterSelectionDataComponent from "../components/emitter-selection-data.component";
import { ElectronicDocumentTypeCode } from "@constants/catalogs-type/catalogs-type.constant";
import { useClientTaxDocument } from "../hooks/use-electronic-document-client.hook";
import { useAppState } from "@contexts/app-state.context";

const BillDocumentContainer = () => {
  const { setStatusBarProps, currentPathname, platform } = useAppState();
  const {
    taxDocumentDetailItems,
    amountsDataList,
    totalValue,
    allProductByTextSearch,
    isPendingAllProductByTextSearch,
    totalDetails,
    tipValue,
    setTipValue,
    addNewItem,
    searchProductByText,
    setTaxDocumentDetailItems,
  } = useElectronicDocumentDetail();

  const {
    allClientesByNameOrIdentification,
    clientSelected,
    isPendingAllClientesByNameOrIdentification,
    isNewClient,
    setIsNewClient,
    searchClienteByText,
    setClientSelected,
  } = useClientTaxDocument();

  const {
    isLoading,
    allIdentification,
    allPaymentMethods,
    allEmissionPointByEstablishmentId,
    allEstablishmentByTransmitterId,
    allTransmitterByUserId,
    allClientTypes,
    useFormBillDocument,
    // emissionPointSelected,
    // establishmentSelected,
    // transmitterUserSelected,
    handleSubmitBillDocumentData,
    findEstablishmentByTransmitterSelected,
    findEmissionPointByEstablihsmentSelected,
  } = useElectronicDocument({
    electronicDocumentTypeCode: ElectronicDocumentTypeCode.BILL,
    taxDocumentDetailItems,
    tipValue,
    totalDetails,
    totalValue,
    isNewClient,
  });

  const isWebPlatform = useMemo(() => platform === "web", [platform]);

  useEffect(() => {
    setStatusBarProps({
      currentPath: currentPathname,
      pageTitle: "Detalle del comprobante",
      titlesPath: [
        { title: "Comprobantes", path: "/electronic-documents/search/" },
        { title: "Nueva factura" },
      ],
      goBackRoute: "/electronic-documents/search",
      showGoBackButton: true,
      // statusBarChildren: (
      //   <>
      //     {/* <Button className={` ${isWebPlatform ? '' : 'min-w-full'}`} label="Nuevo" icon="pi-arrow-left" onClick={() => console.log('Nuevo')} />
      //     <Button className={` ${isWebPlatform ? '' : 'min-w-full'}`} label="Editar" icon="pi-arrow-left" onClick={() => console.log('Editar')} /> */}
      //     <Button
      //       className={` ${isWebPlatform ? '' : 'min-w-full'}`}
      //       label="Guardar"
      //       icon="pi-arrow-left"
      //       onClick={() => console.log('Guardar')}
      //     />
      //   </>
      // ),
    });
  }, []);

  return isLoading ? (
    <ProgressSpinnerComponent
      progressSpinnerContainerProps={{
        className:
          "w-full h-full flex justify-center items-center flex-col gap-2",
      }}
      showMessage={true}
    />
  ) : (
    <div className="pb-2">
      <EmitterSelectionDataComponent
        isWebPlatform={isWebPlatform}
        allTransmitterByUserId={allTransmitterByUserId}
        allEstablishmentByTransmitterId={allEstablishmentByTransmitterId}
        allEmissionPointByEstablishmentId={allEmissionPointByEstablishmentId}
        // transmitterUserSelected={transmitterUserSelected}
        // emissionPointSelected={emissionPointSelected}
        // establishmentSelected={establishmentSelected}
        useFormBillDocument={useFormBillDocument}
        findEstablishmentByTransmitterSelected={
          findEstablishmentByTransmitterSelected
        }
        findEmissionPointByEstablihsmentSelected={
          findEmissionPointByEstablihsmentSelected
        }
      />
      <AccordionPanelComponent
        panelsData={[
          {
            header: <label className="font-bold">Emisor</label>,
            children: (
              <EmitterSectionComponent
                isWebPlatform={isWebPlatform}
                emissionPointSelected={
                  useFormBillDocument.getValues().emissionPoint
                }
                establishmentSelected={
                  useFormBillDocument.getValues().establishment
                }
                transmitterUserSelected={
                  useFormBillDocument.getValues().transmitterUser
                }
              />
            ),
          },
          {
            header: <label className="font-bold">Comprobantes</label>,
            children: (
              <TaxDocumentInformationSectionComponent
                isWebPlatform={isWebPlatform}
                allPaymentMethods={allPaymentMethods}
                useFormBillDocument={useFormBillDocument}
              />
            ),
          },
          {
            header: <label className="font-bold">Cliente</label>,
            children: (
              <ClientSectionComponent
                isWebPlatform={isWebPlatform}
                allIdentification={allIdentification}
                useFormBillDocument={useFormBillDocument}
                allClientesByNameOrIdentification={
                  allClientesByNameOrIdentification
                }
                searchClienteByText={searchClienteByText}
                isPendingAllClientesByNameOrIdentification={
                  isPendingAllClientesByNameOrIdentification
                }
                clientSelected={clientSelected}
                setClientSelected={setClientSelected}
                isNewClient={isNewClient}
                setIsNewClient={setIsNewClient}
                allClientTypes={allClientTypes}
              />
            ),
          },
          {
            header: <label className="font-bold">Detalle de la factura</label>,
            children: (
              <TaxDocumentDetailSectionComponent
                isWebPlatform={isWebPlatform}
                amountsDataList={amountsDataList}
                totalValue={totalValue}
                taxDocumentDetailItems={taxDocumentDetailItems || []}
                useFormBillDocument={useFormBillDocument}
                allProductByTextSearch={allProductByTextSearch}
                isPendingAllProductByTextSearch={
                  isPendingAllProductByTextSearch
                }
                tipValue={tipValue}
                setTipValue={setTipValue}
                searchProductByText={searchProductByText}
                setTaxDocumentDetailItems={setTaxDocumentDetailItems}
                addNewItem={addNewItem}
              />
            ),
          },
        ]}
        AccordionElementProps={{
          multiple: true,
          activeIndex: [0, 1, 2, 3, 4, 5, 6],
        }}
      />
      <CustomButtonComponent
        customButtonContainerProps={{
          className: `${
            isWebPlatform
              ? "panel-container !flex-row justify-end"
              : "justify-end pt-4 pb-2"
          } w-full `,
        }}
        buttonProps={{
          icon: "pi pi-arrow-right",
          className: `flex-row-reverse ${
            isWebPlatform ? "py-2 px-6" : "py-3 w-full"
          }`,
          onClick: (e) => {
            handleSubmitBillDocumentData(e);
          },
        }}
        iconTextComponentProps={{
          iconTextContainerProps: {
            className: "w-full flex justify-center",
          },
          textComponentProps: {
            text: "Generar factura",
            textProps: {
              className: "text-base font-bold",
            },
          },
        }}
      />
    </div>
  );
};

export default BillDocumentContainer;
