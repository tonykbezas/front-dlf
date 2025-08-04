// import AccordionPanelComponent from "@molecules/panels/accordion-panel.component";
// import EmitterSectionComponent from "../components/emitter-section/emitter-section.component";
// import ElectronicDocumentInformationSectionComponent from "../components/electronic-document-information-section.component";
// import { useElectronicDocumentDetail } from "../hooks/use-electronic-document-detail.hook";
// import CustomButtonComponent from "@atoms/buttons/custom-button.component";
// import { useElectronicDocument } from "../hooks/use-electronic-document.hook";
// import ProgressSpinnerComponent from "@atoms/progress-spinner/progress-spinner.component";
// import { useEffect, useMemo } from "react";
// import EmitterSelectionDataComponent from "../components/emitter-section/emitter-selection-data.component";
// import { useAppState } from "@contexts/app-state.context";
// import SelectOptionInputComponent from "@molecules/data-inputs/select-option-input.component";
// import { useClientElectronicDocument } from "../hooks/use-electronic-document-client.hook";
// import ElectronicDocumentDetailSectionComponent from "../components/electronic-document-detail-section/electronic-document-detail-section.component";
// import ClientSectionComponent from "../components/client-section/client-section.component";
// import {
//   IDetailProps,
//   IElectronicDocumentProps,
// } from "@core/electronic-documents/electronic-documents.interface.domain";
// import { IElectronicDocumentDetailItemProps, ITaxValueProps } from "../interfaces/electronic-document.interface";

// const ElectronicDocumentFormComponent = ({
//   electronicDocumentData,
// }: {
//   electronicDocumentData: IElectronicDocumentProps | undefined;
// }) => {
//   const { platform } = useAppState();

//   const {
//     electronicDocumentDetailItems,
//     amountsDataList,
//     totalValue,
//     allProductByTextSearch,
//     isPendingAllProductByTextSearch,
//     totalDetails,
//     tipValue,
//     setTipValue,
//     addNewItem,
//     searchProductByText,
//     setElectronicDocumentDetailItems,
//   } = useElectronicDocumentDetail();

//   const {
//     allClientesByNameOrIdentification,
//     clientSelected,
//     isPendingAllClientesByNameOrIdentification,
//     isNewClient,
//     setIsNewClient,
//     searchClienteByText,
//     setClientSelected,
//   } = useClientElectronicDocument();

//   const {
//     isLoading,
//     allElectronicDocumentTypes,
//     allIdentification,
//     allPaymentMethods,
//     allCurrencyTypes,
//     allEmissionPointByEstablishmentId,
//     allEstablishmentByTransmitterId,
//     allTransmitterByUserId,
//     allClientTypes,
//     useFormElectronicDocument,
//     handleSubmitElectronicDocumentData,
//     findEstablishmentByTransmitterSelected,
//     findEmissionPointByEstablihsmentSelected,
//   } = useElectronicDocument({
//     electronicDocumentDetailItems,
//     tipValue,
//     totalDetails,
//     isNewClient,
//   });

//   const isWebPlatform = useMemo(() => platform === "web", [platform]);

//   const adaptDetailPropsToElectronicDocumentDetailItemProps = (
//     detailItemList: IDetailProps[]
//   ): IElectronicDocumentDetailItemProps[] => {
//     return detailItemList.map((item) => {
//       const newItem: IElectronicDocumentDetailItemProps = {
//         itemId: item.itemId!,
//         itemCode: item.itemCode!,
//         itemAuxiliaryCode: item.auxiliaryCode || "",
//         itemDescription: item?.description || "N/A",
//         itemName: item?.name || "N/A",
//         itemUnitValue: item.unitPrice,
//         quantity: item.quantity,
//         subtotal: item.unitPrice * item.quantity,
//         itemDiscounts: [],
//         discountTotalValue: item.discount,
//         subtotalWithDiscount: item.unitPrice * item.quantity - item.discount,
//         taxValues: item.taxDetails.map((item): ITaxValueProps => ({
//           rate: item?.rate || 0,
//           taxableBase: item.taxableBase,
//           taxCode: item?.taxCode || '',
//           taxDetailTypeCode: "DLF-CAT-VAL-TDT-EDT",
//           taxTypeCode: item?.taxTypeCode || '',
//           taxValue: item.taxValue,
//           additionalDiscount: item.additionalDiscount,
//         })) || [],
//         totalTaxValue: item.totalPriceWithoutTax,
//         subtotalWithDiscountAndIVA: item.totalPriceWithoutTax,
//         itemPrice: item.unitPrice,
//         additionalItemDescription: item?.additionalInformation?.map((item, index) => ({
//           index: index,
//           name: item.name,
//           value: item.value,
//         })) || [],
//       };
//       return newItem;
//     });
//   };

//   useEffect(() => {
//     if (electronicDocumentData) {
//       console.log({ electronicDocumentData });
//       const electronicDocumentDetail = adaptDetailPropsToElectronicDocumentDetailItemProps(electronicDocumentData.detail || []);
//       setElectronicDocumentDetailItems(electronicDocumentDetail);
//     }
//   }, [electronicDocumentData]);

