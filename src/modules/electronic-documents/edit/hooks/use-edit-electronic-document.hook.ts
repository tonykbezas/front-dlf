import { IElectronicDocumentProps } from "@core/electronic-documents/electronic-documents.interface.domain";
import { useQueryFindElectronicDocumentsById } from "@core/electronic-documents/use-queries.hook.application";
import { IEmissionPointProps } from "@core/emission-point/emission-point.interface.domain";
import { IEstablishmentProps } from "@core/establishment/establishment.interface.domain";
import { ITransmitterProps } from "@core/transmitter/transmitter.interface.domain";
import { IElectronicDocumentFormDataProps } from "@modules/electronic-documents/create/interfaces/electronic-document-form.interface";
import { useEffect, useMemo, useState } from "react";
import { useForm, UseFormReturn } from "react-hook-form";
import { useParams } from "react-router";

export const useEditElectronicDocument = ({
  allTransmittersByUserId,
  allEmissionPointsByEstablishmentId,
  allEstablishmentsByTransmitterId,
}: {
  allTransmittersByUserId?: ITransmitterProps[];
  allEstablishmentsByTransmitterId?: IEstablishmentProps[];
  allEmissionPointsByEstablishmentId?: IEmissionPointProps[];
}) => {
  const params = useParams<{ id: string }>();
  const [loadingUpdateForm, setLoadingUpdateForm] = useState(true);
  const useFormElectronicDocument = useForm<IElectronicDocumentFormDataProps>();

  const {
    data: electronicDocumentData,
    isPending: isPendingElectronicDocumentData,
  } = useQueryFindElectronicDocumentsById({
    queryKey: "getElectronicDocumentsByIdQuery",
    payload: {
      id: params?.id,
    },
  });

  const setElectronicDocumentFormData = (
    _electronicDocumentData: IElectronicDocumentProps,
    _allTransmittersByUserId: ITransmitterProps[]
    // _allEstablishmentsByTransmitterId: IEstablishmentProps[],
    // _allEmissionPointsByEstablishmentId: IEmissionPointProps[]
  ) => {
    // const establishmentData = _allEstablishmentsByTransmitterId?.find(
    //   (item) => {
    //     return (
    //       item.establishmentId ===
    //       _electronicDocumentData?.tributaryInformation?.establishmentId
    //     );
    //   }
    // );
    // const emissionPointData = _allEmissionPointsByEstablishmentId?.find(
    //   (item) => {
    //     return (
    //       item.emissionPointId ===
    //       _electronicDocumentData?.tributaryInformation?.emissionPointId
    //     );
    //   }
    // );

    useFormElectronicDocument.reset({
      electronicDocumentTypeCode:
        _electronicDocumentData?.tributaryInformation?.documentCodeCode,
      transmitter: undefined,
      // establishment: establishmentData,
      // emissionPoint: emissionPointData,
    });
  };

  const setTransmitterData = (
    _electronicDocumentData: IElectronicDocumentProps,
    _allTransmittersByUserId: ITransmitterProps[]
  ) => {
    const transmitterData = _allTransmittersByUserId?.find((item) => {
      return (
        item.transmitterId ===
        _electronicDocumentData?.tributaryInformation?.transmitterId
      );
    });
    
    useFormElectronicDocument.setValue("transmitter", transmitterData, {
      shouldDirty: true,
      shouldTouch: true,
    });

    
  };

  const setEstablishmentData = (
    _electronicDocumentData: IElectronicDocumentProps,
    _allEstablishmentsByTransmitterId: IEstablishmentProps[]
  ) => {
    const establishmentData = _allEstablishmentsByTransmitterId?.find(
      (item) => {
        return (
          item.establishmentId ===
          _electronicDocumentData?.tributaryInformation?.establishmentId
        );
      }
    );
    useFormElectronicDocument.setValue(
      "establishment",
      establishmentData
      // 'emissionPoint', emissionPointData,
    );
  };

  const setEmissionPointData = (
    _electronicDocumentData: IElectronicDocumentProps,
    _allEmissionPointsByEstablishmentId: IEmissionPointProps[]
  ) => {
    const emissionPointData = _allEmissionPointsByEstablishmentId?.find(
      (item) => {
        return (
          item.emissionPointId ===
          _electronicDocumentData?.tributaryInformation?.emissionPointId
        );
      }
    );

    useFormElectronicDocument.setValue("emissionPoint", emissionPointData);
  };

  const isLoading = useMemo(() => {
    return isPendingElectronicDocumentData || loadingUpdateForm;
  }, [isPendingElectronicDocumentData, loadingUpdateForm]);

  useEffect(() => {
    if (
      electronicDocumentData &&
      allTransmittersByUserId
      // allEmissionPointsByEstablishmentId &&
      // allEstablishmentsByTransmitterId
    ) {
      setElectronicDocumentFormData(
        electronicDocumentData,
        allTransmittersByUserId
        // allEstablishmentsByTransmitterId,
        // allEmissionPointsByEstablishmentId
      );
      setLoadingUpdateForm(false);
    }
  }, [
    electronicDocumentData,
    allTransmittersByUserId,
    // allEmissionPointsByEstablishmentId,
    // allEstablishmentsByTransmitterId,
  ]);

  useEffect(() => {
    console.log({ allEstablishmentsByTransmitterId });
    if (electronicDocumentData && allEstablishmentsByTransmitterId) {
      setEstablishmentData(
        electronicDocumentData,
        allEstablishmentsByTransmitterId
      );
      setLoadingUpdateForm(false);
    }
  }, [electronicDocumentData, allEstablishmentsByTransmitterId]);

  useEffect(() => {
    if (electronicDocumentData && allEmissionPointsByEstablishmentId) {
      setEmissionPointData(
        electronicDocumentData,
        allEmissionPointsByEstablishmentId
      );
      setLoadingUpdateForm(false);
    }
  }, [electronicDocumentData, allEmissionPointsByEstablishmentId]);

  return {
    electronicDocumentData,
    isLoading,
    useFormElectronicDocument:
      useFormElectronicDocument as UseFormReturn<IElectronicDocumentFormDataProps>,
  };
};
