export const MessageListComponent = ({ messages }: { messages: string[] }) => {
  return (
    <ul
      className="pl-4 flex flex-col list-disc list-outside"
    >
      {messages?.map((item) => {
        return <li>{item}</li>;
      })}
    </ul>
  );
};
