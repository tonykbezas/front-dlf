import _axios from './axios-config/axios-instance';
import { IHttpResponse } from '@interfaces/global.interface';
import { showMessageNotification } from './axios-config/response.interceptor';
import { IAxiosQueryProps, IQueryProps } from './axios.interfaces';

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

  static validateShowAlertMessage({
    showAlerMessage,
    successResponse,
    errorResponse,
  }: {
    showAlerMessage?: boolean;
    successResponse?: IHttpResponse;
    errorResponse?: IHttpResponse;
  }) {
    if (showAlerMessage) {
      successResponse &&
        showMessageNotification({
          axiosResponseData: successResponse,
          severityMessage: 'success',
          summaryDescription: 'Éxito',
        });
      errorResponse &&
        showMessageNotification({
          axiosResponseData: errorResponse,
          severityMessage: 'error',
          summaryDescription: 'Error',
        });
    }
  }

  static async getWithQueryParams<IPayloadProps, IQueryParamsProps>({
    queryProps,
    serviceProps,
  }: IAxiosQueryProps<IQueryParamsProps, IPayloadProps>) {
    try {
      const endpointFullURL = this.generateEndpointURL<IQueryParamsProps>(queryProps);
      const response = await _axios.get(endpointFullURL);
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        successResponse: response?.data,
      });
      return response?.data;
    } catch (error: any) {
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        errorResponse: error?.response?.data,
      });
      throw error?.response?.data;
    }
  }

  static async postWithQueryParamsAndPayload<IPayloadProps, IQueryParamsProps>({
    queryProps,
    serviceProps,
  }: IAxiosQueryProps<IQueryParamsProps, IPayloadProps>) {
    try {
      const endpointFullURL = this.generateEndpointURL<IQueryParamsProps>(queryProps);
      const response = await _axios.post(endpointFullURL, serviceProps?.payload);
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        successResponse: response?.data,
      });
      return response?.data;
    } catch (error: any) {
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        errorResponse: error?.response?.data,
      });
      throw error?.response?.data;
    }
  }

  static async postWithQueryFormAndFormdata<IPayloadProps, IQueryParamsProps>({
    queryProps,
    serviceProps,
  }: IAxiosQueryProps<IQueryParamsProps, IPayloadProps>) {
    try {
      const endpointFullURL = this.generateEndpointURL<IQueryParamsProps>(queryProps);
      const response = await _axios.postForm(endpointFullURL, serviceProps?.formData);
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        successResponse: response?.data,
      });
      return response?.data;
    } catch (error: any) {
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        errorResponse: error?.response?.data,
      });
      throw error?.response?.data;
    }
  }

  static async patchWithQueryParamsAndPayload<IPayloadProps, IQueryParamsProps>({
    queryProps,
    serviceProps,
  }: IAxiosQueryProps<IQueryParamsProps, IPayloadProps>) {
    try {
      const endpointFullURL = this.generateEndpointURL<IQueryParamsProps>(queryProps);
      const response = await _axios.patch(endpointFullURL, serviceProps?.payload);
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        successResponse: response?.data,
      });
      return response?.data;
    } catch (error: any) {
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        errorResponse: error?.response?.data,
      });
      throw error?.response?.data;
    }
  }

  static async patchWithQueryParamsAndFormdata<IPayloadProps, IQueryParamsProps>({
    queryProps,
    serviceProps,
  }: IAxiosQueryProps<IQueryParamsProps, IPayloadProps>) {
    try {
      const endpointFullURL = this.generateEndpointURL<IQueryParamsProps>(queryProps);
      const response = await _axios.patchForm(endpointFullURL, serviceProps?.formData);
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        successResponse: response?.data,
      });
      return response?.data;
    } catch (error: any) {
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        errorResponse: error?.response?.data,
      });
      throw error?.response?.data;
    }
  }

  static async putWithQueryParamsAndPayload<IPayloadProps, IQueryParamsProps>({
    queryProps,
    serviceProps,
  }: IAxiosQueryProps<IQueryParamsProps, IPayloadProps>) {
    try {
      const endpointFullURL = this.generateEndpointURL<IQueryParamsProps>(queryProps);
      const response = await _axios.put(endpointFullURL, serviceProps?.payload);
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        successResponse: response?.data,
      });
      return response?.data;
    } catch (error: any) {
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        errorResponse: error?.response?.data,
      });
      throw error?.response?.data;
    }
  }

  static async putWithQueryParamsAndFormdata<IPayloadProps, IQueryParamsProps>({
    queryProps,
    serviceProps,
  }: IAxiosQueryProps<IQueryParamsProps, IPayloadProps>) {
    try {
      const endpointFullURL = this.generateEndpointURL<IQueryParamsProps>(queryProps);
      const response = await _axios.putForm(endpointFullURL, serviceProps?.formData);
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        successResponse: response?.data,
      });
      return response?.data;
    } catch (error: any) {
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        errorResponse: error?.response?.data,
      });
      throw error?.response?.data;
    }
  }

  static async deleteWithQueryParams<IPayloadProps, IQueryParamsProps>({
    queryProps,
    serviceProps,
  }: IAxiosQueryProps<IQueryParamsProps, IPayloadProps>) {
    try {
      const endpointFullURL = this.generateEndpointURL<IQueryParamsProps>(queryProps);
      const response = await _axios.delete(endpointFullURL);
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        successResponse: response?.data,
      });
      return response?.data;
    } catch (error: any) {
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        errorResponse: error?.response?.data,
      });
      throw error?.response?.data;
    }
  }

  static async optionsWithQueryParams<IPayloadProps, IQueryParamsProps>({
    queryProps,
    serviceProps,
  }: IAxiosQueryProps<IQueryParamsProps, IPayloadProps>) {
    try {
      const endpointFullURL = this.generateEndpointURL<IQueryParamsProps>(queryProps);
      const response = await _axios.options(endpointFullURL);
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        successResponse: response?.data,
      });
      return response?.data;
    } catch (error: any) {
      this.validateShowAlertMessage({
        showAlerMessage: serviceProps?.options?.showAlertMessage,
        errorResponse: error?.response?.data,
      });
      throw error?.response?.data;
    }
  }
}

export default AxiosAdapterService;
