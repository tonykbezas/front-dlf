import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import { UseFormReturn } from "react-hook-form";
import { IElectronicDocumentFormDataProps } from "../../interfaces/electronic-document-form.interface";
import { PaymentMethodModule } from "@modules/electronic-documents/shared/submodules/payment-method/module";

const ElectronicDocumentPaymentsSectionComponent = ({
  isWebPlatform,
  useFormElectronicDocument,
}: {
  isWebPlatform: boolean;
  useFormElectronicDocument: UseFormReturn<IElectronicDocumentFormDataProps>;
  allPaymentMethods: ICatalogValueProps[];
}): JSX.Element => {
  const {
    setValue,
    watch,
    formState: { errors },
  } = useFormElectronicDocument;
  return (
    <div
      className={isWebPlatform ? "panel-container" : "flex flex-col px-6 py-4"}
    >
      <PaymentMethodModule
        getAllPaymentMethodValues={() => watch("paymentMethod")}
        setAllPaymentMethodValues={(data) => setValue("paymentMethod", data)}
        tableData={watch("paymentMethod")}
      />
    </div>
  );
};

export default ElectronicDocumentPaymentsSectionComponent;
