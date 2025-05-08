import { Dispatch, SetStateAction, useState } from "react";
import { useForm, UseFormReturn } from "react-hook-form";
import { _globalToastRef } from "@contexts/toast.context";
import { IAdditionalItemDetailFormProps } from "../interfaces/additional-item-detail-form.interface";

export interface IUseCreateTaxDocumentProps {
  isSavingPaymentData: boolean;
  useFormAdditionalItemDetail: UseFormReturn<IAdditionalItemDetailFormProps>;
  openAdditionalItemDetailForm: boolean;
  setOpenAdditionalItemDetailForm: Dispatch<SetStateAction<boolean>>;
  handleSubmitAdditionalItemDetailData: (
    e?: React.BaseSyntheticEvent
  ) => Promise<void>;
  deleteAdditionalItemDetailData: (index: number) => void
}

export const useAdditionalItemDetail = ({
  getAllAdditionalItemDetailValues,
  setAllAdditionalItemDetailValues,
}: {
  getAllAdditionalItemDetailValues: () =>
    | IAdditionalItemDetailFormProps[]
    | undefined;
  setAllAdditionalItemDetailValues: (
    data: IAdditionalItemDetailFormProps[] | undefined
  ) => void;
}): IUseCreateTaxDocumentProps => {
  const [
    openAdditionalItemDetailForm,
    setOpenAdditionalItemDetailForm,
  ] = useState(false);
  const [isSavingPaymentData, setSavingData] = useState(false);
  const useFormAdditionalItemDetail =
    useForm<IAdditionalItemDetailFormProps>({
      defaultValues: {},
    });

  const onSubmitAdditionalItemDetailData = async (
    formData: IAdditionalItemDetailFormProps
  ): Promise<void> => {
    if (!formData?.name) {
      return;
    }

    if (!formData?.value) {
      return;
    }

    setSavingData(true);
    const currentAllAdditionalItemDetails =
      getAllAdditionalItemDetailValues() || [];
    const newAdditionalItemDetailData =
      useFormAdditionalItemDetail.getValues();
    console.log({ newAdditionalItemDetailData });

    if (newAdditionalItemDetailData.index === -1) {
      setAllAdditionalItemDetailValues([
        ...currentAllAdditionalItemDetails,
        newAdditionalItemDetailData,
      ]);
    } else {
      const additionalItemDescriptionDataToUpdate =
        currentAllAdditionalItemDetails[
          newAdditionalItemDetailData.index
        ];

      additionalItemDescriptionDataToUpdate.name =
        newAdditionalItemDetailData.name;
      additionalItemDescriptionDataToUpdate.value =
        newAdditionalItemDetailData.value;
    }
    setSavingData(false);
    setOpenAdditionalItemDetailForm(false);
  };

  const handleSubmitAdditionalItemDetailData =
    useFormAdditionalItemDetail.handleSubmit(
      onSubmitAdditionalItemDetailData
    );

  const deleteAdditionalItemDetailData = (index: number) => {
    const currentAdditionalItems =
      getAllAdditionalItemDetailValues() || [];
    const newAdditionalItems = [...currentAdditionalItems];
    newAdditionalItems.splice(index, 1);
    setAllAdditionalItemDetailValues(newAdditionalItems.length > 1 ? newAdditionalItems : undefined);
  };

  return {
    isSavingPaymentData,
    useFormAdditionalItemDetail,
    openAdditionalItemDetailForm,
    setOpenAdditionalItemDetailForm,
    handleSubmitAdditionalItemDetailData,
    deleteAdditionalItemDetailData,
  };
};
