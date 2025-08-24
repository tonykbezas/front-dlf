import _axios from "./axios-config/axios-instance";
import { IHttpResponse } from "@interfaces/global.interface";
import { showMessageAxiosNotification } from "./axios-config/response.interceptor";
import {
  IAxiosQueryProps,
  IQueryProps,
  IShowCustomMessage,
} from "./axios.interfaces";
import { _globalToastRef } from "@contexts/toast.context";
import { ToastMessageDefaultProps } from "@constants/default-properties/toast-default.props";
import { StorageService } from "@core/storage/storage-repository.service.infrastructure";

class AxiosAdapterService {
  static generateEndpointURL<IQueryParamsProps>({
    endpoint,
    queryParams,
  }: IQueryProps<IQueryParamsProps>) {
    const config = {
      url: endpoint,
      params: queryParams,
    };
    return queryParams ? _axios.getUri(config) : endpoint;
  }

  static async validateShowAlertMessage({
    showAlerMessage,
    successResponse,
    errorResponse,
    customMessage,
  }: {
    showAlerMessage?: boolean;
    successResponse?: IHttpResponse;
    errorResponse?: IHttpResponse;
    customMessage?: IShowCustomMessage;
  }) {
    const userId = await StorageService.getItem("id");
    const refreshToken = await StorageService.getItem<string>("1");
    const accessToken = await StorageService.getItem<string>("0");

    if (showAlerMessage && userId && refreshToken && accessToken) {
      if (customMessage) {
        _globalToastRef?.current?.show({
          ...customMessage,
          severity: customMessage.severity,
          summary: customMessage.summary,
          detail: customMessage.detail,
          life: ToastMessageDefaultProps.LIFE,
        });
        return;
      }
      successResponse &&
        showMessageAxiosNotification({
          axiosResponseData: successResponse,
          severityMessage: "success",
          summaryDescription: "Éxito",
        });
      errorResponse &&
        showMessageAxiosNotification({
          axiosResponseData: errorResponse,
          severityMessage: "error",
          summaryDescription: "Error",
        });
    }
  }

