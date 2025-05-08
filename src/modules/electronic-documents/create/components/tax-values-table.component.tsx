import { IColumnComponentProps } from "@interfaces/global.interface";
import { TableComponent } from "@molecules/tables/table.component";
import { ITaxValueProps } from "../interfaces/tax-document.interface";
import {
  numberToMoneyAdapter,
  numberToPercentageAdapter,
} from "@utils/adapters/number-value.adapter";

export const TaxValuesTableComponent = ({
  tableData,
}: {
  tableData: any[] | undefined;
}) => {
  const columns: IColumnComponentProps[] = [
    {
      header: "Código",
      body: (rowData: ITaxValueProps) => {
        return <p>{rowData?.taxCode || ""}</p>;
      },
    },
    {
      header: "Porcentaje",
      body: (rowData: ITaxValueProps) => {
        return (
          <p>
            {numberToPercentageAdapter({
              decimalValue: rowData?.rate || 0,
            })}
          </p>
        );
      },
    },
    {
      header: "Base imponible",
      body: (rowData: ITaxValueProps) => {
        return (
          <p>
            {numberToMoneyAdapter({
              value: rowData?.taxableBase || 0,
            })}
          </p>
        );
      },
    },
    {
      header: "Valor impuesto",
      body: (rowData: ITaxValueProps) => {
        return (
          <p>
            {numberToMoneyAdapter({
              value: rowData?.taxValue || 0,
            })}
          </p>
        );
      },
    },
  ];

  return (
    <div className="w-full flex justify-center items-center">
      <TableComponent
        columns={columns}
        dataTableProps={{
          className: "w-full !min-h-full",
          value: tableData,
          //   loading: isLoadingTableData,
        }}
      />
    </div>
  );
};