//   return isLoading ? (
//     <ProgressSpinnerComponent
//       progressSpinnerContainerProps={{
//         className:
//           "w-full h-full flex justify-center items-center flex-col gap-2",
//       }}
//       showMessage={true}
//     />
//   ) : (
//     <div className="pb-2 flex flex-col">
//       <div
//         className={`pt-2 pb-4 gap-4 ${
//           isWebPlatform ? "grid grid-cols-4 gap-4" : "flex flex-col"
//         }`}
//       >
//         <SelectOptionInputComponent
//           componentContainerProps={{
//             className: `${isWebPlatform ? "max-w-max" : "min-w-full"} pt-2`,
//           }}
//           titleTextComponentProps={{
//             text: "Tipo de comprobante: *",
//           }}
//           onlyInput={true}
//           errorComponentProps={{
//             text: useFormElectronicDocument?.formState?.errors
//               ?.electronicDocumentTypeCode?.message,
//           }}
//           inputDataComponentProps={{
//             options: allElectronicDocumentTypes,
//             optionLabel: "name",
//             optionValue: "code",
//             placeholder: "Seleccionar...",
//             onChange: (data) => {
//               useFormElectronicDocument?.setValue(
//                 "electronicDocumentTypeCode",
//                 data?.value
//               );
//               console.log({ data });
//             },
//             value: useFormElectronicDocument?.watch(
//               "electronicDocumentTypeCode"
//             ),
//           }}
//         />
//       </div>
//       <EmitterSelectionDataComponent
//         isWebPlatform={isWebPlatform}
//         allTransmitterByUserId={allTransmitterByUserId}
//         allEstablishmentByTransmitterId={allEstablishmentByTransmitterId}
//         allEmissionPointByEstablishmentId={allEmissionPointByEstablishmentId}
//         useFormElectronicDocument={useFormElectronicDocument}
//         findEstablishmentByTransmitterSelected={
//           findEstablishmentByTransmitterSelected
//         }
//         findEmissionPointByEstablihsmentSelected={
//           findEmissionPointByEstablihsmentSelected
//         }
//       />
//       <AccordionPanelComponent
//         panelsData={[
//           {
//             header: <label className="font-bold">Emisor</label>,
//             children: (
//               <EmitterSectionComponent
//                 isWebPlatform={isWebPlatform}
//                 emissionPointSelected={
//                   useFormElectronicDocument.getValues().emissionPoint
//                 }
//                 establishmentSelected={
//                   useFormElectronicDocument.getValues().establishment
//                 }
//                 transmitterUserSelected={
//                   useFormElectronicDocument.getValues().transmitterUser
//                 }
//               />
//             ),
//           },
//           {
//             header: <label className="font-bold">Comprobantes</label>,
//             children: (
//               <ElectronicDocumentInformationSectionComponent
//                 isWebPlatform={isWebPlatform}
//                 allCurrencyTypes={allCurrencyTypes || []}
//                 allPaymentMethods={allPaymentMethods || []}
//                 useFormElectronicDocument={useFormElectronicDocument}
//               />
//             ),
//           },
//           {
//             header: <label className="font-bold">Cliente</label>,
//             children: (
//               <ClientSectionComponent
//                 isWebPlatform={isWebPlatform}
//                 allIdentification={allIdentification}
//                 useFormElectronicDocument={useFormElectronicDocument}
//                 allClientesByNameOrIdentification={
//                   allClientesByNameOrIdentification
//                 }
//                 searchClienteByText={searchClienteByText}
//                 isPendingAllClientesByNameOrIdentification={
//                   isPendingAllClientesByNameOrIdentification
//                 }
//                 clientSelected={clientSelected}
//                 setClientSelected={setClientSelected}
//                 isNewClient={isNewClient}
//                 setIsNewClient={setIsNewClient}
//                 allClientTypes={allClientTypes}
//               />
//             ),
//           },
//           {
//             header: <label className="font-bold">Detalle de la factura</label>,
//             children: (
//               <ElectronicDocumentDetailSectionComponent
//                 isWebPlatform={isWebPlatform}
//                 amountsDataList={amountsDataList}
//                 totalValue={totalValue}
//                 electronicDocumentDetailItems={
//                   electronicDocumentDetailItems || []
//                 }
//                 useFormElectronicDocument={useFormElectronicDocument}
//                 allProductByTextSearch={allProductByTextSearch}
//                 isPendingAllProductByTextSearch={
//                   isPendingAllProductByTextSearch
//                 }
//                 tipValue={tipValue}
//                 setTipValue={setTipValue}
//                 searchProductByText={searchProductByText}
//                 setElectronicDocumentDetailItems={
//                   setElectronicDocumentDetailItems
//                 }
//                 addNewItem={addNewItem}
//               />
//             ),
//           },
//         ]}
//         AccordionElementProps={{
//           multiple: true,
//           activeIndex: [0, 1, 2, 3, 4, 5, 6],
//         }}
//       />
//       <CustomButtonComponent
//         customButtonContainerProps={{
//           className: `${
//             isWebPlatform
//               ? "panel-container !flex-row justify-end"
//               : "justify-end pt-4 pb-2"
//           } w-full `,
//         }}
//         buttonProps={{
//           icon: "pi pi-arrow-right",
//           className: `flex-row-reverse ${
//             isWebPlatform ? "py-2 px-6" : "py-3 w-full"
//           }`,
//           onClick: (e) => {
//             handleSubmitElectronicDocumentData(e);
//           },
//         }}
//         iconTextComponentProps={{
//           iconTextContainerProps: {
//             className: "w-full flex justify-center",
//           },
//           textComponentProps: {
//             text: "Generar factura",
//             textProps: {
//               className: "text-base font-bold",
//             },
//           },
//         }}
//       />
//     </div>
//   );
// };

// export default ElectronicDocumentFormComponent;
