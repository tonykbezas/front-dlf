import { IColumnComponentProps } from "@interfaces/global.interface";
import { Dispatch, ReactNode, SetStateAction } from "react";

export interface IDataTableWithPopUpFomrProps {
    title: string,
    titlePopUp: string,
    columns: IColumnComponentProps[];
    openPopUpForm: boolean;
    setOpenPopUpForm: Dispatch<SetStateAction<boolean>>;
    popUpForm: ReactNode;
    isLoadingTableData: boolean;
    titleActionButtons: ReactNode;
    tableData: any[];
  }