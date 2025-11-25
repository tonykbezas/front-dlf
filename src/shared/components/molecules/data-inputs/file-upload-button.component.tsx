import { useState } from "react";
import { IDataInputComponentProps } from "./data-input.interfaces";
import TextComponent from "@atoms/texts/text.component";
import { FileUpload, FileUploadHandlerEvent } from "primereact/fileupload";

const FileUploadComponent = ({
    componentContainerProps,
    titleTextComponentProps,
    onFileSelected, 
}: IDataInputComponentProps<any> & { onFileSelected?: (file: File) => void }): JSX.Element => {
    const [fileName, setFileName] = useState<string>("");

    const handleFileChange = (event: FileUploadHandlerEvent): void => {
        const file = event.files?.[0]; 
        if (file) {
            setFileName(file.name);
            onFileSelected?.(file); 
        }
    };

    return (
        <div
            {...componentContainerProps}
            className={`${componentContainerProps?.className || ""} flex flex-col gap-2`}
        >
            <TextComponent
                {...titleTextComponentProps}
                textType={titleTextComponentProps?.textType || "label"}
                textProps={titleTextComponentProps?.textProps || { className: "font-bold" }}
            />
            <FileUpload
                mode="basic"
                name="file"
                accept="*"
                maxFileSize={1000000}
                customUpload
                uploadHandler={handleFileChange}
                auto
            />
            {fileName && <span className="text-sm text-gray-500">{fileName}</span>}
        </div>
    );
};

export default FileUploadComponent;
