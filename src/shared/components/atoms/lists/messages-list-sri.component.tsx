import { stringNormalizeSentence } from "@utils/adapters/string-value.adapter";

export const MessageListSRIComponent = ({
  messages,
}: {
  messages: {
    identificador: string;
    informacionAdicional: string;
    mensaje: string;
    tipo: string;
  }[];
}) => {
  return (
    <ul className="pl-4 flex flex-col list-disc list-outside">
      {messages?.map((item, index) => {
        return (
          <li key={"sri-message-" + index}>
            {stringNormalizeSentence(
              item?.informacionAdicional || item?.mensaje
            )}
          </li>
        );
      })}
    </ul>
  );
};
