import { Dispatch, SetStateAction, useState } from "react";
import { useForm, UseFormReturn } from "react-hook-form";
import { _globalToastRef } from "@contexts/toast.context";
import { IAdditionalInformationFormProps } from "../interfaces/additional-information-form.interface";

export interface IUseCreateTaxDocumentProps {
  isSavingPaymentData: boolean;
  useFormAdditionalInformation: UseFormReturn<IAdditionalInformationFormProps>;
  openAdditionalInformationForm: boolean;
  setOpenAdditionalInformationForm: Dispatch<SetStateAction<boolean>>;
  handleSubmitAdditionalInformationData: (
    e?: React.BaseSyntheticEvent
  ) => Promise<void>;
}

export const useAdditionalInformation = ({
  getAllAdditionalInformationValues,
  setAllAdditionalInformationValues,
}: {
  getAllAdditionalInformationValues: () =>
    | IAdditionalInformationFormProps[]
    | undefined;
  setAllAdditionalInformationValues: (
    data: IAdditionalInformationFormProps[] | undefined
  ) => void;
}): IUseCreateTaxDocumentProps => {
  const [openAdditionalInformationForm, setOpenAdditionalInformationForm] =
    useState(false);
  const [isSavingPaymentData, setSavingData] = useState(false);
  const useFormAdditionalInformation = useForm<IAdditionalInformationFormProps>(
    {
      defaultValues: {},
    }
  );

  const onSubmitAdditionalInformationData = async (
    formData: IAdditionalInformationFormProps
  ): Promise<void> => {
    if (!formData?.name) {
      return;
    }

    if (!formData?.value) {
      return;
    }

    setSavingData(true);
    const currentAllAdditionalInformations =
      getAllAdditionalInformationValues() || [];
    const newAdditionalInformationData =
      useFormAdditionalInformation.getValues();
    console.log({ newAdditionalInformationData });

    if (newAdditionalInformationData.index === -1) {
      setAllAdditionalInformationValues([
        ...currentAllAdditionalInformations,
        newAdditionalInformationData,
      ]);
    } else {
      const additionalInformationDataToUpdate =
        currentAllAdditionalInformations[newAdditionalInformationData.index];

      additionalInformationDataToUpdate.name =
        newAdditionalInformationData.name;
      additionalInformationDataToUpdate.value =
        newAdditionalInformationData.value;
    }
    setSavingData(false);
    setOpenAdditionalInformationForm(false);
  };

  const handleSubmitAdditionalInformationData =
    useFormAdditionalInformation.handleSubmit(
      onSubmitAdditionalInformationData
    );

  return {
    isSavingPaymentData,
    useFormAdditionalInformation,
    openAdditionalInformationForm,
    setOpenAdditionalInformationForm,
    handleSubmitAdditionalInformationData,
  };
};
