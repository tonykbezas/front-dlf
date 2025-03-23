import {
  IEmissionPointFilterDataProps,
  IEmissionPointProps,
} from '@core/emission-point/emission-point.interface.domain';
import {
  useMutationActiveEmissionPoint,
  useMutationDeleteEmissionPoint,
  useMutationFindEmissionPointsWithPaginationByFilterData,
} from '@core/emission-point/use-queries.hook.application';
import { IEstablishmentProps } from '@core/establishment/establishment.interface.domain';
import { useQueryGetAllEstablishmentsByTransmitterId } from '@core/establishment/use-queries.hook.application';
import { IHttpResponse, IPaginatedDataProps, IQueryHookProps } from '@interfaces/global.interface';
import { UseMutateAsyncFunction } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useForm, UseFormReturn } from 'react-hook-form';

export interface IEmissionPointSearchProps {
  emissionPointsPaginated: IPaginatedDataProps<IEmissionPointProps[]> | undefined;
  isPendingEmissionPointsPaginated: boolean;
  isPendingDeleteEmissionPoint: boolean;
  useFormFilterEmissionPoints: UseFormReturn<IEmissionPointFilterDataProps>;
  allEstablishments: IEstablishmentProps[] | undefined;
  isPendingActiveEmissionPoint: boolean;
  isPendingAllEstablishments: boolean;
  onSubmitFilterEmissionPoints: (page?: number) => Promise<void>;
  onCleanFilterEmissionPoints: () => Promise<void>;
  mutateDeleteEmissionPoint: UseMutateAsyncFunction<
    IHttpResponse,
    Error,
    IQueryHookProps<{ id: string }>,
    unknown
  >;
  mutateActiveEmissionPoint: UseMutateAsyncFunction<
    IHttpResponse,
    Error,
    IQueryHookProps<{ id: string }>,
    unknown
  >;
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

  const { data: allEstablishments, isPending: isPendingAllEstablishments } =
    useQueryGetAllEstablishmentsByTransmitterId({
      payload: { transmitterId: '6' },
      serviceOptions: { showAlertMessage: false },
    });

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

  // const { data: allEmissionPoints, isPending: isPendingAllEmissionPoints } =
  //   useQueryGetAllEmissionPoints({});

  const { mutateAsync: mutateDeleteEmissionPoint, isPending: isPendingDeleteEmissionPoint } =
    useMutationDeleteEmissionPoint({});

  const { mutateAsync: mutateActiveEmissionPoint, isPending: isPendingActiveEmissionPoint } =
    useMutationActiveEmissionPoint({});

  return {
    emissionPointsPaginated,
    isPendingEmissionPointsPaginated,
    useFormFilterEmissionPoints,
    allEstablishments,
    isPendingAllEstablishments,
    isPendingActiveEmissionPoint,
    isPendingDeleteEmissionPoint,
    onSubmitFilterEmissionPoints,
    onCleanFilterEmissionPoints,
    mutateActiveEmissionPoint,
    mutateDeleteEmissionPoint,
  };
};
