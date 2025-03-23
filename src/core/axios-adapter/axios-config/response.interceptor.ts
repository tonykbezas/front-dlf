import { defaultHttpMessage, defaultHttpMessageByStatusCode } from '@constants/app.constants';
import { ToastMessageDefaultProps } from '@constants/default-properties/toast-default.props';
import { _globalToastRef } from '@contexts/toast.context';
import { IHttpResponse } from '@interfaces/global.interface';
import { AxiosInstance } from 'axios';

export interface IAxiosResponse {
  axiosResponseData: IHttpResponse<unknown>;
  summaryDescription?: string;
  severityMessage?: 'error' | 'success' | 'info' | 'warn' | undefined;
}

const diccionarioTextoNoPermitidas = [
  'input',
  'string',
  'int',
  'value',
  'sql',
  'div',
  'request',
  'required',
  'not',
  'yes',
  'number',
  'should',
  'property',
  'status',
  'unauthorized',
];

export const showMessageNotification = ({
  axiosResponseData,
  summaryDescription,
  severityMessage,
}: IAxiosResponse) => {
  const statusCode = axiosResponseData?.statusCode || 0;
  const currentErrorMessage =
    axiosResponseData && (axiosResponseData?.messageData || axiosResponseData?.message);

  const errorMessage =
    (!diccionarioTextoNoPermitidas.some((texto) =>
      currentErrorMessage?.toString()?.toLowerCase()?.includes(texto),
    ) &&
      currentErrorMessage) ||
    defaultHttpMessageByStatusCode[statusCode] ||
    defaultHttpMessage;

  _globalToastRef?.current?.show({
    severity: severityMessage,
    summary: summaryDescription || '',
    detail: errorMessage,
    life: ToastMessageDefaultProps.LIFE,
  });
};

const ResponseInterceptors = async (_axios: AxiosInstance) => {
  _axios.interceptors.response.use(
    async (_response) => {
      return _response;
    },
    async (_error) => {
      throw _error;
    },
  );
};

export default ResponseInterceptors;
