import { ToastMessage } from "primereact/toast";

export interface IQueryProps<IQueryParamsProps = unknown> {
  endpoint: string;
  queryParams?: IQueryParamsProps;
}

export interface IAxiosOptionsProps {
  showAlertMessage?: boolean;
  customMessage?: IShowCustomMessage,
}

export interface IAxiosServiceProps<IPayloadDataProps> {
  payload?: IPayloadDataProps;
  formData?: FormData;
  options?: IAxiosOptionsProps;
}

export interface IAxiosQueryProps<
  IQueryParamsProps = unknown,
  IPayloadProps = unknown
> {
  queryProps: IQueryProps<IQueryParamsProps>;
  serviceProps?: IAxiosServiceProps<IPayloadProps>;
}

export interface ICustomAxiosMessage {
  titleMessage: string;
  message?: string;
  severityMessage: "error" | "success" | "info" | "warn";
}

export interface IShowCustomMessage extends Omit<ToastMessage, "life"> {}
