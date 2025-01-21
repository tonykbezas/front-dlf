import { useQueryGetAllClients } from '@core/client/use-queries.hook.application';
import { useMutationSaveClientValue } from '@core/client/use-queries.hook.application';
import { useForm } from 'react-hook-form';

export const useClient = (): any => {
  const { data: allClientType, isPending: isPendingAllClientsType } = useQueryGetAllClients({
    serviceOptions: { showAlertMessage: false },
  });
  const useFormClient = useForm<any>({ defaultValues: { transmitterId: 6 } }); //ELIMINAR
  const { mutate: mutateSaveClient, isPending: isPendingSaveClient } = useMutationSaveClientValue(
    {},
  );
  return {
    mutateSaveClient,
    isPendingSaveClient,
    useFormClient,
    allClientType,
    isPendingAllClientsType,
  };
};