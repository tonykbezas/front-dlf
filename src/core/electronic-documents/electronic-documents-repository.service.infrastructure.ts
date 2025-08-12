import AxiosAdapterService from "@core/axios-adapter/axios-adapter.service";
import {
  IFilterPaginationDataProps,
  IHttpResponse,
  IPaginatedDataProps,
  IPagination,
} from "@interfaces/global.interface";
import { IAxiosOptionsProps } from "@core/axios-adapter/axios.interfaces";
import {
  IElectronicDocumentFilterDataPayloadProps,
  IElectronicDocumentPayload,
  IElectronicDocumentProps,
  IElectronicDocumentsRepositoryProps,
  ISriAuthorizationResponseProps,
  ISriValidationResponseProps,
} from "./electronic-documents.interface.domain";

export const AxiosElectronicDocumentsRepository: IElectronicDocumentsRepositoryProps = class {
  static readonly _API = "/deleyf/api/v1/electronic-document";

  static async findAll(
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IElectronicDocumentProps[]> {
    try {
      const response = await AxiosAdapterService.getWithQueryParams({
        queryProps: { endpoint: this._API },
        serviceProps: {
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async findById(
    taxId: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IElectronicDocumentProps> {
    try {
      const response = await AxiosAdapterService.getWithQueryParams({
        queryProps: { endpoint: `${this._API}/${taxId}` },
        serviceProps: {
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async findByCode(
    catalogCode: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IElectronicDocumentProps> {
    try {
      const response = await AxiosAdapterService.getWithQueryParams({
        queryProps: { endpoint: `${this._API}/code/${catalogCode}` },
        serviceProps: {
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async findWithPaginationByFilterData(
    {
      filterData,
      paginationData,
    }: IFilterPaginationDataProps<IElectronicDocumentFilterDataPayloadProps>,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IPaginatedDataProps<IElectronicDocumentProps[]>> {
    try {
      const response = await AxiosAdapterService.postWithQueryParamsAndPayload<
        IElectronicDocumentFilterDataPayloadProps,
        IPagination
      >({
        queryProps: {
          endpoint: `${this._API}/page`,
          queryParams: {
            page: paginationData?.page || 1,
            limit: paginationData?.limit || 10,
          },
        },
        serviceProps: {
          payload: filterData,
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async save(
    tax: IElectronicDocumentPayload,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<ISriValidationResponseProps | ISriAuthorizationResponseProps> {
    try {
      const response = await AxiosAdapterService.postWithQueryParamsAndPayload({
        queryProps: { endpoint: `${this._API}` },
        serviceProps: {
          payload: tax,
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }
};
