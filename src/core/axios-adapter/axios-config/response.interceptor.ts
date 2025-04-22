import {
  defaultHttpMessage,
  defaultHttpMessageByStatusCode,
} from "@constants/app.constants";
import { ToastMessageDefaultProps } from "@constants/default-properties/toast-default.props";
import { _globalToastRef } from "@contexts/toast.context";
import { IHttpResponse } from "@interfaces/global.interface";
import { AxiosInstance } from "axios";
import { MessageListComponent } from "../../../shared/components/atoms/lists/messages-list.component";

export interface IAxiosResponse {
  axiosResponseData: IHttpResponse<unknown>;
  summaryDescription?: string;
  severityMessage?: "error" | "success" | "info" | "warn" | undefined;
}

const diccionarioTextoNoPermitidas = [
  "input",
  "string",
  "int",
  "value",
  "sql",
  "div",
  "request",
  "required",
  "not",
  "yes",
  "number",
  "should",
  "property",
  "status",
  "unauthorized",
];

export const showMessageAxiosNotification = ({
  axiosResponseData,
  summaryDescription,
  severityMessage,
}: IAxiosResponse) => {
  const statusCode = axiosResponseData?.statusCode || 0;
  const currentMessage =
    axiosResponseData &&
    (axiosResponseData?.messageData || axiosResponseData?.message);

  const message =
    (!diccionarioTextoNoPermitidas.some((texto) =>
      currentMessage?.toString()?.toLowerCase()?.includes(texto)
    ) &&
      currentMessage) ||
    defaultHttpMessageByStatusCode[statusCode] ||
    defaultHttpMessage;

  _globalToastRef?.current?.show({
    severity: severityMessage,
    summary: summaryDescription || "",
    detail: Array.isArray(message)
      ? MessageListComponent({ messages: message })
      : message,
    life: ToastMessageDefaultProps.LIFE * 1000,
  });
};

const ResponseInterceptors = async (_axios: AxiosInstance) => {
  _axios.interceptors.response.use(
    async (_response) => {
      return _response;
    },
    async (_error) => {
      throw _error;
    }
  );
};

export default ResponseInterceptors;
