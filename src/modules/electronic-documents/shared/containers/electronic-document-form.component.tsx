import AccordionPanelComponent from "@molecules/panels/accordion-panel.component";
import EmitterSectionComponent from "../components/emitter-section/emitter-section.component";
import ElectronicDocumentInformationSectionComponent from "../components/electronic-document-information-section.component";
import { useElectronicDocumentDetail } from "../hooks/use-electronic-document-detail.hook";
import CustomButtonComponent from "@atoms/buttons/custom-button.component";
import { useElectronicDocument } from "../hooks/use-electronic-document.hook";
import ProgressSpinnerComponent from "@atoms/progress-spinner/progress-spinner.component";
import { useEffect, useMemo } from "react";
import EmitterSelectionDataComponent from "../components/emitter-section/emitter-selection-data.component";
import { useAppState } from "@contexts/app-state.context";
import SelectOptionInputComponent from "@molecules/data-inputs/select-option-input.component";
import { useClientElectronicDocument } from "../hooks/use-electronic-document-client.hook";
import ElectronicDocumentDetailSectionComponent from "../components/electronic-document-detail-section/electronic-document-detail-section.component";
import ClientSectionComponent from "../components/client-section/client-section.component";

const ElectronicDocumentFormComponent = () => {
  const { setStatusBarProps, currentPathname, platform } = useAppState();
  const {
    electronicDocumentDetailItems,
    amountsDataList,
    totalValue,
    allProductByTextSearch,
    isPendingAllProductByTextSearch,
    totalDetails,
    tipValue,
    setTipValue,
    addNewItem,
    searchProductByText,
    setElectronicDocumentDetailItems,
  } = useElectronicDocumentDetail();

  const {
    allClientesByNameOrIdentification,
    clientSelected,
    isPendingAllClientesByNameOrIdentification,
    isNewClient,
    setIsNewClient,
    searchClienteByText,
    setClientSelected,
  } = useClientElectronicDocument();

  const {
    isLoading,
    allElectronicDocumentTypes,
    allIdentification,
    allPaymentMethods,
    allCurrencyTypes,
    allEmissionPointByEstablishmentId,
    allEstablishmentByTransmitterId,
    allTransmitterByUserId,
    allClientTypes,
    useFormElectronicDocument,
    handleSubmitElectronicDocumentData,
    findEstablishmentByTransmitterSelected,
    findEmissionPointByEstablihsmentSelected,
  } = useElectronicDocument({
    electronicDocumentDetailItems,
    tipValue,
    totalDetails,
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
    <div className="pb-2 flex flex-col">
      <div
        className={`pt-2 pb-4 gap-4 ${
          isWebPlatform ? "grid grid-cols-4 gap-4" : "flex flex-col"
        }`}
      >
        <SelectOptionInputComponent
          componentContainerProps={{
            className: `${isWebPlatform ? "max-w-max" : "min-w-full"} pt-2`,
          }}
          titleTextComponentProps={{
            text: "Tipo de comprobante: *",
          }}
          onlyInput={true}
          errorComponentProps={{
            text: useFormElectronicDocument?.formState?.errors
              ?.electronicDocumentTypeCode?.message,
          }}
          inputDataComponentProps={{
            options: allElectronicDocumentTypes,
            optionLabel: "name",
            optionValue: "code",
            placeholder: "Seleccionar...",
            onChange: (data) => {
              useFormElectronicDocument?.setValue(
                "electronicDocumentTypeCode",
                data?.value
              );
              console.log({data});
            },
            value: useFormElectronicDocument?.watch("electronicDocumentTypeCode"),
          }}
        />
      </div>
      <EmitterSelectionDataComponent
        isWebPlatform={isWebPlatform}
        allTransmitterByUserId={allTransmitterByUserId}
        allEstablishmentByTransmitterId={allEstablishmentByTransmitterId}
        allEmissionPointByEstablishmentId={allEmissionPointByEstablishmentId}
        useFormElectronicDocument={useFormElectronicDocument}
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
                  useFormElectronicDocument.getValues().emissionPoint
                }
                establishmentSelected={
                  useFormElectronicDocument.getValues().establishment
                }
                transmitterUserSelected={
                  useFormElectronicDocument.getValues().transmitterUser
                }
              />
            ),
          },
          {
            header: <label className="font-bold">Comprobantes</label>,
            children: (
              <ElectronicDocumentInformationSectionComponent
                isWebPlatform={isWebPlatform}
                allCurrencyTypes={allCurrencyTypes || []}
                allPaymentMethods={allPaymentMethods || []}
                useFormElectronicDocument={useFormElectronicDocument}
              />
            ),
          },
          {
            header: <label className="font-bold">Cliente</label>,
            children: (
              <ClientSectionComponent
                isWebPlatform={isWebPlatform}
                allIdentification={allIdentification}
                useFormElectronicDocument={useFormElectronicDocument}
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
              <ElectronicDocumentDetailSectionComponent
                isWebPlatform={isWebPlatform}
                amountsDataList={amountsDataList}
                totalValue={totalValue}
                electronicDocumentDetailItems={electronicDocumentDetailItems || []}
                useFormElectronicDocument={useFormElectronicDocument}
                allProductByTextSearch={allProductByTextSearch}
                isPendingAllProductByTextSearch={
                  isPendingAllProductByTextSearch
                }
                tipValue={tipValue}
                setTipValue={setTipValue}
                searchProductByText={searchProductByText}
                setElectronicDocumentDetailItems={setElectronicDocumentDetailItems}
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
            handleSubmitElectronicDocumentData(e);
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

export default ElectronicDocumentFormComponent;
