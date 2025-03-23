import { Dispatch, SetStateAction, useState } from 'react';
import { useMutationSearchClientByTextSearch } from '@core/client/use-queries.hook.application';
import { IClientValueProps } from '@core/client/client-value.interface.domain';

import { ToastMessageDefaultProps } from '@constants/default-properties/toast-default.props';
import { _globalToastRef } from '@contexts/toast.context';

export interface IUseClientTaxDocumentProps {
  allClientesByNameOrIdentification: IClientValueProps[] | undefined;
  isPendingAllClientesByNameOrIdentification: boolean;
  clientSelected: IClientValueProps | undefined;
  // useFormClientTaxDocument: UseFormReturn<IClientTaxDocumentFormDataProps>;
  // clientData: IClientValueProps | IClientTaxDocumentFormDataProps | undefined;
  isNewClient: boolean;
  setIsNewClient: Dispatch<SetStateAction<boolean>>;
  // setClientData: Dispatch<
  //   SetStateAction<IClientTaxDocumentFormDataProps | IClientValueProps | undefined>
  // >;
  // clearClienttaxDocumentForm: () => void;
  // handleSubmitClientTaxDocumentData: (e?: React.BaseSyntheticEvent) => Promise<void>;
  searchClienteByText: (searchClienteText: string) => void;
  setClientSelected: Dispatch<SetStateAction<IClientValueProps | undefined>>;
}

// export interface IClientTaxDocumentFormDataProps {
//   clientType: ICatalogValueProps | undefined;
//   saveNewClient: boolean;
//   email: string | undefined;
//   identificationType: ICatalogValueProps | undefined;
//   identification: string | undefined;
//   fullName: string | undefined;
//   phoneNumber: string | undefined;
//   address: string | undefined;
// }

// export const DefaulClientTaxDocumentFormData: IClientTaxDocumentFormDataProps = {
//   clientType: undefined,
//   saveNewClient: false,
//   email: undefined,
//   identificationType: undefined,
//   identification: undefined,
//   fullName: undefined,
//   phoneNumber: undefined,
//   address: undefined,
// };

export const useClientTaxDocument = (): IUseClientTaxDocumentProps => {
  const [clientSelected, setClientSelected] = useState<IClientValueProps>();
  // const [clientData, setClientData] = useState<
  //   IClientValueProps | IClientTaxDocumentFormDataProps
  // >();
  const [isNewClient, setIsNewClient] = useState<boolean>(false);

  // const useFormClientTaxDocument = useForm<IClientTaxDocumentFormDataProps>({
  //   resolver: zodResolver(ClientTaxDocumentFormSchema),
  //   defaultValues: DefaulClientTaxDocumentFormData,
  // });

  const {
    data: allClientesByNameOrIdentification,
    isPending: isPendingAllClientesByNameOrIdentification,
    mutate: findAllClientesByNameOrIdentification,
  } = useMutationSearchClientByTextSearch({});

  const searchClienteByText = (searchClienteByText: string): void => {
    findAllClientesByNameOrIdentification({
      payload: {
        clientTextSearch: searchClienteByText,
      },
    });
  };

  // const onSubmitBillDocumentData = async (
  //   formData: IClientTaxDocumentFormDataProps,
  // ): Promise<void> => {
  //   setClientData(formData);
  // };

  const onErrorBillDocumentData = async (): Promise<void> => {
    _globalToastRef?.current?.show({
      severity: 'error',
      summary: 'Información del cliente Incorrecta',
      detail:
        'La información ingresada del cliente no es válida, por favor revisar la información y corregir',
      life: ToastMessageDefaultProps.LIFE,
    });
  };

  // const handleSubmitClientTaxDocumentData = useFormClientTaxDocument.handleSubmit(
  //   onSubmitBillDocumentData,
  //   onErrorBillDocumentData,
  // );

  // const clearClienttaxDocumentForm = () => {
  //   useFormClientTaxDocument.reset(DefaulClientTaxDocumentFormData);
  // };

  return {
    allClientesByNameOrIdentification,
    isPendingAllClientesByNameOrIdentification,
    clientSelected,
    // useFormClientTaxDocument,
    // clientData,
    isNewClient,
    setIsNewClient,
    // setClientData,
    // clearClienttaxDocumentForm,
    // handleSubmitClientTaxDocumentData,
    searchClienteByText,
    setClientSelected,
  };
};
