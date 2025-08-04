import CustomButtonComponent from "@atoms/buttons/custom-button.component";
import ClientSectionComponent from "@modules/electronic-documents/shared/components/client-section/client-section.component";
import ElectronicDocumentDetailSectionComponent from "@modules/electronic-documents/shared/components/electronic-document-detail-section/electronic-document-detail-section.component";
import ElectronicDocumentInformationSectionComponent from "@modules/electronic-documents/shared/components/electronic-document-information-section/electronic-document-information-section.component";
import ElectronicDocumentPaymentsSectionComponent from "@modules/electronic-documents/shared/components/electronic-document-payments-section/electronic-document-payments-section.component";
import ElectronicDocumentTributaryInformationSectionComponent from "@modules/electronic-documents/shared/components/electronic-document-tributary-information-section/electronic-document-tributary-information-section.component";
import { useElectronicDocumentQueries } from "@modules/electronic-documents/shared/hooks/use-electronic-document-queries.hook";
import AccordionPanelComponent from "@molecules/panels/accordion-panel.component";
import { useEditElectronicDocument } from "../hooks/use-edit-electronic-document.hook";
import ProgressSpinnerComponent from "@atoms/progress-spinner/progress-spinner.component";

const ElectronicDocumentEditFormComponent = ({
  isWebPlatform,
}: {
  isWebPlatform: boolean;
}) => {
  const {
    allClientTypes,
    allClientesByNameOrIdentification,
    allCurrencyTypes,
    allElectronicDocumentTypes,
    allTransmitterByUserId,
    allEstablishmentByTransmitterId,
    allEmissionPointByEstablishmentId,
    allIdentification,
    allPaymentMethods,
    findEmissionPointByEstablihsmentSelected,
    findEstablishmentByTransmitterSelected,
    isPendingAllClientesByNameOrIdentification,
    loadingAllElectronicDocumentCatalogs,
    searchClienteByText,
  } = useElectronicDocumentQueries();

  const { useFormElectronicDocument, isLoading } = useEditElectronicDocument({
    allTransmittersByUserId: allTransmitterByUserId,
    allEstablishmentsByTransmitterId: allEstablishmentByTransmitterId,
    allEmissionPointsByEstablishmentId: allEmissionPointByEstablishmentId,
    
  });

  return isLoading || loadingAllElectronicDocumentCatalogs ? (
    <ProgressSpinnerComponent
      progressSpinnerContainerProps={{
        className:
          "w-full h-full flex justify-center items-center flex-col gap-2",
      }}
      showMessage={true}
    />
  ) : (
    <div className="pb-2 flex flex-col">
      <AccordionPanelComponent
        panelsData={[
          {
            header: <label className="font-bold">Información tributaria</label>,
            children: (
              <ElectronicDocumentTributaryInformationSectionComponent
                allEmissionPointByEstablishmentId={
                  allEmissionPointByEstablishmentId || []
                }
                allEstablishmentByTransmitterId={
                  allEstablishmentByTransmitterId || []
                }
                allTransmitterByUserId={allTransmitterByUserId || []}
                allElectronicDocumentTypes={allElectronicDocumentTypes || []}
                findEmissionPointByEstablihsmentSelected={
                  findEmissionPointByEstablihsmentSelected
                }
                findEstablishmentByTransmitterSelected={
                  findEstablishmentByTransmitterSelected
                }
                isWebPlatform={isWebPlatform}
                useFormElectronicDocument={useFormElectronicDocument}
              />
            ),
          },
          {
            header: (
              <label className="font-bold">Información del comprobante</label>
            ),
            children: (
              <ElectronicDocumentInformationSectionComponent
                isWebPlatform={isWebPlatform}
                allCurrencyTypes={allCurrencyTypes || []}
                useFormElectronicDocument={useFormElectronicDocument}
                emissionPointSelected={undefined}
                establishmentSelected={undefined}
                transmitterSelected={useFormElectronicDocument.watch(
                  "transmitter"
                )}
              />
            ),
          },
          {
            header: (
              <label className="font-bold">Información del cliente</label>
            ),
            children: (
              <ClientSectionComponent
                isWebPlatform={isWebPlatform}
                allIdentification={allIdentification || []}
                useFormElectronicDocument={useFormElectronicDocument}
                allClientesByNameOrIdentification={
                  allClientesByNameOrIdentification || []
                }
                searchClienteByText={searchClienteByText}
                isPendingAllClientesByNameOrIdentification={
                  isPendingAllClientesByNameOrIdentification
                }
                clientSelected={undefined}
                setClientSelected={() => {}}
                isNewClient={false}
                setIsNewClient={() => {}}
                allClientTypes={allClientTypes}
              />
            ),
          },
          {
            header: <label className="font-bold">Detalle de la factura</label>,
            children: (
              <ElectronicDocumentDetailSectionComponent
                isWebPlatform={isWebPlatform}
                amountsDataList={[]}
                totalValue={0}
                electronicDocumentDetailItems={[]}
                useFormElectronicDocument={useFormElectronicDocument}
                allProductByTextSearch={[]}
                isPendingAllProductByTextSearch={false}
                tipValue={0}
                setTipValue={() => {}}
                searchProductByText={() => {}}
                setElectronicDocumentDetailItems={() => {}}
                addNewItem={() => {}}
              />
            ),
          },
          {
            header: <label className="font-bold">Información del pago</label>,
            children: (
              <ElectronicDocumentPaymentsSectionComponent
                allPaymentMethods={allPaymentMethods || []}
                isWebPlatform={isWebPlatform}
                useFormElectronicDocument={useFormElectronicDocument}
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
            // handleSubmitElectronicDocumentData(e);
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

export default ElectronicDocumentEditFormComponent;
