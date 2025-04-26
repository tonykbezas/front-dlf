import { IAxiosOptionsProps } from '@core/axios-adapter/axios.interfaces';
import {
  QueryObserverLoadingErrorResult,
  QueryObserverLoadingResult,
  QueryObserverRefetchErrorResult,
  QueryObserverSuccessResult,
  UseMutationResult,
  UseQueryResult,
} from '@tanstack/react-query';
import { AccordionTabProps } from 'primereact/accordion';
import { ColumnProps } from 'primereact/column';

export interface IBasiReactComponentProps {
  key?: string;
}

export interface IDivElementProps
  extends React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement> {}

export interface IButtonElementProps
  extends React.DetailedHTMLProps<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    HTMLButtonElement
  > {}

export interface IHeadingElementProps
  extends React.DetailedHTMLProps<React.HTMLAttributes<HTMLHeadingElement>, HTMLHeadingElement> {}

export interface ILabelElementProps
  extends React.DetailedHTMLProps<React.LabelHTMLAttributes<HTMLLabelElement>, HTMLLabelElement> {}

export interface IParagraphElementProps
  extends React.DetailedHTMLProps<
    React.HTMLAttributes<HTMLParagraphElement>,
    HTMLParagraphElement
  > {}

export interface ISpanElementProps
  extends React.DetailedHTMLProps<React.HTMLAttributes<HTMLSpanElement>, HTMLSpanElement> {}

export interface IImageElementProps
  extends React.DetailedHTMLProps<React.ImgHTMLAttributes<HTMLImageElement>, HTMLImageElement> {}

export interface ILinkElementProps
  extends React.DetailedHTMLProps<
    React.AnchorHTMLAttributes<HTMLAnchorElement>,
    HTMLAnchorElement
  > {}

export interface IHeaderElementProps
  extends React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> {}

export interface IMainElementProps
  extends React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> {}

export type IAccordionTabElementProps = AccordionTabProps & IBasiReactComponentProps;

export type IColumnComponentProps = ColumnProps & IBasiReactComponentProps;

// export type IAddicionalNextImageElementProps = IImageElementProps & {
//   src: string | StaticImport;
//   alt: string;
//   width: number | `${number}` | undefined;
//   height: number | `${number}` | undefined;
//   fill: boolean | undefined;
//   loader: ImageLoader | undefined;
//   quality: number | `${number}` | undefined;
//   priority: boolean | undefined;
//   loading: 'eager' | 'lazy' | undefined;
//   placeholder: PlaceholderValue | undefined;
//   blurDataURL: string | undefined;
//   unoptimized: boolean | undefined;
//   overrideSrc: string | undefined;
//   onLoadingComplete: OnLoadingComplete | undefined;
//   layout: string | undefined;
//   objectFit: string | undefined;
//   objectPosition: string | undefined;
//   lazyBoundary: string | undefined;
//   lazyRoot: string | undefined;
// };

// export type INextImageElementProps = React.ForwardRefExoticComponent<
//   Omit<
//     React.DetailedHTMLProps<React.ImgHTMLAttributes<HTMLImageElement>, HTMLImageElement>,
//     'height' | 'width' | 'loading' | 'ref' | 'alt' | 'src' | 'srcSet'
//   > &
//     IAddicionalNextImageElementProps &
//     React.RefAttributes<HTMLImageElement | null>
// >;

export interface IIconElementProps
  extends React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> {}

export interface IInputElementProps
  extends React.DetailedHTMLProps<React.HTMLAttributes<HTMLInputElement>, HTMLInputElement> {}

export interface IHttpResponse<T = unknown> {
  data?: T;
  statusCode: number;
  message?: string | string[];
  messageData?: string;
  error?: string;
}

export interface IPaginatedDataProps<T> {
  items: T;
  meta: IMetaPaginationProps;
}

export interface IPagination {
  page?: number;
  limit?: number;
}

export interface IMetaPaginationProps {
  totalItems: number;
  itemCount: number;
  itemsPerPage: number;
  totalPages: number;
  currentPage: number;
}

export interface IPaginatedDataHttpResponse<T> extends IHttpResponse<IPaginatedDataProps<T>> {}

export interface IFilterPaginationDataProps<T> {
  filterData?: T;
  paginationData?: IPagination;
}

export type IUseQuery<ResponseData = unknown> =
  | UseQueryResult<ResponseData, unknown>
  | QueryObserverLoadingErrorResult<ResponseData, unknown>
  | QueryObserverLoadingResult<ResponseData, unknown>
  | QueryObserverRefetchErrorResult<ResponseData, unknown>
  | QueryObserverSuccessResult<ResponseData, unknown>;

export type IUseMutationResult<ResponseData, PayloadData> = UseMutationResult<
  ResponseData,
  unknown,
  PayloadData,
  unknown
>;

export type IUseQueryProps<IPayloadDataProps = unknown, onSuccessDataResponse = unknown> = {
  // payloadData?: IPayloadDataProps | {};
  onSuccess?: (data: onSuccessDataResponse) => void;
  onError?: (error: unknown) => void;
};

export interface IQueryHookProps<IPayloadProps = unknown> {
  queryKey?: string;
  payload?: IPayloadProps;
  serviceOptions?: IAxiosOptionsProps;
}

export interface IGetModuleRoutesProps {
  isAuthenticated: boolean | undefined;
}