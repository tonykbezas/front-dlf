import { useState } from "react";
import { IDataInputComponentProps } from "./data-input.interfaces";
import TextComponent from "@atoms/texts/text.component";

const FileInputComponent = ({
  componentContainerProps,
  titleTextComponentProps,
  onFileSelected, // <- Nueva prop para enviar el archivo al formulario padre
}: IDataInputComponentProps<any> & { onFileSelected?: (file: File) => void }): JSX.Element => {
  const [fileName, setFileName] = useState<string>('');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      setFileName(file.name);
      onFileSelected?.(file); // <- Aquí envías el archivo al padre
    }
  };

  return (
    <div
      {...componentContainerProps}
      className={`${componentContainerProps?.className || ''} flex flex-col gap-2`}
    >
      <TextComponent
        {...titleTextComponentProps}
        textType={titleTextComponentProps?.textType || 'label'}
        textProps={{
          ...(titleTextComponentProps?.textProps || {}),
          className: 'font-bold text-sm text-neutral-700',
        }}
      />
      <div className="relative flex items-center border border-gray-300 rounded-md w-full bg-white focus-within:border-blue-500">
        <label className="px-4 py-2 p-button text-sm font-medium text-white rounded-r-md cursor-pointer ">
          Seleccionar archivo
          <input
            type="file"
            accept=".ppk"
            className="hidden"
            onChange={handleFileChange}
          />
        </label>
        <input
          type="text"
          readOnly
          value={fileName}
          placeholder="Seleccionar archivo"
          className="flex-1 px-3 py-2 text-sm text-gray-700 placeholder-gray-400 bg-white border-none outline-none rounded-l-md"
        />
      </div>
    </div>
  );
};

export default FileInputComponent;
