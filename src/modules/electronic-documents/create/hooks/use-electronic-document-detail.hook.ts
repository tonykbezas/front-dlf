import { Dispatch, SetStateAction, useEffect, useState } from "react";
import {
  IAmmountData,
  IDiscountProps,
  IElectronicDocumentDetailItemProps,
  ITaxValueProps,
  ITotalDetailsProps,
} from "../interfaces/tax-document.interface";
import { IProductProps } from "@core/product/product.interface.domain";
import { useMutationSearchProductByTextSearch } from "@core/product/use-queries.hook.application";
import { format, parse } from "@formkit/tempo";

export interface IUseCreateTaxDocumentProps {
  taxDocumentDetailItems: IElectronicDocumentDetailItemProps[] | undefined;
  amountsDataList: IAmmountData[];
  totalValue: number;
  allProductByTextSearch: IProductProps[] | undefined;
  isPendingAllProductByTextSearch: boolean;
  totalDetails: ITotalDetailsProps | undefined;
  tipValue: number;
  setTipValue: Dispatch<SetStateAction<number>>;
  addNewItem: (newItemSelected: IProductProps) => void;
  searchProductByText: (productTextSearch: string) => void;
  setTaxDocumentDetailItems: (
    taxDocumentDetailItems: IElectronicDocumentDetailItemProps[] | undefined
  ) => void;
  calculateAllAmounts: () => void;
}

