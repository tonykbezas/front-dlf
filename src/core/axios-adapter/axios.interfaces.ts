export interface IQueryProps<IQueryParamsProps = unknown> {
  endpoint: string;
  queryParams?: IQueryParamsProps;
}

export interface IAxiosOptionsProps {
  showAlertMessage?: boolean;
}

export interface IAxiosServiceProps<IPayloadDataProps> {
  payload?: IPayloadDataProps;
  formData?: FormData;
  options?: IAxiosOptionsProps;
}

export interface IAxiosQueryProps<IQueryParamsProps = unknown, IPayloadProps = unknown> {
  queryProps: IQueryProps<IQueryParamsProps>;
  serviceProps?: IAxiosServiceProps<IPayloadProps>;
}