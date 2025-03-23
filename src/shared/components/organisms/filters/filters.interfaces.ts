import { SidebarProps } from "primereact/sidebar";

export interface MainFilterComponentProps {
    sidebarProps: SidebarProps;
    children?: React.ReactNode; 
    onSearch(): Promise<void>;
    onClean(): void;
}