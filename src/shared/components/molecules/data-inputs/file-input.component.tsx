import { useState } from "react";
import { IDataInputComponentProps } from "./data-input.interfaces";
import TextComponent from "@atoms/texts/text.component";
import ErrorMessageComponent from '@molecules/error-message/error-message.component';

const FileInputComponent = ({
  componentContainerProps,
  titleTextComponentProps,
  errorComponentProps,
  onFileSelected,
  onlyInput,
}: IDataInputComponentProps<any> & { onFileSelected?: (file: File) => void }): JSX.Element => {
  const [fileName, setFileName] = useState<string>('');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      setFileName(file.name);
      onFileSelected?.(file);
    }
  };

  return (
    <div
      {...componentContainerProps}
      className={
        componentContainerProps?.className || `${!onlyInput ? 'grid-column ' : ' '} flex flex-col gap-px`
      }
    >
      <TextComponent
        {...titleTextComponentProps}
        textType={titleTextComponentProps?.textType || 'label'}
        textProps={titleTextComponentProps?.textProps || { className: 'font-bold' }}
      />
      <div className={`relative flex w-full ${errorComponentProps?.text ? 'p-invalid' : ''}`}>
        <label className="p-button bg-black text-white border-r-0 rounded-r-none cursor-pointer hover:opacity-90 transition-opacity flex items-center justify-center">
          Seleccionar
          <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
        </label>
        <input
          type="text"
          readOnly
          value={fileName}
          placeholder="Ningún archivo seleccionado"
          className="p-inputtext flex-1 rounded-l-none border-l-0 focus:border-l-0"
        />
      </div>
      <ErrorMessageComponent {...errorComponentProps} />
    </div>
  );
};

export default FileInputComponent;
