import TaxDocumentDetailTableComponent from './tax-document-detail-table.component';
import {
  IAmmountData,
  IElectronicDocumentDetailItemProps,
} from '../interfaces/tax-document.interface';
import AmmountPanelComponent from './amounts-panel.component';
import TextAreaInputComponent from '@molecules/data-inputs/text-area-input.component';
import { UseFormReturn } from 'react-hook-form';
import { IProductProps } from '@core/product/product.interface.domain';
import { Dispatch, SetStateAction } from 'react';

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
  useFormElectronicDocument: UseFormReturn<any>;
  allProductByTextSearch: IProductProps[] | undefined;
  isPendingAllProductByTextSearch: boolean;
  tipValue: number;
  setTipValue: Dispatch<SetStateAction<number>>;
  addNewItem: (newItemSelected: IProductProps) => void;
  searchProductByText: (productTextSearch: string) => void;
  setTaxDocumentDetailItems: (taxDocumentDetailItems: IElectronicDocumentDetailItemProps[]) => void;
}): JSX.Element => {
  const { setValue, watch } = useFormElectronicDocument;
  return (
    <div className="panel-container">
      <TaxDocumentDetailTableComponent
        taxDocumentDetailItems={taxDocumentDetailItems}
        setTaxDocumentDetailItems={setTaxDocumentDetailItems}
        allProductByTextSearch={allProductByTextSearch}
        searchProductByText={searchProductByText}
        isPendingAllProductByTextSearch={isPendingAllProductByTextSearch}
        addNewItem={addNewItem}
      />

      <div
        className={`pt-2 pb-4 gap-6 ${isWebPlatform ? 'w-full flex flex-row-reverse flex-wrap-reverse justify-between ' : 'flex flex-col'}`}
      >
        <AmmountPanelComponent
          isWebPlatform={isWebPlatform}
          amountsDataList={amountsDataList}
          totalValue={totalValue}
          tipValue={tipValue}
          setTipValue={setTipValue}
        />
        <TextAreaInputComponent
          titleTextComponentProps={{
            text: 'Información adcicional',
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
        />
      </div>
    </div>
  );
};

export default TaxDocumentDetailSectionComponent;
