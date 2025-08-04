import { Dispatch, SetStateAction, useState } from "react";
import { useMutationSearchClientByTextSearch } from "@core/client/use-queries.hook.application";
import { IClientValueProps } from "@core/client/client-value.interface.domain";
// import { ToastMessageDefaultProps } from "@constants/default-properties/toast-default.props";
// import { _globalToastRef } from "@contexts/toast.context";

export interface IUseClientElectronicDocumentProps {
  allClientesByNameOrIdentification: IClientValueProps[] | undefined;
  isPendingAllClientesByNameOrIdentification: boolean;
  clientSelected: IClientValueProps | undefined;
  isNewClient: boolean;
  setIsNewClient: Dispatch<SetStateAction<boolean>>;
  searchClienteByText: (searchClienteText: string) => void;
  setClientSelected: Dispatch<SetStateAction<IClientValueProps | undefined>>;
}

export const useClientElectronicDocument = (): IUseClientElectronicDocumentProps => {
  const [clientSelected, setClientSelected] = useState<IClientValueProps>();
  const [isNewClient, setIsNewClient] = useState<boolean>(false);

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

  // const onErrorBillDocumentData = async (): Promise<void> => {
  //   _globalToastRef?.current?.show({
  //     severity: "error",
  //     summary: "Información del cliente Incorrecta",
  //     detail:
  //       "La información ingresada del cliente no es válida, por favor revisar la información y corregir",
  //     life: ToastMessageDefaultProps.LIFE,
  //   });
  // };

  return {
    allClientesByNameOrIdentification,
    isPendingAllClientesByNameOrIdentification,
    clientSelected,
    isNewClient,
    setIsNewClient,
    searchClienteByText,
    setClientSelected,
  };
};
