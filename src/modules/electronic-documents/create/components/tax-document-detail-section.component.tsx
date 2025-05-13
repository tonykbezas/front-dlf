import TaxDocumentDetailTableComponent from "./tax-document-detail-table.component";
import {
  IAmmountData,
  IElectronicDocumentDetailItemProps,
} from "../interfaces/tax-document.interface";
import AmmountPanelComponent from "./amounts-panel.component";
import { UseFormReturn } from "react-hook-form";
import { IProductProps } from "@core/product/product.interface.domain";
import { Dispatch, SetStateAction } from "react";
import { AdditionalInformationModule } from "@modules/electronic-documents/shared/submodules/additional-information/module";
import { IElectronicDocumentFormDataProps } from "../interfaces/electronic-document-form.interface";
import ElectronicDocumentDetailTableComponent from "./electronic-document-detail-table.component";

const TaxDocumentDetailSectionComponent = ({
  isWebPlatform,
  taxDocumentDetailItems,
  amountsDataList,
  totalValue,
  useFormElectronicDocument,
  allProductByTextSearch,
  isPendingAllProductByTextSearch,
  tipValue,
  setTipValue,
  addNewItem,
  searchProductByText,
  setTaxDocumentDetailItems,
}: {
  isWebPlatform: boolean;
  taxDocumentDetailItems: IElectronicDocumentDetailItemProps[];
  amountsDataList: IAmmountData[];
  totalValue: number;
  useFormElectronicDocument: UseFormReturn<IElectronicDocumentFormDataProps>;
  allProductByTextSearch: IProductProps[] | undefined;
  isPendingAllProductByTextSearch: boolean;
  tipValue: number;
  setTipValue: Dispatch<SetStateAction<number>>;
  addNewItem: (newItemSelected: IProductProps) => void;
  searchProductByText: (productTextSearch: string) => void;
  setTaxDocumentDetailItems: (
    taxDocumentDetailItems: IElectronicDocumentDetailItemProps[]
  ) => void;
}): JSX.Element => {
  return (
    <div className="panel-container">
      <ElectronicDocumentDetailTableComponent
        electronicDocumentDetailItems={taxDocumentDetailItems}
        setElectronicDocumentDetailItems={setTaxDocumentDetailItems}
        allProductByTextSearch={allProductByTextSearch}
        searchProductByText={searchProductByText}
        isPendingAllProductByTextSearch={isPendingAllProductByTextSearch}
        addNewItem={addNewItem}
      />
      {/* <TaxDocumentDetailTableComponent
        taxDocumentDetailItems={taxDocumentDetailItems}
        setTaxDocumentDetailItems={setTaxDocumentDetailItems}
        allProductByTextSearch={allProductByTextSearch}
        searchProductByText={searchProductByText}
        isPendingAllProductByTextSearch={isPendingAllProductByTextSearch}
        addNewItem={addNewItem}
      /> */}

      <div
        className={`pt-2 pb-4 gap-6 ${
          isWebPlatform
            ? "w-full flex flex-row-reverse flex-wrap-reverse justify-between "
            : "flex flex-col"
        }`}
      >
        <AmmountPanelComponent
          isWebPlatform={isWebPlatform}
          amountsDataList={amountsDataList}
          totalValue={totalValue}
          tipValue={tipValue}
          setTipValue={setTipValue}
        />
        <div className="flex flex-col gap-px flex-1 min-w-64">
          <AdditionalInformationModule
            getAllAdditionalInformationValues={() =>
              useFormElectronicDocument.watch("additionalInformation")
            }
            setAllAdditionalInformationValues={(data) =>
              useFormElectronicDocument.setValue("additionalInformation", data)
            }
            tableData={useFormElectronicDocument.watch("additionalInformation")}
          />
        </div>

        {/* <TextAreaInputComponent
          titleTextComponentProps={{
            text: 'Información adicional',
          }}
          inputDataComponentProps={{
            placeholder: 'Ej.: Servicio con garantia de 2 años',
            rows: 5,
            // className: '',
            className: 'w-auto',
            onChange: (data) => {
              setValue('additionalInformation', data?.target?.value);
            },
            value: watch('additionalInformation'),
          }}
          componentContainerProps={{
            className: 'flex flex-col gap-px flex-1 min-w-64',
          }}
        /> */}
      </div>
    </div>
  );
};

export default TaxDocumentDetailSectionComponent;