  static async getWithQueryParams<IPayloadProps, IQueryParamsProps>({
    queryProps,
    serviceProps,
  }: IAxiosQueryProps<IQueryParamsProps, IPayloadProps>) {
    try {
      const endpointFullURL =
        this.generateEndpointURL<IQueryParamsProps>(queryProps);
      const response = await _axios.get(endpointFullURL);
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        successResponse: response?.data,
        customMessage: serviceProps?.options?.customMessage,
      });
      return response?.data;
    } catch (error: any) {
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        errorResponse: error?.response?.data,
        customMessage: serviceProps?.options?.customMessage,
      });
      throw error?.response?.data;
    }
  }

  static async postWithQueryParamsAndPayload<IPayloadProps, IQueryParamsProps>({
    queryProps,
    serviceProps,
  }: IAxiosQueryProps<IQueryParamsProps, IPayloadProps>) {
    try {
      const endpointFullURL =
        this.generateEndpointURL<IQueryParamsProps>(queryProps);
      const response = await _axios.post(
        endpointFullURL,
        serviceProps?.payload
      );
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        successResponse: response?.data,
        customMessage: serviceProps?.options?.customMessage,
      });
      return response?.data;
    } catch (error: any) {
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        errorResponse: error?.response?.data,
        customMessage: serviceProps?.options?.customMessage,
      });
      throw error?.response?.data;
    }
  }

  static async postWithQueryFormAndFormdata<IPayloadProps, IQueryParamsProps>({
    queryProps,
    serviceProps,
  }: IAxiosQueryProps<IQueryParamsProps, IPayloadProps>) {
    try {
      const endpointFullURL =
        this.generateEndpointURL<IQueryParamsProps>(queryProps);
      const response = await _axios.postForm(
        endpointFullURL,
        serviceProps?.formData
      );
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        successResponse: response?.data,
        customMessage: serviceProps?.options?.customMessage,
      });
      return response?.data;
    } catch (error: any) {
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        errorResponse: error?.response?.data,
        customMessage: serviceProps?.options?.customMessage,
      });
      throw error?.response?.data;
    }
  }

  static async patchWithQueryParamsAndPayload<
    IPayloadProps,
    IQueryParamsProps
  >({
    queryProps,
    serviceProps,
  }: IAxiosQueryProps<IQueryParamsProps, IPayloadProps>) {
    try {
      const endpointFullURL =
        this.generateEndpointURL<IQueryParamsProps>(queryProps);
      const response = await _axios.patch(
        endpointFullURL,
        serviceProps?.payload
      );
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        successResponse: response?.data,
        customMessage: serviceProps?.options?.customMessage,
      });
      return response?.data;
    } catch (error: any) {
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        errorResponse: error?.response?.data,
        customMessage: serviceProps?.options?.customMessage,
      });
      throw error?.response?.data;
    }
  }

  static async patchWithQueryParamsAndFormdata<
    IPayloadProps,
    IQueryParamsProps
  >({
    queryProps,
    serviceProps,
  }: IAxiosQueryProps<IQueryParamsProps, IPayloadProps>) {
    try {
      const endpointFullURL =
        this.generateEndpointURL<IQueryParamsProps>(queryProps);
      const response = await _axios.patchForm(
        endpointFullURL,
        serviceProps?.formData
      );
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        successResponse: response?.data,
        customMessage: serviceProps?.options?.customMessage,
      });
      return response?.data;
    } catch (error: any) {
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        errorResponse: error?.response?.data,
        customMessage: serviceProps?.options?.customMessage,
      });
      throw error?.response?.data;
    }
  }

  static async putWithQueryParamsAndPayload<IPayloadProps, IQueryParamsProps>({
    queryProps,
    serviceProps,
  }: IAxiosQueryProps<IQueryParamsProps, IPayloadProps>) {
    try {
      const endpointFullURL =
        this.generateEndpointURL<IQueryParamsProps>(queryProps);
      const response = await _axios.put(endpointFullURL, serviceProps?.payload);
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        successResponse: response?.data,
        customMessage: serviceProps?.options?.customMessage,
      });
      return response?.data;
    } catch (error: any) {
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        errorResponse: error?.response?.data,
        customMessage: serviceProps?.options?.customMessage,
      });
      throw error?.response?.data;
    }
  }

  static async putWithQueryParamsAndFormdata<IPayloadProps, IQueryParamsProps>({
    queryProps,
    serviceProps,
  }: IAxiosQueryProps<IQueryParamsProps, IPayloadProps>) {
    try {
      const endpointFullURL =
        this.generateEndpointURL<IQueryParamsProps>(queryProps);
      const response = await _axios.putForm(
        endpointFullURL,
        serviceProps?.formData
      );
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        successResponse: response?.data,
        customMessage: serviceProps?.options?.customMessage,
      });
      return response?.data;
    } catch (error: any) {
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        errorResponse: error?.response?.data,
        customMessage: serviceProps?.options?.customMessage,
      });
      throw error?.response?.data;
    }
  }

  static async deleteWithQueryParams<IPayloadProps, IQueryParamsProps>({
    queryProps,
    serviceProps,
  }: IAxiosQueryProps<IQueryParamsProps, IPayloadProps>) {
    try {
      const endpointFullURL =
        this.generateEndpointURL<IQueryParamsProps>(queryProps);
      const response = await _axios.delete(endpointFullURL);
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        successResponse: response?.data,
        customMessage: serviceProps?.options?.customMessage,
      });
      return response?.data;
    } catch (error: any) {
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        errorResponse: error?.response?.data,
        customMessage: serviceProps?.options?.customMessage,
      });
      throw error?.response?.data;
    }
  }

  static async optionsWithQueryParams<IPayloadProps, IQueryParamsProps>({
    queryProps,
    serviceProps,
  }: IAxiosQueryProps<IQueryParamsProps, IPayloadProps>) {
    try {
      const endpointFullURL =
        this.generateEndpointURL<IQueryParamsProps>(queryProps);
      const response = await _axios.options(endpointFullURL);
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        successResponse: response?.data,
        customMessage: serviceProps?.options?.customMessage,
      });
      return response?.data;
    } catch (error: any) {
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        errorResponse: error?.response?.data,
        customMessage: serviceProps?.options?.customMessage,
      });
      throw error?.response?.data;
    }
  }
}

export default AxiosAdapterService;
