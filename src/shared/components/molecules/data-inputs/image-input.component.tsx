import { useEffect, useRef, useState } from "react";
import { FileUpload, FileUploadProps } from "primereact/fileupload";
import { Image, ImageProps } from "primereact/image";
import { ImageUploadComponentProps } from "./data-input.interfaces";

const ImageUploadComponent = ({
  imageProps,
  inputDataComponentProps,
  defaultImageUrl,
  onImageUpload,
}: ImageUploadComponentProps): JSX.Element => {
  const [preview, setPreview] = useState<string | null>(null);
  const [hovering, setHovering] = useState(false);
  const fileInputRef = useRef<FileUpload>(null);

  const onFileSelect = (e: { files: File[] }) => {
    const file = e.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setPreview(reader.result as string);
        onImageUpload?.(file);
        if (fileInputRef.current) {
          fileInputRef.current.clear();
        }
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    if (defaultImageUrl) {
      setPreview(defaultImageUrl);
    }
  }, [defaultImageUrl]);

  return (
    <div
      className="relative w-40 h-40 rounded-full border border-gray-300 overflow-hidden flex justify-center items-center bg-gray-100 cursor-pointer"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      {preview && (
        <Image
          src={preview}
          alt="Preview"
          {...imageProps}
          className={`absolute w-full h-full object-cover ${
            imageProps?.className || ""
          }`}
        />
      )}

      {(hovering || !preview) && (
        <div
          className={`absolute inset-0 bg-black bg-opacity-50 text-white flex flex-col justify-center items-center transition-opacity duration-300 ${
            hovering || !preview ? "opacity-100" : "opacity-0"
          }`}
        >
          <i className="pi pi-upload text-3xl"></i>
          <span className="text-sm">
            {inputDataComponentProps?.chooseLabel || "Subir Imagen"}
          </span>
        </div>
      )}

      <label className="absolute inset-0 w-full h-full cursor-pointer">
        <FileUpload
          {...inputDataComponentProps}
          mode="basic"
          accept="image/*"
          maxFileSize={1000000}
          className="hidden"
          onSelect={onFileSelect}
          ref={fileInputRef}
        />
      </label>
    </div>
  );
};

export default ImageUploadComponent;
