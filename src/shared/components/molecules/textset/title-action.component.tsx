import TextComponent from "@atoms/texts/text.component";
import { ITitleActionComponentProps } from "./textset.interface";

const TitleActionComponent = ({
  actionButtons,
  titleDescriptionContainerProps,
  titleTextComponentProps,
  titleActionsContainerProps,
}: ITitleActionComponentProps): JSX.Element => {
  return (
    <div
      {...titleDescriptionContainerProps}
      className={titleDescriptionContainerProps?.className}
    >
      <TextComponent
        {...titleTextComponentProps}
        textType={titleTextComponentProps?.textType || "label"}
        textProps={
          titleTextComponentProps?.textProps || { className: "font-bold" }
        }
      />
      {actionButtons && (
        <div
          {...titleActionsContainerProps}
          className={
            titleActionsContainerProps?.className || "flex justify-end gap-4"
          }
        >
          {actionButtons}
        </div>
      )}
    </div>
  );
};

export default TitleActionComponent;
