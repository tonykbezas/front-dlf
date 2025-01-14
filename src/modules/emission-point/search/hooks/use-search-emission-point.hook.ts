import {
  IEmissionPointFilterDataProps,
  IEmissionPointProps,
} from '@core/emission-point/emissionpoint.interface.domain';
import {
  useMutationActiveEmissionPoint,
  useMutationDeleteEmissionPoint,
  useMutationFindEmissionPointsWithPaginationByFilterData,
  useQueryGetAllEmissionPoints,
} from '@core/emission-point/use-queries.hook.application';
import { IHttpResponse, IPaginatedDataProps, IQueryHookProps } from '@interfaces/global.interface';
import { UseMutateAsyncFunction } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useForm, UseFormReturn } from 'react-hook-form';

export interface IEmissionPointSearchProps {
  emissionPointsPaginated: IPaginatedDataProps<IEmissionPointProps[]> | undefined;
  isPendingEmissionPointsPaginated: boolean;
  onSubmitFilterEmissionPoints: (page?: number) => Promise<void>;
  useFormFilterEmissionPoints: UseFormReturn<IEmissionPointFilterDataProps>;
  onCleanFilterEmissionPoints: () => Promise<void>;
  allEmissionPoints: IEmissionPointProps[] | undefined;
  isPendingAllEmissionPoints: boolean;
  mutateDeleteEmissionPoint: UseMutateAsyncFunction<
    IHttpResponse,
    Error,
    IQueryHookProps<{ id: string }>,
    unknown
  >;
  isPendingDeleteEmissionPoint: boolean;
  mutateActiveEmissionPoint: UseMutateAsyncFunction<
    IHttpResponse,
    Error,
    IQueryHookProps<{ id: string }>,
    unknown
  >;
  isPendingActiveEmissionPoint: boolean;
}

export const useEmissionPoints = (): IEmissionPointSearchProps => {
  const useFormFilterEmissionPoints = useForm<IEmissionPointFilterDataProps>({
    defaultValues: { status: '1' },
  });
  const {
    data: emissionPointsPaginated,
    isPending: isPendingEmissionPointsPaginated,
    mutateAsync: mutateEmissionPointsPaginated,
  } = useMutationFindEmissionPointsWithPaginationByFilterData({});

  // const getEmissionPointsPaginated = async (): Promise<void> => {
  //   await mutateEmissionPointsPaginated({});
  // };

  useEffect(() => {
    onSubmitFilterEmissionPoints(0);
  }, []);

  const onSubmitFilterEmissionPoints = async (page?: number): Promise<void> => {
    const formData: IEmissionPointFilterDataProps = useFormFilterEmissionPoints.getValues();
    await mutateEmissionPointsPaginated({
      payload: {
        filterData: formData,
        paginationData: { page: page || 1 },
      },
      serviceOptions: {
        showAlertMessage: true,
      },
    });
  };

  const onCleanFilterEmissionPoints = async (): Promise<void> => {
    useFormFilterEmissionPoints.reset();
    // await mutateEmissionPointsPaginated({});
  };

  const { data: allEmissionPoints, isPending: isPendingAllEmissionPoints } =
    useQueryGetAllEmissionPoints({});

  const { mutateAsync: mutateDeleteEmissionPoint, isPending: isPendingDeleteEmissionPoint } =
    useMutationDeleteEmissionPoint({});

  const { mutateAsync: mutateActiveEmissionPoint, isPending: isPendingActiveEmissionPoint } =
    useMutationActiveEmissionPoint({});

  return {
    emissionPointsPaginated,
    isPendingEmissionPointsPaginated,
    onSubmitFilterEmissionPoints,
    useFormFilterEmissionPoints,
    onCleanFilterEmissionPoints,
    allEmissionPoints,
    isPendingAllEmissionPoints,
    mutateDeleteEmissionPoint,
    isPendingDeleteEmissionPoint,
    mutateActiveEmissionPoint,
    isPendingActiveEmissionPoint,
  };
};
