import { IColumnComponentProps, IDivElementProps } from "@interfaces/global.interface";
import { Dispatch, ReactNode, SetStateAction } from "react";

export interface IDataTableWithPopUpFomrProps<T = unknown> {
    title?: string,
    titlePopUp: string,
    columns: IColumnComponentProps[];
    openPopUpForm: boolean;
    setOpenPopUpForm: Dispatch<SetStateAction<boolean>>;
    popUpForm: ReactNode;
    isLoadingTableData: boolean;
    titleActionButtons: ReactNode;
    tableData?: T[];
    titleTableContainerProps?: IDivElementProps;
  }