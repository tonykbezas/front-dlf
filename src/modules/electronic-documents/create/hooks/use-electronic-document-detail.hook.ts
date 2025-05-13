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
    // const ivaCatalog = productData?.productTax?.find(
    //   (item) => item?.tax?.type?.code === TaxTypeCode.IVA
    // );
    // const iceCatalog = productData?.productTax?.find(
    //   (item) => item?.tax?.type?.code === TaxTypeCode.IVA
    // );
    // const irbpnrCatalog = productData?.productTax?.find(
    //   (item) => item?.tax?.type?.code === TaxTypeCode.IVA
    // );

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
    // let subtotalZeroPercent = 0;
    // let subtotalIVA12 = 0;
    // let subtotalIVA15 = 0;
    // let subtotalNotSubjectIVA = 0;
    // let subtotalIVAExempt = 0;
    // let iva12Value = 0;
    // let iva15Value = 0;
    // let iceValue = 0;
    // let irbpnrValue = 0;
    // let showIVA15 = true;
    // let showIVA12 = false;

    // let tipValue = 0;

    const ivaValuesList: IAmmountData[] = [];
    const subtotalIVAValuesList: IAmmountData[] = [];
    const taxValuesList = new Map<string, ITaxValueProps>();

    taxDocumentDetailItems?.forEach((item) => {
      const subtotalItemValue = item.subtotal;
      // const itemDiscount = subtotalItemValue - item.discountTotalValue;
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

      // const itemICEValue =
      //   subtotalItemValueWidthDiscount * (item?.iceCatalog?.value || 0);
      // const itemIRBPNRValue =
      //   subtotalItemValueWidthDiscount * (item?.irbpnrCatalog?.value || 0);

      subtotal += subtotalItemValue;
      subtotalWidthDiscount += subtotalItemValueWidthDiscount;
      totalDiscount += item.discountTotalValue;

      // iceValue += itemICEValue;
      // irbpnrValue += itemIRBPNRValue;

      // if (item?.ivaTaxCatalog?.code === "IVA-0")
      //   subtotalZeroPercent += subtotalItemValueWidthDiscount;
      // if (item?.ivaTaxCatalog?.code === "IVA-15") {
      //   showIVA15 = true;
      //   subtotalIVA15 += subtotalItemValueWidthDiscount;
      //   iva15Value +=
      //     subtotalItemValueWidthDiscount * Number(item?.ivaTaxCatalog?.value);
      // }
      // if (item?.ivaTaxCatalog?.code === "IVA-12") {
      //   showIVA12 = true;
      //   subtotalIVA12 += subtotalItemValueWidthDiscount;
      //   iva12Value +=
      //     subtotalItemValueWidthDiscount * Number(item?.ivaTaxCatalog?.value);
      // }
      // if (item?.ivaTaxCatalog?.code === "IVA-NOI")
      //   subtotalNotSubjectIVA += subtotalItemValueWidthDiscount;
      // if (item?.ivaTaxCatalog?.code === "IVA-EXI")
      //   subtotalIVAExempt += subtotalItemValueWidthDiscount;
    });

    let totalTaxtValue = 0;
    taxValuesList.forEach((item) => {
      totalTaxtValue += item.taxValue; // Sumar la propiedad 'valor' de cada objeto
    });

    const subtotalTaxList = Array.from(
      taxValuesList,
      ([key, value]): IAmmountData => ({
        description: `Subtotal ${value.taxCode.replaceAll("-", " ")}`,
        type: "money",
        value: value.taxableBase,
      })
    );

    const taxList = Array.from(
      taxValuesList,
      ([key, value]): IAmmountData => ({
        description: `${value.taxCode.replaceAll("-", " ")}`,
        type: "money",
        value: value.taxValue,
      })
    );
    // const taxList = taxValuesList.forEach((item) => {
    //   return {
    //     description: `Subtotal ${}`,
    //     type: "money",
    //     value: subtotalIVA12,
    //   };
    // });

    // if (showIVA12) {
    //   subtotalIVAValuesList.push({
    //     description: "Subtotal 12%",
    //     type: "money",
    //     value: subtotalIVA12,
    //   });
    //   ivaValuesList.push({
    //     description: "IVA 12%",
    //     type: "money",
    //     value: iva12Value,
    //   });
    // }

    // if (showIVA15) {
    //   subtotalIVAValuesList.push({
    //     description: "Subtotal 15%",
    //     type: "money",
    //     value: subtotalIVA15,
    //   });
    //   ivaValuesList.push({
    //     description: "IVA 15%",
    //     type: "money",
    //     value: iva15Value,
    //   });
    // }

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
      // {
      //   description: "Subtotal 0%",
      //   type: "money",
      //   value: subtotalZeroPercent,
      // },
      // ...subtotalIVAValuesList,
      // {
      //   description: "Subtotal no objeto de IVA",
      //   type: "money",
      //   value: subtotalNotSubjectIVA,
      // },
      // {
      //   description: "Subtotal excento de IVA",
      //   type: "money",
      //   value: subtotalIVAExempt,
      // },
      ...subtotalTaxList,
      {
        description: "Descuento total",
        type: "money",
        value: totalDiscount,
      },
      ...taxList,
      // {
      //   description: "Valor ICE",
      //   type: "money",
      //   value: iceValue,
      // },
      // ...ivaValuesList,
      // {
      //   description: 'IVA 12%',
      //   type: 'money',
      //   value: iva12Value,
      // },
      // {
      //   description: "Valor IRBPNR",
      //   type: "money",
      //   value: irbpnrValue,
      // },
      {
        isTipValue: true,
        description: "Propina",
        type: "money",
        value: tipValue,
      },
      // {
      //   description: 'Total',
      //   type: 'money',
      //   value: totalValue,
      // },
    ]);
    setTotalValue(
      subtotalWidthDiscount +
        totalTaxtValue +
        // + iceValue + iva12Value + iva15Value + irbpnrValue
        tipValue
    );

    setTotalDetails({
      subtotal,
      // subtotalZeroPercent,
      // subtotalIVA12,
      // subtotalIVA15,
      // subtotalNotSubjectIVA,
      // subtotalIVAExempt,
      totalDiscount,
      // iva12Value,
      // iva15Value,
      // iceValue,
      // irbpnrValue,
      tipValue,
      total:
        subtotalWidthDiscount +
        totalTaxtValue +
        //  + iceValue + iva12Value + iva15Value + irbpnrValue
        tipValue,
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
