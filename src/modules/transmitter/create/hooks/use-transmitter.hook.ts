import { CatalogTypeCodes } from '@constants/catalogs-type/catalogs-type.constant';
import { useQueryGetCatalogueByCode } from '@core/catalog-value/use-queries.hook.application';
import { ITransmitterPayload } from '@core/transmitter/transmitter.interface.domain';
import { useMutationSaveTransmitter } from '@core/transmitter/use-queries.hook.application';
import { IHttpResponse } from '@interfaces/global.interface';
import { UseMutateFunction } from '@tanstack/react-query';
import { useForm, UseFormReturn } from 'react-hook-form';

export interface ITransmiterSaveProps {
  mutateSaveTransmitter: UseMutateFunction<IHttpResponse, Error, any, unknown>;
  useFormTransmitter: UseFormReturn<ITransmitterPayload>;
  isPendingSaveTransmitter: boolean;
  transmitterTypes:any;
  isPendingTransmitterTypes:boolean;
  transmitterTaxRegimeTypes:any;
  isPendingTransmitterTaxRegimeTypes:boolean;
}

export const useTransmitter = (): ITransmiterSaveProps => {
  const useFormTransmitter = useForm<ITransmitterPayload>();
  const { mutate: mutateSaveTransmitter, isPending: isPendingSaveTransmitter } = useMutationSaveTransmitter({});


  const {
    data: transmitterTypes,
    isPending: isPendingTransmitterTypes,
  } = useQueryGetCatalogueByCode({
    payload: { catalogTypeCode: CatalogTypeCodes.TRANSMITTER_TYPES },
  });

  const {
    data: transmitterTaxRegimeTypes,
    isPending: isPendingTransmitterTaxRegimeTypes,
  } = useQueryGetCatalogueByCode({
    payload: { catalogTypeCode: CatalogTypeCodes.TRANSMITTER_TAX_REGIME_TYPES },
  });

  return {
    mutateSaveTransmitter,
    useFormTransmitter,
    isPendingSaveTransmitter,
    transmitterTypes,
    isPendingTransmitterTypes,
    transmitterTaxRegimeTypes,
    isPendingTransmitterTaxRegimeTypes
  };
};

