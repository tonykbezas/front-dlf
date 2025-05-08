import { Dispatch, SetStateAction, useMemo, useState } from "react";
import { useForm, UseFormReturn } from "react-hook-form";
import { useQueryGetCatalogueByCode } from "@core/catalog-value/use-queries.hook.application";
import { zodResolver } from "@hookform/resolvers/zod";
import { CatalogTypeCodes } from "@constants/catalogs-type/catalogs-type.constant";
import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import { _globalToastRef } from "@contexts/toast.context";
import { IPaymentMethodFormProps } from "../interfaces/payment-method-form.interface";
import { IPaymentMethodProps } from "@core/electronic-documents/electronic-documents.interface.domain";

export interface IUseCreateTaxDocumentProps {
  isLoading: boolean;
  isSavingPaymentData: boolean;
  useFormPaymentMethod: UseFormReturn<IPaymentMethodFormProps>;
  openPaymentMethodForm: boolean;
  allPaymentMethodTypes: ICatalogValueProps[] | undefined;
  allTimeUnitTypes: ICatalogValueProps[] | undefined;
  setOpenPaymentMethodForm: Dispatch<SetStateAction<boolean>>;
  handleSubmitPaymentMethodData: (
    e?: React.BaseSyntheticEvent
  ) => Promise<void>;
}

export const usePaymentMethod = ({
  getAllPaymentMethodValues,
  setAllPaymentMethodValues,
}: {
  getAllPaymentMethodValues: () => IPaymentMethodFormProps[] | undefined;
  setAllPaymentMethodValues: (
    data: IPaymentMethodFormProps[] | undefined
  ) => void;
}): IUseCreateTaxDocumentProps => {
  const [openPaymentMethodForm, setOpenPaymentMethodForm] = useState(false);
  const [isSavingPaymentData, setSavingData] = useState(false);
  const useFormPaymentMethod = useForm<IPaymentMethodFormProps>({
    defaultValues: {},
  });

  const {
    data: allPaymentMethodTypes,
    isPending: isPendingAllPaymentMethodTypes,
  } = useQueryGetCatalogueByCode({
    payload: { catalogTypeCode: CatalogTypeCodes.PAYMENT_METHODS_CODE },
  });

  const { data: allTimeUnitTypes, isPending: isPendingAllTimeUnitTypes } =
    useQueryGetCatalogueByCode({
      payload: { catalogTypeCode: CatalogTypeCodes.PAYMENT_METHODS_CODE },
    });

  const onSubmitPaymentMethodData = async (
    formData: IPaymentMethodFormProps
  ): Promise<void> => {
    if (!formData?.paymentMethodType) {
      return;
    }

    if (!formData?.paymentValue) {
      return;
    }

    setSavingData(true);
    const currentAllPaymentMethods = getAllPaymentMethodValues() || [];
    const newPaymentMethodData = useFormPaymentMethod.getValues();
    console.log({ newPaymentMethodData });

    if (newPaymentMethodData.index === -1) {
      setAllPaymentMethodValues([
        ...currentAllPaymentMethods,
        newPaymentMethodData,
      ]);
    } else {
      const paymentMethodDataToUpdate =
        currentAllPaymentMethods[newPaymentMethodData.index];

      paymentMethodDataToUpdate.paymentMethodType =
        newPaymentMethodData.paymentMethodType;
      paymentMethodDataToUpdate.paymentValue =
        newPaymentMethodData.paymentValue;
      paymentMethodDataToUpdate.paymentTerm =
        newPaymentMethodData.paymentTerm || undefined;
      paymentMethodDataToUpdate.timeUnitType =
        newPaymentMethodData.timeUnitType || undefined;
    }
    setSavingData(false);
    setOpenPaymentMethodForm(false);
  };

  const handleSubmitPaymentMethodData = useFormPaymentMethod.handleSubmit(
    onSubmitPaymentMethodData
  );

  const isLoading = useMemo(() => {
    return isPendingAllPaymentMethodTypes || isPendingAllTimeUnitTypes;
  }, [isPendingAllPaymentMethodTypes, isPendingAllTimeUnitTypes]);

  return {
    isLoading,
    isSavingPaymentData,
    useFormPaymentMethod,
    allPaymentMethodTypes,
    allTimeUnitTypes,
    openPaymentMethodForm,
    setOpenPaymentMethodForm,
    handleSubmitPaymentMethodData,
  };
};