export const useElectronicDocumentDetail = (): IUseCreateTaxDocumentProps => {
  const [taxDocumentDetailItems, setTaxDocumentDetailItems] =
    useState<IElectronicDocumentDetailItemProps[]>();
  const [amountsDataList, setAmountsDataList] = useState<IAmmountData[]>([]);
  const [totalDetails, setTotalDetails] = useState<ITotalDetailsProps>();
  const [totalValue, setTotalValue] = useState<number>(0);
  const currentDateYYMMDD = format(new Date(), "YYYY-MM-DD", "en");
  const [tipValue, setTipValue] = useState(0);

  const {
    data: allProductByTextSearch,
    isPending: isPendingAllProductByTextSearch,
    mutate: findAllProductByTextSearch,
  } = useMutationSearchProductByTextSearch({});

  const searchProductByText = (searchProductByText: string): void => {
    findAllProductByTextSearch({
      payload: {
        productTextSearch: searchProductByText,
      },
    });
  };

  const adaptProductPropsToElectronicDocumentDetailItemProps = (
    productData: IProductProps,
    quantity: number
  ): IElectronicDocumentDetailItemProps => {
    const subtotal = productData?.value * quantity;
    const filteredAndMappedItems = productData?.productPromotion?.reduce(
      (result, promotion) => {
        const promotionEndDate = promotion?.promotion?.endDate
          ? parse(promotion?.promotion?.endDate, "YYYY-MM-DD")
          : undefined;
        const currentDate = parse(currentDateYYMMDD, "YYYY-MM-DD");
        const isvalidPromotion =
          promotion?.status === "1" &&
          promotion?.promotion?.status === "1" &&
          (promotionEndDate ? promotionEndDate < currentDate : true);
        if (isvalidPromotion) {
          result.push({
            productPromotionId: promotion.promotionId,
            promotionCode: promotion.promotion.code,
            promotionDescription: promotion.promotion.description,
            promotionPercentage: promotion.promotion.promotionPercentage,
            promotionValue: promotion.promotion.promotionValue,
            promotionType: promotion.promotion.promotionType,
          });
        }
        return result;
      },
      [] as IDiscountProps[]
    );

    let discountTotalValue = 0;
    let subtotalAux = subtotal + 0;
    filteredAndMappedItems?.forEach((productPromotion) => {
      const discountValue =
        (productPromotion?.promotionPercentage || 0) * subtotalAux;
      subtotalAux = subtotalAux - discountValue;
      discountTotalValue += discountValue;
    });
    const subtotalWithDiscount = subtotal - discountTotalValue;
    const taxValues: ITaxValueProps[] = productData?.productTax?.map((item) => {
      return {
        rate: item.tax.value,
        taxableBase: subtotalWithDiscount,
        taxCode: item.tax.code,
        taxDetailTypeCode: "DLF-CAT-VAL-TDT-EDT",
        taxTypeCode: item.tax.type.code,
        taxValue: subtotalWithDiscount * item.tax.value,
      };
    });
    const totalTaxValue = taxValues.reduce(
      (accumulator, item) => accumulator + item.taxValue,
      0
    );

    return {
      itemId: productData?.productId,
      itemCode: productData?.code || "",
      itemAuxiliaryCode: productData?.auxiliaryCode || "",
      itemDescription: productData?.description || "N/A",
      itemName: productData?.name || "N/A",
      itemUnitValue: productData?.value || 0,
      quantity: 1,
      subtotal: subtotal,
      itemDiscounts: filteredAndMappedItems,
      discountTotalValue: discountTotalValue,
      subtotalWithDiscount: subtotalWithDiscount,
      taxValues: taxValues,
      totalTaxValue: totalTaxValue,
      subtotalWithDiscountAndIVA: subtotalWithDiscount + totalTaxValue,
      itemPrice: productData?.value || 0,
    };
  };

  const addNewItem = (newItemSelected: IProductProps) => {
    const previusItem = taxDocumentDetailItems?.find(
      (item) => item.itemId === newItemSelected.productId
    );
    if (previusItem) {
      const newQuantity = (previusItem.quantity || 0) + 1;
      const newItem = adaptProductPropsToElectronicDocumentDetailItemProps(
        newItemSelected,
        newQuantity
      );
      previusItem.quantity = newQuantity;
      previusItem.subtotal = newItem.subtotal;
      previusItem.discountTotalValue = newItem.discountTotalValue;
      previusItem.subtotalWithDiscount = newItem.subtotalWithDiscount;
      previusItem.subtotalWithDiscountAndIVA =
        newItem.subtotalWithDiscountAndIVA;

      calculateAllAmounts();
    } else {
      setTaxDocumentDetailItems(
        (previusData: IElectronicDocumentDetailItemProps[] | undefined) => {
          const newItem = adaptProductPropsToElectronicDocumentDetailItemProps(
            newItemSelected,
            1
          );
          return previusData ? [...previusData, newItem] : [newItem];
        }
      );
    }
  };

  const calculateAllAmounts = () => {
    let subtotal = 0;
    let subtotalWidthDiscount = 0;
    let totalDiscount = 0;
    const taxValuesList = new Map<string, ITaxValueProps>();

    taxDocumentDetailItems?.forEach((item) => {
      const subtotalItemValue = item.subtotal;
      const subtotalItemValueWidthDiscount =
        subtotalItemValue - item.discountTotalValue;

      item.taxValues.forEach((item) => {
        if (taxValuesList.has(item.taxCode)) {
          const previusValue = taxValuesList.get(item.taxCode);
          taxValuesList.set(item.taxCode, {
            ...previusValue!,
            taxableBase: previusValue!.taxableBase + item.taxableBase,
            taxValue: previusValue!.taxValue + item.taxValue,
          });
        } else {
          taxValuesList.set(item.taxCode, {
            ...item,
          });
        }
      });
      subtotal += subtotalItemValue;
      subtotalWidthDiscount += subtotalItemValueWidthDiscount;
      totalDiscount += item.discountTotalValue;
    });

    let totalTaxtValue = 0;
    taxValuesList.forEach((item) => {
      totalTaxtValue += item.taxValue;
    });

    const subtotalTaxListArray = Array.from(
      taxValuesList,
      ([key, value]) => value
    );

    const subtotalTaxList = subtotalTaxListArray.map((item): IAmmountData => {
      return {
        description: `Subtotal ${item.taxCode.replaceAll("-", " ")}`,
        type: "money",
        value: item.taxableBase,
      };
    });
    // Array.from(
    //   taxValuesList,
    //   ([key, value]): IAmmountData => ({
    //     description: `Subtotal ${value.taxCode.replaceAll("-", " ")}`,
    //     type: "money",
    //     value: value.taxableBase,
    //   })
    // );
    // const taxListArray = Array.from(taxValuesList, ([key, value]) => value);
    const taxList = subtotalTaxListArray.map((item): IAmmountData => {
      return {
        description: `${item.taxCode.replaceAll("-", " ")}`,
        type: "money",
        value: item.taxValue,
      };
    });
    //  Array.from(
    //   taxValuesList,
    //   ([key, value]): IAmmountData => ({
    //     description: `${value.taxCode.replaceAll("-", " ")}`,
    //     type: "money",
    //     value: value.taxValue,
    //   })
    // );

    setAmountsDataList([
      {
        description: "Subtotal sin impuestos",
        type: "money",
        value: subtotal,
      },
      {
        description: "Subtotal sin impuestos con descuento",
        type: "money",
        value: subtotalWidthDiscount,
      },
      ...subtotalTaxList,
      {
        description: "Descuento total",
        type: "money",
        value: totalDiscount,
      },
      ...taxList,
      {
        isTipValue: true,
        description: "Propina",
        type: "money",
        value: tipValue,
      },
    ]);
    setTotalValue(subtotalWidthDiscount + totalTaxtValue + tipValue);

    setTotalDetails({
      subtotal,
      subtotalTaxes: subtotalTaxListArray,
      totalDiscount,
      tipValue,
      total: subtotalWidthDiscount + totalTaxtValue + tipValue,
    });
  };

  useEffect(() => {
    calculateAllAmounts();
  }, []);

  useEffect(() => {
    calculateAllAmounts();
  }, [taxDocumentDetailItems, tipValue]);

  return {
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
    calculateAllAmounts,
  };
};
