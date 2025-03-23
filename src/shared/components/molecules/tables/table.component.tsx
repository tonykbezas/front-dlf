import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { ITableComponentProps } from './tables.interfaces';
import { IColumnComponentProps } from '@interfaces/global.interface';
import { classNames } from 'primereact/utils';
import {
  PaginatorCurrentPageReportOptions,
  PaginatorPageLinksOptions,
  PaginatorPrevPageLinkOptions,
} from 'primereact/paginator';
import { Button } from 'primereact/button';

export const TableComponent = ({
  columns = [],
  meta,
  dataTableProps,
  onPageChange,
}: ITableComponentProps<any>): JSX.Element => {
  const handleChangePage = (page: number) => {
    if (onPageChange) {
      onPageChange(page);
    }
  };

  const template = {
    layout: 'CurrentPageReport PageLinks PrevPageLink NextPageLink',
    PrevPageLink: (options: PaginatorPrevPageLinkOptions) => {
      return (
        <Button
          className="pagination-table-prev-button"
          label="Anterior"
          onClick={() => handleChangePage(Number(dataTableProps?.value?.meta?.currentPage) - 1)}
          disabled={Number(dataTableProps?.value?.meta?.currentPage) === 1}
        />
      );
    },
    NextPageLink: () => {
      return (
        <Button
          className="pagination-table-next-button"
          label="Siguiente"
          onClick={() => handleChangePage(Number(dataTableProps?.value?.meta?.currentPage) + 1)}
          disabled={
            Number(dataTableProps?.value?.meta?.currentPage) ===
            Number(dataTableProps?.value?.meta?.totalPages)
          }
        />
      );
    },
    PageLinks: (options: PaginatorPageLinksOptions) => {
      const { currentPage, totalPages } = dataTableProps?.value?.meta || {};

      const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

      return (
        <div className="pagination-table-number">
          {pages.map((page) => (
            <button
              type="button"
              key={page}
              className={classNames(options.className, {
                'p-current-page': page === currentPage,
              })}
              onClick={() => handleChangePage(page)}
            >
              {page}
            </button>
          ))}
        </div>
      );
    },
    CurrentPageReport: (options: PaginatorCurrentPageReportOptions) => {
      const { currentPage, totalPages } = dataTableProps?.value?.meta || {};
      return (
        <span className="pagination-table-description">
          Página {currentPage || 1} de {totalPages || 1}
        </span>
      );
    },
  };

  return (
    <DataTable
      {...dataTableProps}
      {...(dataTableProps?.value?.items ? { paginator: true, paginatorTemplate: template } : {})}
      rows={meta?.itemsPerPage || 10}
      totalRecords={meta?.totalItems || 0}
      value={dataTableProps?.value?.items ?? dataTableProps?.value}
      size={dataTableProps?.size || 'large'}
      emptyMessage={dataTableProps?.emptyMessage || 'Sin registros'}
      loading={dataTableProps?.loading}
    >
      {columns.length > 0 && (
        <Column
          header="#"
          alignHeader={'center'}
          align={'center'}
          body={(_, { rowIndex }) =>
            rowIndex + 1 + ((meta?.currentPage || 1) - 1) * (meta?.itemsPerPage || 10)
          }
          style={{ width: '50px' }}
        />
      )}
      {columns?.map((item: IColumnComponentProps, index: number) => (
        <Column key={item?.key || 'column-' + index} {...item} />
      ))}
    </DataTable>
  );
};
