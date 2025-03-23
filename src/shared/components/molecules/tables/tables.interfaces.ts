import { IColumnComponentProps, IMetaPaginationProps } from '@interfaces/global.interface';
import {  DataTableProps, DataTableValueArray } from 'primereact/datatable';

export interface ITableComponentProps<T extends DataTableValueArray> {
  columns: IColumnComponentProps[];
  meta?: IMetaPaginationProps | undefined;
  dataTableProps?: DataTableProps<T>;
  onPageChange?: (page: number) => void;
}
