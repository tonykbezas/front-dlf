import { ITransmitterFilterDataProps, ITransmitterProps } from '@core/transmitter/transmitter.interface.domain';
import { useMutationFindTransmitterWithPaginationByFilterData, useQueryGetAllTransmitter } from '@core/transmitter/use-queries.hook.application';
import { IPaginatedDataProps } from '@interfaces/global.interface';
import { useEffect } from 'react';
import { useForm, UseFormReturn } from 'react-hook-form';

export interface ITransmitterSearchProps {
  transmitterPaginated: IPaginatedDataProps<ITransmitterProps[]> | undefined;
  isPendingTransmitterPaginated: boolean;
  onSubmitFilterTransmitter: (page?: number) => Promise<void>;
  useFormFilterTransmitter: UseFormReturn<ITransmitterFilterDataProps>;
  onCleanFilterTransmitter: () => Promise<void>;
  allTransmitter: ITransmitterProps[] | undefined;
  isPendingAllTransmitter: boolean;
}

export const useTransmitter = (): ITransmitterSearchProps => {
  const useFormFilterTransmitter = useForm<ITransmitterFilterDataProps>();
  const {
    data: transmitterPaginated,
    isPending: isPendingTransmitterPaginated,
    mutateAsync: mutateTransmitterPaginated,
  } = useMutationFindTransmitterWithPaginationByFilterData({});

  const getTransmitterPaginated = async (): Promise<void> => {
    await mutateTransmitterPaginated({});
  };

  useEffect(() => {
    getTransmitterPaginated();
  }, []);

  const onSubmitFilterTransmitter = async (page?: number): Promise<void> => {
    const formData: ITransmitterFilterDataProps = useFormFilterTransmitter.getValues();
    await mutateTransmitterPaginated({
      payload: {
        filterData: formData,
        paginationData: { page: page || 1 },
      },
      serviceOptions: {
        showAlertMessage: true,
      },
    });
  };

  const onCleanFilterTransmitter = async (): Promise<void> => {
    useFormFilterTransmitter.reset();
  };

  const { data: allTransmitter, isPending: isPendingAllTransmitter } =
    useQueryGetAllTransmitter({});

  return {
    transmitterPaginated,
    isPendingTransmitterPaginated,
    onSubmitFilterTransmitter,
    useFormFilterTransmitter,
    onCleanFilterTransmitter,
    allTransmitter,
    isPendingAllTransmitter,
  };
};
